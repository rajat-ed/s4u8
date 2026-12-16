/* =====================================================================
   Science4U core. Vanilla JS, no build step.
   Teachers: lesson content lives in UNITS (further down). This part is
   the engine: helpers, settings, router, renderers and shared tools.
   ===================================================================== */
const H = {};
const IX = {};          // interactive registry: IX.name = {title, goal, code, notice, alt, init(el) -> {destroy}}
const UNITS = [];       // filled by each unit block: UNITS[0] = {...}

/* ---------- Small helpers ---------- */
H.$ = (s, r = document) => r.querySelector(s);
H.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
H.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
H.el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html) e.innerHTML = html; return e; };
H.store = {
  get(k, d) { try { const v = localStorage.getItem('s4u.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('s4u.' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem('s4u.' + k); } catch (e) {} }
};
H.say = msg => { const l = H.$('#live'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); } };
H.fetchT = (url, ms = 8000) => {
  const ctl = 'AbortController' in window ? new AbortController() : null;
  const t = setTimeout(() => ctl && ctl.abort(), ms);
  return fetch(url, ctl ? { signal: ctl.signal } : {}).finally(() => clearTimeout(t));
};
H.shuffle = (a, seed = 7) => { const r = a.slice(); let s = seed; for (let i = r.length - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
H.norm = s => String(s).toLowerCase().replace(/[^a-z0-9ऀ-ॿ]+/g, ' ').trim();

/* Inline text format used in lesson data:
   **bold**   [[term]] or [[term|shown text]] (glossary link)   [VERIFY p.11] (flag)   *term* (italic) */
H.fmt = s => {
  let t = H.esc(s);
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (m, k, v) => `<button type="button" class="term" data-term="${H.esc(H.norm(k))}">${v}</button>`);
  t = t.replace(/\[\[([^\]]+)\]\]/g, (m, k) => `<button type="button" class="term" data-term="${H.esc(H.norm(k))}">${k}</button>`);
  t = t.replace(/\[([^\]]+)\]\((#[a-z0-9-]+)\)/g, '<a href="$2">$1</a>');
  t = t.replace(/\s*\[VERIFY[^\]]*\]/g, () => (window.App && App.teacher) ? ' <span class="verify">VERIFY</span>' : '');
  t = t.replace(/(^|[\s(])\*([^*]+)\*(?=[\s).,;:]|$)/g, '$1<em class="book">$2</em>');
  return t;
};
H.plain = s => String(s || '').replace(/\*\*|\[\[|\]\]/g, '').replace(/\|[^\]]*/g, '');

/* ---------- Settings ---------- */
H.settings = Object.assign({ theme: 'system', lite: 'auto', images: null, size: 0 }, H.store.get('settings', {}));
H.conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
if (!H.settings.images) H.settings.images = H.conn ? 'wifi' : 'always';
H.autoLite = () => ((navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2));
H.isLite = () => H.settings.lite === 'on' || (H.settings.lite === 'auto' && H.autoLite());
H.saveData = () => !!(H.conn && H.conn.saveData);
H.applySettings = () => {
  const r = document.documentElement;
  if (H.settings.theme === 'system') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', H.settings.theme);
  r.setAttribute('data-size', String(H.settings.size || 0));
  r.classList.toggle('lite', H.isLite());
  H.store.set('settings', H.settings);
};

/* ---------- Progress (local only) ---------- */
H.prog = Object.assign({ lessons: {}, objs: {}, practice: {}, last: '' }, H.store.get('progress', {}));
H.saveProg = () => H.store.set('progress', H.prog);
H.unitProgress = u => {
  const ls = u.lessons.map(l => l.id), ps = (u.practice || []).map(p => p.id);
  const done = ls.filter(id => H.prog.lessons[id]).length + ps.filter(id => H.prog.practice[id] === 'ok').length;
  const total = ls.length + ps.length;
  return total ? done / total : 0;
};
H.ring = (f, label) => {
  const r = 26, c = 2 * Math.PI * r, pct = Math.round(f * 100);
  return `<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="${H.esc(label)} ${pct}% complete"><circle class="bg" cx="32" cy="32" r="${r}"/><circle class="fg" cx="32" cy="32" r="${r}" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}"/><text x="32" y="33">${pct}%</text></svg>`;
};

/* ---------- Shared content pieces ---------- */
H.BOXLABEL = { extension: 'Extension', mistake: 'Common mistake', correction: 'Correction', updated: 'Key point', curriculum: 'Curriculum content', beyond: 'Beyond the curriculum', textbook: 'Note' };
H.HELPLINES = [ // checked December 2026
  { n: '1098', t: 'Child Helpline (CWIN): counselling, protection and referral for children, free' },
  { n: '1166', t: 'National suicide prevention and mental health support (TPO Nepal), 8 am to 8 pm' },
  { n: '1145', t: 'National Women Commission helpline for gender-based violence, 24 hours, free' },
  { n: '1143', t: 'Sexual and reproductive health advice (MSI Nepal, Meri Saathi), free' },
  { n: '102', t: 'Ambulance' }, { n: '100', t: 'Police' }, { n: '101', t: 'Fire brigade' }
];
H.helpCard = (which) => {
  const list = which ? H.HELPLINES.filter(h => which.includes(h.n)) : H.HELPLINES;
  return `<div class="help" role="group" aria-label="Who can help"><h3>Who can help</h3><p>Talk to a teacher, a parent or a school counsellor. Free helplines in Nepal:</p><ul>${list.map(h => `<li><a href="tel:${h.n}">${h.n}</a> – ${H.esc(h.t)}</li>`).join('')}</ul></div>`;
};

/* Block renderer. Block types used in UNITS:
   {p}, {h3}, {list}, {olist}, {table:{head,rows}}, {box:{type,title,text|list}}, {think},
   {ix:'name'}, {img:{...}}, {task:{...}}, {help:[numbers]|true}, {health:true} */
H.block = (b, ctx) => {
  if (b.p) return `<p>${H.fmt(b.p)}</p>`;
  if (b.h3) return `<h3>${H.fmt(b.h3)}</h3>`;
  if (b.list) return `<ul class="l${b.list.length >= 3 && b.list.every(x => x.length < 130) ? ' cards' : ''}">${b.list.map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>`;
  if (b.olist) return `<ol class="l${b.olist.length >= 3 && b.olist.every(x => x.length < 130) ? ' cards' : ''}">${b.olist.map(x => `<li>${H.fmt(x)}</li>`).join('')}</ol>`;
  if (b.table) return `<div class="tbl" tabindex="0" role="region" aria-label="${H.esc(b.table.caption || 'Table')}"><table>${b.table.caption ? `<caption class="vh">${H.esc(b.table.caption)}</caption>` : ''}<thead><tr>${b.table.head.map(x => `<th scope="col">${x ? H.fmt(x) : '<span class="vh">Item</span>'}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(x => `<td>${H.fmt(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.box && (b.box.type === 'correction' || b.box.type === 'textbook')) { const x = b.box; return `${x.title ? `<h3 class="bt">${H.fmt(x.title)}</h3>` : ''}${x.text ? `<p>${H.fmt(x.text)}</p>` : ''}${x.list ? `<ul class="l">${x.list.map(y => `<li>${H.fmt(y)}</li>`).join('')}</ul>` : ''}`; }
  if (b.box && b.box.type === 'curriculum') return '';
  if (b.box && b.box.type === 'beyond' && /book/i.test(b.box.text || '')) return '';
  if (b.box) { const x = b.box; return `<div class="box ${x.type}"><span class="bl">${H.BOXLABEL[x.type]}</span>${x.title ? `<h3 class="bt">${H.fmt(x.title)}</h3>` : ''}${x.text ? `<p>${H.fmt(x.text)}</p>` : ''}${x.list ? `<ul class="l">${x.list.map(y => `<li>${H.fmt(y)}</li>`).join('')}</ul>` : ''}</div>`; }
  if (b.note) return `<div class="cnote" role="note"><b>${H.esc(b.note.title || 'Before you read')}</b><p>${H.fmt(b.note.text)}</p>${b.note.care === false ? '' : '<p>If anything here brings up difficult feelings or memories, it is fine to pause, skip ahead or talk to someone you trust. Child Helpline <a href="tel:1098">1098</a> is free.</p>'}</div>`;
  if (b.think) { const lid = ctx && ctx.lid, t = lid && H.THINK && H.THINK[lid];
    if (!t) return `<div class="think"><b>Think first</b>${H.fmt(b.think)}</div>`;
    return `<div class="think"><b>Think first</b><p>${H.fmt(t[0])}</p><div class="opts" role="radiogroup" aria-label="Think first">${t[1].map((o, i) => `<label class="opt"><input type="radio" name="th_${lid}" value="${i}"> <span>${H.fmt(o)}</span></label>`).join('')}</div><button type="button" class="btn sm" data-think="${lid}">Show answer</button><div class="thout" aria-live="polite"></div></div>`; }
  if (b.ix) return `<div class="ix-mount" data-ix="${b.ix}"></div>`;
  if (b.fig || b.figs) return H.figBlock(b);
  if (b.img) { ctx.imgs.push(b.img); return `<div class="img-mount" data-title="${H.esc(b.img.title)}"></div>`; }
  if (b.task) return ''; /* class activities show in teacher mode only */
  if (b.help) return H.helpCard(b.help === true ? null : b.help);
  if (b.health) return `<p class="mut"><strong>For real symptoms, see a health worker.</strong></p>`;
  return '';
};
/* Lesson body: figures, interactives, safety notes and help stay in view; longer runs of reading text
   fold into "Read more" sections so the page leads with pictures and activities. */
H.isText = b => !!(b.p || b.h3 || b.list || b.olist || b.table || b.think || (b.box && ['extension', 'correction', 'textbook', 'beyond'].includes(b.box.type)));
H.lessonBody = (l, ctx) => {
  if (ctx) ctx.lid = l.id;
  /* Long stretches of text fold under "Read more"; short ones stay open. A fold never holds a heading
     with nothing under it, and the heading is not repeated inside (it is the fold's title). */
  const out = []; let run = [], first = true;
  const words = r => H.plain(r.map(b => b.p || b.h3 || (b.list || b.olist || []).join(' ') || (b.table ? b.table.rows.flat().join(' ') : '') || (b.box ? (b.box.title || '') + ' ' + (b.box.text || '') + ' ' + (b.box.list || []).join(' ') : '') || (b.note ? b.note.text || '' : '')).join(' ')).length;
  const flush = () => {
    if (!run.length) return;
    if (first) { const keep = run[0].think || run[0].h3 ? 2 : 1; run.slice(0, keep).forEach(b => out.push(H.block(b, ctx))); run = run.slice(keep); first = false; }
    const head = run[0] && run[0].h3 ? run[0] : null, body = head ? run.slice(1) : run;
    if (body.length >= 2 && words(body) > 420) {
      out.push(`<details class="more"><summary>${head ? 'Read more: ' + H.esc(H.plain(head.h3)) : 'Read the full notes'}</summary><div class="more-b">${body.map(b => H.block(b, ctx)).join('')}</div></details>`);
    } else run.forEach(b => out.push(H.block(b, ctx)));
    run = [];
  };
  l.blocks.forEach(b => { if (H.isText(b)) run.push(b); else { flush(); first = false; out.push(H.block(b, ctx)); } });
  flush();
  return out.join('');
};
H.taskCard = t => `<div class="task"><div class="bl">${t.kind === 'project' ? 'Project' : 'Offline task'}${t.curriculumActivity ? ' · Curriculum activity' : ''}${t.curriculumAssessment ? ' · Curriculum assessment' : ''}</div><h4>${H.fmt(String(t.title).replace(/^Activity \d+\.\d+:\s*/, ''))}</h4>${(t.codes || []).map(c => `<span class="chip code">${c}</span> `).join('')}${t.steps ? `<ol class="l">${t.steps.map(s => `<li>${H.fmt(s)}</li>`).join('')}</ol>` : ''}${t.text ? `<p>${H.fmt(t.text)}</p>` : ''}${t.template ? `<button class="btn sm" data-print-template="${H.esc(t.template)}">Print template</button>` : ''}</div>`;

/* ---------- Glossary popover ---------- */
H.glossary = () => { const g = {}; UNITS.forEach(u => (u.glossary || []).forEach(t => { g[H.norm(t.term)] = Object.assign({ unit: u.n }, t); (t.also || []).forEach(a => g[H.norm(a)] = g[H.norm(t.term)]); })); return g; };
H.pop = (btn) => {
  const g = H.glossary(), t = g[btn.dataset.term];
  let p = H.$('#pop'); if (!p) { p = H.el('div', { id: 'pop', class: 'pop', role: 'dialog', 'aria-modal': 'false' }); document.body.appendChild(p); }
  if (!t) { p.classList.remove('open'); return; }
  p.innerHTML = `<h4>${H.esc(t.term)}${t.ne ? ` <span class="ne">${H.esc(t.ne)}</span>` : ''}</h4><p>${H.fmt(t.def)}</p><button class="btn sm" data-popclose>Close</button>`;
  p.classList.add('open');
  const r = btn.getBoundingClientRect(), w = Math.min(window.innerWidth * .92, 360);
  p.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
  const below = r.bottom + 8, ph = p.offsetHeight;
  p.style.top = (below + ph < window.innerHeight - 10 ? below : Math.max(8, r.top - ph - 8)) + 'px';
  H.$('[data-popclose]', p).focus();
  H.popFrom = btn;
};
H.popClose = () => { const p = H.$('#pop'); if (p && p.classList.contains('open')) { p.classList.remove('open'); if (H.popFrom) H.popFrom.focus(); } };

/* Print only the given HTML (revision card, a table), not the whole page */
H.printHTML = html => {
  let d = H.$('#tplPrint'); if (!d) { d = H.el('div', { id: 'tplPrint' }); document.body.appendChild(d); }
  d.innerHTML = html; document.body.classList.add('print-tpl');
  const done = () => { document.body.classList.remove('print-tpl'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  try { window.print(); } catch (e) {}
  setTimeout(() => { if (!matchMedia('print').matches) done(); }, 1500);
};
