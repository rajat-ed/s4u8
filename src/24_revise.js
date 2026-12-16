/* =====================================================================
   REVISION SYSTEM (all on this device):
   flashcards with five Leitner boxes · retrieval practice · mistake bank ·
   readiness by curriculum code · timed BLE-format mock test · revision
   planner · one-page lesson summaries · mark for revision.
   ===================================================================== */
H.rev = {
  d: null,
  fresh: () => ({ cards: {}, bank: {}, log: {}, conf: {}, marks: {}, plan: null, planDone: {}, mocks: [] }),
  load() { this.d = Object.assign(this.fresh(), H.store.get('rev', {})); },
  save() { H.store.set('rev', this.d); },
  today() { const n = new Date(); return Math.floor((n.getTime() - n.getTimezoneOffset() * 60000) / 86400000); },
  /* Record every answer: accuracy log (last 5) and the mistake bank */
  answer(id, ok) {
    const d = this.d; d.log[id] = (d.log[id] || []).concat(ok ? 1 : 0).slice(-5);
    if (!ok) d.bank[id] = { s: 0, t: Date.now() };
    else if (d.bank[id]) { d.bank[id].s += 1; if (d.bank[id].s >= 2) delete d.bank[id]; }
    this.save();
  }
};
H.rev.load();

/* ---------- Data helpers ---------- */
H.allQ = () => H._allQ || (H._allQ = UNITS.filter(Boolean).flatMap(u => u.practice.map(p => { p._n = u.n; return p; })));
H.qById = id => H.allQ().find(q => q.id === id);
H.allCodes = () => H._codes || (H._codes = CURRICULUM.flatMap(cu => cu.items.map(i => ({ code: i.code, text: i.text.split(':')[0], can: i.can, n: cu.n }))));
H.lessonFor = code => { for (const u of UNITS.filter(Boolean)) { const l = u.lessons.find(x => x.curriculum.includes(code)); if (l) return l; } return null; };
H.lessonText = l => H.plain(l.blocks.map(b => b.p || b.h3 || (b.list || b.olist || []).join(' ') || (b.table ? b.table.rows.flat().join(' ') : '') || (b.box ? (b.box.text || '') + ' ' + (b.box.list || []).join(' ') : '') || (b.note ? b.note.text || '' : '') || (b.think || '')).join(' '));
H.words = s => new Set(H.norm(H.plain(s)).split(' ').filter(w => w.length > 3));
H.overlap = (a, b) => { let n = 0; a.forEach(w => { if (b.has(w)) n++; }); return n; };
H.seedRnd = seed => { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; };
H.pick = (arr, k, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, k); };

/* Accuracy and readiness for a curriculum code */
H.readiness = code => {
  const qs = H.allQ().filter(q => (q.codes || []).includes(code)), d = H.rev.d;
  const tried = qs.filter(q => d.log[q.id] && d.log[q.id].length);
  const acc = tried.length ? tried.reduce((s, q) => { const l = d.log[q.id]; return s + l[l.length - 1]; }, 0) / tried.length : null;
  const conf = d.conf[code] || 0;
  let score = null;
  if (acc != null) score = conf ? 0.6 * acc + 0.4 * (conf - 1) / 2 : acc; else if (conf) score = (conf - 1) / 2;
  const st = score == null ? 'none' : score >= 0.75 ? 'green' : score >= 0.5 ? 'amber' : 'red';
  return { code, acc, n: tried.length, total: qs.length, conf, score, st };
};
H.RAG = { green: 'Secure', amber: 'Getting there', red: 'Needs work', none: 'Not started' };
H.ragChip = st => `<span class="rag rag-${st}">${H.RAG[st]}</span>`;
H.weakest = (k, codes) => (codes || H.allCodes().map(c => c.code)).map(H.readiness).sort((a, b) => { const o = { red: 0, amber: 1, none: 2, green: 3 }; return o[a.st] - o[b.st] || (a.score == null ? 1 : a.score) - (b.score == null ? 1 : b.score); }).slice(0, k);

/* ---------- Mark for revision ---------- */
H.markBtn = (key, t, title, href) => { const on = !!H.rev.d.marks[key]; return `<button type="button" class="btn sm mk no-print" data-mark="${H.esc(key)}" data-mt="${H.esc(t)}" data-mtitle="${H.esc(H.plain(title)).slice(0, 140)}" data-mhref="${H.esc(href)}" aria-pressed="${on}">${on ? 'Marked for revision' : 'Mark for revision'}</button>`; };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mark]'); if (!b) return;
  const k = b.dataset.mark, m = H.rev.d.marks;
  if (m[k]) delete m[k]; else m[k] = { t: b.dataset.mt, title: b.dataset.mtitle, href: b.dataset.mhref, at: Date.now() };
  H.rev.save(); const on = !!m[k]; b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Marked for revision' : 'Mark for revision';
});
/* Interactives get a mark button under the "What to notice" line */
(() => { const fr = H.frame; H.frame = (el, def) => { const body = fr(el, def); const name = el.dataset.ix, lid = (location.hash.match(/#(u\d+-l\d+)/) || [])[1] || ''; H.$('.notice', el).insertAdjacentHTML('afterend', `<div class="ixmk">${H.markBtn('I:' + name, 'Interactive', def.title, lid ? '#' + lid : location.hash || '#home')}</div>`); return body; }; })();

/* ---------- Questions: explanation feedback, mark buttons, answer log ---------- */
(() => { const mk = H.mark; H.mark = (id, ok) => { mk(id, ok); H.rev.answer(id, ok); }; })();
(() => { const qi = H.qItem; H.qItem = (i, n) => { const h = qi(i, n), a = h.indexOf('<div class="qh">'), b = h.indexOf('</div>', a); return h.slice(0, b) + `${i.marks && i.type === 'short' ? `<span class="chip">${i.marks} mark${i.marks > 1 ? 's' : ''}</span>` : ''}${H.markBtn('Q:' + i.id, 'Question', i.q, '#revision-practice/q:' + i.id)}` + h.slice(b); }; })();
H.answerText = i => i.type === 'mcq' ? i.options[i.answer] : i.type === 'tf' ? (i.answer ? 'True' : 'False') : i.type === 'fill' ? i.answers[0] : '';
H.fbHTML = (i, ok, box) => {
  if (!i.exp) return `<div class="fb ${ok ? 'ok' : 'no'}">${H.fmt(ok ? i.fbOk : i.fbNo)}</div>`;
  let why = '';
  if (!ok && i.type === 'mcq' && i.why) { const c = box && H.$('input:checked', box); if (c && i.why[+c.value]) why = H.fmt(i.why[+c.value]) + ' '; }
  const ans = !ok && i.type !== 'short' ? `The answer is <strong>${H.fmt(H.answerText(i))}</strong>. ` : '';
  return `<div class="fb ${ok ? 'ok' : 'no'}"><strong>${ok ? 'Correct.' : 'Not quite.'}</strong> ${why}${ans}${H.fmt(i.exp)}</div>`;
};
/* Practice quiz with explanations (replaces the basic one) */
H.quiz = (body, items, unitN) => {
  let filter = 'all';
  const draw = () => {
    const list = items.filter(i => filter === 'all' || (filter === 'ca' ? i.ca : i.type === 'short'));
    body.innerHTML = `<div class="qbar"><div class="seg" role="group" aria-label="Filter questions"><button data-f="all" aria-pressed="${filter === 'all'}">All</button><button data-f="ca" aria-pressed="${filter === 'ca'}">Curriculum assessment</button><button data-f="w" aria-pressed="${filter === 'w'}">Written answers</button></div><span class="mut">${list.length} questions</span></div><div class="qz">${list.map((i, n) => H.qItem(i, n + 1)).join('')}</div>`;
    H.$$('.img-mount', body).forEach(m => ImageService.mountOne(m, unitN));
  };
  draw();
  body.addEventListener('click', e => {
    const f = e.target.closest('[data-f]'); if (f) { filter = f.dataset.f; draw(); return; }
    H.qAct(e, items);
  });
};
H.qAct = (e, items, after) => {
  const b = e.target.closest('[data-qa]'); if (!b) return;
  const box = b.closest('.q'), it = items.find(i => i.id === box.dataset.id), out = H.$('.qout', box), act = b.dataset.qa;
  if (act === 'reset') { box.outerHTML = H.qItem(it, box.dataset.n); return; }
  if (act === 'model') { H.$('.modelwrap', box).hidden = false; b.hidden = true; return; }
  if (act === 'self-ok' || act === 'self-no') { const ok = act === 'self-ok'; H.mark(it.id, ok); out.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Marked as correct.' : 'Saved to your mistake bank. Compare your answer with each point above.'}</div>`; H.$$('[data-qa^=self]', box).forEach(x => { x.disabled = true; }); if (after) after(ok); return; }
  const ok = H.grade(it, box);
  if (ok === null) { out.innerHTML = `<div class="fb no">Answer the question first.</div>`; return; }
  H.mark(it.id, ok); out.innerHTML = H.fbHTML(it, ok, box);
  if (it.type === 'mcq' || it.type === 'tf') H.$$('.opt', box).forEach(o => { const v = o.querySelector('input').value; o.classList.toggle('ok', String(it.answer) === v); });
  if (after) after(ok);
};

/* ---------- Flashcards ---------- */
H.INT = [0, 1, 2, 4, 8, 16];
H.allCards = () => {
  if (H._cards) return H._cards;
  const out = [], lw = {};
  UNITS.filter(Boolean).forEach(u => {
    u.lessons.forEach(l => { lw[l.id] = H.words(H.lessonText(l)); });
    const lessonOf = txt => { const w = H.words(txt); let best = null, sc = 0; u.lessons.forEach(l => { const o = H.overlap(w, lw[l.id]); if (o > sc) { sc = o; best = l; } }); return best || u.lessons[0]; };
    u.glossary.forEach(g => { const l = u.lessons.find(x => H.norm(H.lessonText(x)).includes(H.norm(g.term))) || lessonOf(g.def); out.push({ id: 'g:' + u.n + ':' + H.norm(g.term).replace(/ /g, '-'), n: u.n, kind: 'Key term', front: g.term, back: g.def, codes: l.curriculum, l: l.id }); });
    u.lessons.forEach(l => { if (H.KEYS[l.id]) out.push({ id: 'k:' + l.id, n: u.n, kind: 'Key points', front: `Recall the key points of ${l.num} ${l.title}`, back: `<ul class="l">${H.KEYS[l.id].map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>`, html: true, codes: l.curriculum, l: l.id }); });
    (u.revision.groups || []).forEach(g => g.points.forEach((p, j) => { const t = H.plain(p), k = t.indexOf(' = '); if (k > 0 && k < 42 && /[A-Za-z]/.test(t.slice(0, k))) { const l = lessonOf(p); out.push({ id: 'f:' + u.n + ':' + H.norm(t.slice(0, k)).replace(/ /g, '-') + ':' + j, n: u.n, kind: 'Formula', front: `Complete: ${t.slice(0, k)} = …`, back: p, codes: l.curriculum, l: l.id }); } }));
    u.mistakes.forEach((m, j) => { const l = lessonOf(m.title + ' ' + m.text); out.push({ id: 'm:' + u.n + ':' + j, n: u.n, kind: 'Common mistake', front: `What is wrong with this? ${H.plain(m.title)}`, back: m.text, codes: l.curriculum, l: l.id }); });
  });
  return (H._cards = out);
};
H.cardState = id => H.rev.d.cards[id];
H.isDue = c => { const s = H.cardState(c.id); return s && s.due <= H.rev.today(); };
H.cardCounts = f => { const cs = H.allCards().filter(f || (() => true)); return { due: cs.filter(H.isDue).length, fresh: cs.filter(c => !H.cardState(c.id)).length, total: cs.length, boxes: [1, 2, 3, 4, 5].map(b => cs.filter(c => (H.cardState(c.id) || {}).b === b).length) }; };
H.rate = (id, r) => {
  const t = H.rev.today(), s = H.rev.d.cards[id] || { b: 0 };
  let b = s.b;
  if (r === 'again') b = 1; else if (r === 'hard') b = Math.max(1, b); else if (r === 'good') b = Math.min(5, b + 1); else b = Math.min(5, b + 2);
  const due = r === 'again' ? t : r === 'hard' ? t + 1 : t + H.INT[b];
  H.rev.d.cards[id] = { b, due, last: t }; H.rev.save(); return H.rev.d.cards[id];
};
H.nextLabel = (id, r) => { const s = H.cardState(id) || { b: 0 }; let b = s.b; if (r === 'again') return 'today'; if (r === 'hard') return '1 day'; b = r === 'good' ? Math.min(5, b + 1) : Math.min(5, b + 2); const d = H.INT[b]; return `${d} day${d > 1 ? 's' : ''}`; };

/* ---------- Revision UI ---------- */
H.revUI = {
  codeSelect(id, sel, unit) {
    return `<select id="${id}"><option value="">Any outcome</option>${CURRICULUM.filter(cu => !unit || cu.n === unit).map(cu => `<optgroup label="Unit ${cu.n}: ${H.esc(cu.title)}">${cu.items.map(i => `<option value="${i.code}"${i.code === sel ? ' selected' : ''}>${i.code} ${H.esc(i.text.split(':')[0])}</option>`).join('')}</optgroup>`).join('')}</select>`;
  },
  unitSelect(id, sel) { return `<select id="${id}"><option value="">All units</option>${UNITS.filter(Boolean).map(u => `<option value="${u.n}"${+sel === u.n ? ' selected' : ''}>Unit ${u.n}: ${H.esc(u.title)}</option>`).join('')}</select>`; },
  nav(cur) {
    const t = [['', 'Overview'], ['cards', 'Flashcards'], ['practice', 'Practice'], ['mistakes', 'Mistake bank'], ['readiness', 'Readiness'], ['mock', 'Mock test'], ['plan', 'Planner'], ['marked', 'Marked']];
    return `<nav class="rtabs" aria-label="Revision tools">${t.map(x => `<a href="#revision${x[0] ? '-' + x[0] : ''}"${cur === x[0] ? ' aria-current="page"' : ''}>${x[1]}</a>`).join('')}</nav>`;
  },
  /* Hub and router for #revision-… */
  hub(main, raw) {
    const [path, arg] = raw.split('/'), tool = path.replace(/^revision-?/, '');
    const head = `<h1>Revision</h1>${this.nav(tool)}`;
    if (tool === 'cards') { main.innerHTML = head + '<div id="rv"></div>'; this.cards(H.$('#rv'), { code: arg && /^C/.test(arg) ? arg : '', unit: arg && /^u\d/.test(arg) ? +arg.slice(1) : '' }); return; }
    if (tool === 'practice') { main.innerHTML = head + '<div id="rv"></div>'; this.practice(H.$('#rv'), arg || ''); return; }
    if (tool === 'mistakes') { main.innerHTML = head + '<div id="rv"></div>'; this.bank(H.$('#rv'), {}); return; }
    if (tool === 'readiness') { main.innerHTML = head + '<div id="rv"></div>'; this.readiness(H.$('#rv'), {}); return; }
    if (tool === 'mock') { main.innerHTML = head + '<div id="rv"></div>'; this.mock(H.$('#rv')); return; }
    if (tool === 'plan') { main.innerHTML = head + '<div id="rv"></div>'; this.plan(H.$('#rv')); return; }
    if (tool === 'marked') { main.innerHTML = head + '<div id="rv"></div>'; this.marked(H.$('#rv')); return; }
    const cc = H.cardCounts(), bank = Object.keys(H.rev.d.bank).length, rs = H.allCodes().map(c => H.readiness(c.code)), cnt = s => rs.filter(r => r.st === s).length;
    const last = H.rev.d.mocks[H.rev.d.mocks.length - 1], mk = Object.keys(H.rev.d.marks).length, today = this.todayPlan();
    main.innerHTML = `${head}<p class="lead">Short, regular sessions work best: recall from memory, check, and come back to what you got wrong. Everything here is saved only on this device.</p>
      <div class="tiles">
        <a class="tile" href="#revision-cards"><strong>Flashcards</strong><span>${cc.due} due today · ${cc.fresh} new</span></a>
        <a class="tile" href="#revision-practice"><strong>Practice</strong><span>Build a quiz by unit, outcome and question type</span></a>
        <a class="tile" href="#revision-mistakes"><strong>Mistake bank</strong><span>${bank ? `${bank} question${bank > 1 ? 's' : ''} to get right twice` : 'Empty: wrong answers appear here'}</span></a>
        <a class="tile" href="#revision-readiness"><strong>Readiness</strong><span>${cnt('green')} secure · ${cnt('amber')} getting there · ${cnt('red')} need work · ${cnt('none')} not started</span></a>
        <a class="tile" href="#revision-mock"><strong>Mock test</strong><span>${last ? `Last: ${last.score} of ${last.total} marks` : 'BLE format: 50 marks, 2 hours'}</span></a>
        <a class="tile" href="#revision-plan"><strong>Planner</strong><span>${H.rev.d.plan ? 'Plan to ' + new Date(H.rev.d.plan.end * 86400000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'Day-by-day plan to your exam'}</span></a>
        <a class="tile" href="#revision-marked"><strong>Marked for revision</strong><span>${mk} item${mk === 1 ? '' : 's'}</span></a>
      </div>
      ${today ? `<h2>Today’s plan</h2>${today}` : ''}
      <h2>Revise this next</h2>${this.nextList(5)}
      <h2>Unit revision pages</h2><ul class="ulinks">${UNITS.filter(Boolean).map(u => `<li><a href="#u${u.n}-revision">Unit ${u.n}: ${H.esc(u.title)}</a></li>`).join('')}</ul>`;
  },
  nextList(k, codes) {
    const w = H.weakest(k, codes).filter(r => r.st !== 'green');
    if (!w.length) return '<p>Every outcome is secure. Keep your flashcards up to date and try a mock test.</p>';
    return `<ol class="nextl">${w.map(r => { const c = H.allCodes().find(x => x.code === r.code), l = H.lessonFor(r.code); return `<li><div><span class="chip code">${r.code}</span> ${H.esc(c.text)} ${H.ragChip(r.st)}${r.n ? ` <span class="mut">${Math.round(r.acc * 100)}% of ${r.n} answered</span>` : ''}</div><div class="ctl">${l ? `<a class="btn sm" href="#${l.id}-summary">Summary</a>` : ''}<a class="btn sm pri" href="#revision-practice/${r.code}">Practise</a><a class="btn sm" href="#revision-cards/${r.code}">Flashcards</a></div></li>`; }).join('')}</ol>`;
  },

  /* Flashcards: due cards first, then up to 15 new ones */
  cards(el, o) {
    let unit = o.unit || '', code = o.code || '', marked = false, queue = [], cur = null, shown = false, newCount = 0;
    const filt = c => (!unit || c.n === +unit) && (!code || c.codes.includes(code)) && (!marked || H.rev.d.marks['C:' + c.id]);
    const build = () => { const cs = H.allCards().filter(filt), due = cs.filter(H.isDue), fresh = cs.filter(c => !H.cardState(c.id)); queue = due.concat(fresh.slice(0, 15)); newCount = Math.min(15, fresh.length); cur = queue.shift() || null; shown = false; };
    const head = () => { const cc = H.cardCounts(filt); return `<div class="fcbar"><div class="fcf"><label>Unit ${H.revUI.unitSelect('fcU', unit)}</label><label>Outcome ${H.revUI.codeSelect('fcC', code, unit ? +unit : 0)}</label><label class="chk"><input type="checkbox" id="fcM"${marked ? ' checked' : ''}> Marked only</label></div><p class="mut">${cc.due} due today · ${cc.fresh} new · ${cc.total} cards. Boxes 1–5: ${cc.boxes.join(' · ')}</p></div>`; };
    const draw = () => {
      if (!cur) { el.innerHTML = head() + `<div class="panel"><p><strong>No cards left in this session.</strong> ${H.cardCounts(filt).due ? '' : 'Come back tomorrow for the next due cards, or choose another unit.'}</p><a class="btn" href="#revision">Back to revision</a></div>`; return; }
      const left = queue.length + 1;
      el.innerHTML = head() + `<div class="fc" aria-live="polite"><div class="fch"><span class="chip">${H.esc(cur.kind)}</span><span class="mut">Unit ${cur.n} · ${cur.codes.join(', ')} · ${left} left</span>${H.markBtn('C:' + cur.id, 'Flashcard', cur.front, '#revision-cards')}</div>
        <div class="fcfront">${H.fmt(cur.front)}</div>${shown ? `<div class="fcback">${cur.html ? cur.back : H.fmt(cur.back)}</div>` : ''}
        <div class="ctl fcctl">${shown ? ['again', 'hard', 'good', 'easy'].map((r, i) => `<button class="btn${r === 'good' ? ' pri' : ''}" data-rate="${r}"><span>${r[0].toUpperCase() + r.slice(1)}</span><small>${H.nextLabel(cur.id, r)}</small></button>`).join('') : '<button class="btn pri" data-show>Show answer</button>'}</div>
        <p class="mut sm">${shown ? 'How well did you remember it? Keys 1–4.' : 'Say or write the answer first, then check. Key: Space.'}</p><p class="sm"><a href="#${cur.l}">Open the lesson</a></p></div>`;
      const f = H.$(shown ? '[data-rate=good]' : '[data-show]', el); if (f) f.focus({ preventScroll: true });
    };
    el.addEventListener('change', e => { if (e.target.id === 'fcU') { unit = e.target.value; code = ''; } if (e.target.id === 'fcC') code = e.target.value; if (e.target.id === 'fcM') marked = e.target.checked; build(); draw(); });
    el.addEventListener('click', e => {
      if (e.target.closest('[data-show]')) { shown = true; draw(); return; }
      const r = e.target.closest('[data-rate]'); if (!r) return;
      const st = H.rate(cur.id, r.dataset.rate); if (r.dataset.rate === 'again') queue.push(cur); cur = queue.shift() || null; shown = false; draw();
    });
    const key = e => { if (!el.isConnected) { document.removeEventListener('keydown', key); return; } if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || !cur) return; if (!shown && e.key === ' ') { e.preventDefault(); shown = true; draw(); } else if (shown && /^[1-4]$/.test(e.key)) { const b = H.$(`[data-rate=${['again', 'hard', 'good', 'easy'][+e.key - 1]}]`, el); if (b) b.click(); } };
    document.addEventListener('keydown', key);
    build(); draw();
  },

  /* Retrieval practice: build a mixed quiz, one question at a time */
  practice(el, arg) {
    const pre = { unit: '', code: '', src: 'all', lesson: '', q: '' };
    if (/^C/.test(arg)) pre.code = arg; else if (/^u\d+-l\d+$/.test(arg)) pre.lesson = arg; else if (/^u\d+$/.test(arg)) pre.unit = arg.slice(1); else if (arg === 'mistakes' || arg === 'marked' || arg === 'new') pre.src = arg; else if (/^q:/.test(arg)) pre.q = arg.slice(2);
    const types = [['mcq', 'Multiple choice'], ['tf', 'True or false'], ['fill', 'Fill in'], ['short', 'Written answer']];
    const pool = o => H.allQ().filter(q => (!o.unit || q._n === +o.unit) && (!o.code || (q.codes || []).includes(o.code)) && (!o.lesson || q.l === o.lesson) && o.types.includes(q.type) && (o.src !== 'mistakes' || H.rev.d.bank[q.id]) && (o.src !== 'marked' || H.rev.d.marks['Q:' + q.id]) && (o.src !== 'new' || !H.rev.d.log[q.id]));
    const form = () => {
      el.innerHTML = `<div class="panel"><h2 style="margin-top:0">Build a practice quiz</h2>
        <div class="pgrid"><label>Unit ${H.revUI.unitSelect('pU', pre.unit)}</label><label>Outcome ${H.revUI.codeSelect('pC', pre.code)}</label>
        <label>Questions from <select id="pS"><option value="all">All questions</option><option value="new"${pre.src === 'new' ? ' selected' : ''}>Not answered yet</option><option value="mistakes"${pre.src === 'mistakes' ? ' selected' : ''}>Mistake bank</option><option value="marked"${pre.src === 'marked' ? ' selected' : ''}>Marked for revision</option></select></label>
        <label>How many <select id="pN"><option>5</option><option selected>10</option><option>20</option><option value="999">All</option></select></label></div>
        <fieldset class="ptypes"><legend>Question types</legend>${types.map(t => `<label class="chk"><input type="checkbox" value="${t[0]}" checked> ${t[1]}</label>`).join('')}</fieldset>
        ${pre.lesson ? `<p class="mut">Only questions from lesson ${H.esc(pre.lesson.replace('u', 'Unit ').replace('-l', ', lesson '))}. <a href="#revision-practice">Clear</a></p>` : ''}
        <p class="mut" id="pCount"></p><button class="btn pri" id="pGo">Start</button></div>`;
      const opts = () => ({ unit: H.$('#pU', el).value, code: H.$('#pC', el).value, src: H.$('#pS', el).value, lesson: pre.lesson, types: H.$$('.ptypes input:checked', el).map(x => x.value) });
      const count = () => { const n = pool(opts()).length; H.$('#pCount', el).textContent = `${n} question${n === 1 ? '' : 's'} match.`; H.$('#pGo', el).disabled = !n; };
      el.onchange = count; count();
      H.$('#pGo', el).onclick = () => { const o = opts(), n = +H.$('#pN', el).value, r = H.seedRnd(Date.now() % 100000 + 7); run(H.pick(pool(o), n, r)); };
    };
    const run = qs => {
      let i = 0; const res = [];
      const show = () => {
        if (i >= qs.length) { summary(); return; }
        const q = qs[i];
        el.innerHTML = `<p class="mut">Question ${i + 1} of ${qs.length} · Unit ${q._n}</p><div class="qz">${H.qItem(q, i + 1)}</div><div class="ctl"><button class="btn" id="pNext" hidden>${i + 1 < qs.length ? 'Next question' : 'See results'}</button><button class="btn" id="pStop">End quiz</button></div>`;
        H.$$('.img-mount', el).forEach(m => ImageService.mountOne(m, q._n));
        H.$$('[data-qa=reset]', el).forEach(b => b.remove());
      };
      el.onchange = null;
      el.onclick = e => {
        if (e.target.id === 'pNext') { i++; show(); return; }
        if (e.target.id === 'pStop') { qs = qs.slice(0, i); summary(); return; }
        H.qAct(e, qs, ok => { res[i] = { q: qs[i], ok }; H.$$('.q [data-qa=check]', el).forEach(b => { b.disabled = true; }); const nx = H.$('#pNext', el); nx.hidden = false; nx.focus({ preventScroll: true }); });
      };
      const summary = () => {
        const done = res.filter(Boolean), ok = done.filter(r => r.ok).length, by = {};
        done.forEach(r => (r.q.codes || []).forEach(c => { by[c] = by[c] || [0, 0]; by[c][1]++; if (r.ok) by[c][0]++; }));
        el.onclick = null;
        el.innerHTML = `<div class="panel"><h2 style="margin-top:0">Result: ${ok} of ${done.length} correct</h2>${done.length ? `<div class="tbl"><table><caption class="vh">Result by outcome</caption><thead><tr><th scope="col">Outcome</th><th scope="col">Correct</th><th scope="col">Now</th></tr></thead><tbody>${Object.keys(by).map(c => `<tr><td><span class="chip code">${c}</span> ${H.esc((H.allCodes().find(x => x.code === c) || {}).text || '')}</td><td>${by[c][0]} of ${by[c][1]}</td><td>${H.ragChip(H.readiness(c).st)}</td></tr>`).join('')}</tbody></table></div>` : ''}
          <p>${done.length - ok ? `${done.length - ok} wrong answer${done.length - ok > 1 ? 's are' : ' is'} now in your mistake bank.` : ''}</p><div class="ctl"><a class="btn pri" href="#revision-practice">New quiz</a><a class="btn" href="#revision-mistakes">Mistake bank</a><a class="btn" href="#revision-readiness">Readiness</a></div></div>`;
      };
      show();
    };
    if (pre.q) { const q = H.qById(pre.q); if (q) { run([q]); return; } }
    form();
  },

  /* Mistake bank: wrong answers stay until answered correctly twice in a row */
  bank(el, o) {
    const ids = Object.keys(H.rev.d.bank).filter(id => { const q = H.qById(id); return q && (!o.unit || q._n === o.unit); });
    if (!ids.length) { el.innerHTML = `<div class="panel"><p><strong>Your mistake bank is empty.</strong> Every question you get wrong in a quiz, practice session or mock test is saved here automatically. It leaves the bank after you answer it correctly twice in a row.</p><a class="btn pri" href="#revision-practice${o.unit ? '/u' + o.unit : ''}">Practise questions</a></div>`; return; }
    const by = {}; ids.forEach(id => { const q = H.qById(id); (by[q._n] = by[q._n] || []).push(q); });
    el.innerHTML = `<p>${ids.length} question${ids.length > 1 ? 's' : ''} to get right twice in a row. <a class="btn pri sm" href="#revision-practice/mistakes">Practise all of them</a></p>${Object.keys(by).map(n => `<h2>Unit ${n}: ${H.esc(App.unit(+n).title)}</h2><ul class="mbl">${by[n].map(q => `<li><a href="#revision-practice/q:${q.id}">${H.fmt(q.q)}</a><span class="mut">${(q.codes || []).join(', ')} · ${H.rev.d.bank[q.id].s} of 2 correct in a row</span></li>`).join('')}</ul>`).join('')}`;
  },

  /* Readiness: confidence + accuracy for each outcome */
  readiness(el, o) {
    const draw = () => {
      const cus = CURRICULUM.filter(cu => !o.unit || cu.n === o.unit);
      el.innerHTML = `${o.unit ? '' : `<p>Rate how confident you feel about each outcome. Your quiz accuracy is added automatically. Status uses both: 60% accuracy and 40% confidence.</p><p class="legend2">${['red', 'amber', 'green', 'none'].map(s => H.ragChip(s)).join(' ')}</p>`}
        ${cus.map(cu => `<h${o.unit ? 3 : 2}>Unit ${cu.n}: ${H.esc(cu.title)}</h${o.unit ? 3 : 2}><div class="tbl"><table class="rdy"><caption class="vh">Readiness for unit ${cu.n}</caption><thead><tr><th scope="col">Outcome</th><th scope="col">Your confidence</th><th scope="col">Quiz accuracy</th><th scope="col">Status</th></tr></thead><tbody>${cu.items.map(it => { const r = H.readiness(it.code); return `<tr><td><span class="chip code">${it.code}</span> ${H.esc(it.text.split(':')[0])}</td><td><div class="seg sm" role="group" aria-label="Confidence for ${it.code}">${[[1, 'Not sure'], [2, 'Getting there'], [3, 'Confident']].map(c => `<button data-conf="${it.code}" data-v="${c[0]}" aria-pressed="${r.conf === c[0]}">${c[1]}</button>`).join('')}</div></td><td>${r.n ? `${Math.round(r.acc * 100)}% <span class="mut">(${r.n} of ${r.total})</span>` : `<span class="mut">0 of ${r.total} answered</span>`}</td><td>${H.ragChip(r.st)}</td></tr>`; }).join('')}</tbody></table></div>`).join('')}
        ${o.unit ? '' : `<h2>Revise this next</h2>${H.revUI.nextList(6)}`}`;
    };
    el.addEventListener('click', e => { const b = e.target.closest('[data-conf]'); if (!b) return; const c = b.dataset.conf, v = +b.dataset.v; H.rev.d.conf[c] = H.rev.d.conf[c] === v ? 0 : v; H.rev.save(); draw(); const nb = H.$(`[data-conf="${c}"][data-v="${v}"]`, el); if (nb) nb.focus(); });
    draw();
  },

  /* ---------- Mock test in the Basic Level Examination format ---------- */
  BP: { 1: { M: 1, S: 1 }, 2: { M: 1, V: 1, L: 1 }, 3: { M: 1, V: 1, S: 1 }, 4: { V: 1, S: 1 }, 5: { M: 1, L: 1 }, 6: { V: 1, L: 1 }, 7: { M: 1, V: 2, S: 2 }, 8: { M: 1, S: 1 }, 9: { M: 1, V: 1, L: 1 }, 10: { M: 2, V: 1, S: 1 }, 11: { M: 1, S: 1 } },
  GROUPS: [['M', 'Group A: Multiple choice', 1], ['V', 'Group B: Very short answer', 1], ['S', 'Group C: Short answer', 2], ['L', 'Group D: Long answer', 4]],
  CMD: [['Define / What is', 'Give the exact meaning in one sentence.', 'Knowledge'], ['Name / List / State / Write', 'Give the facts asked for, no explanation needed. Give exactly as many as asked.', 'Knowledge'], ['Give reason / Why', 'Give the scientific cause, using “because”.', 'Understanding'], ['Differentiate', 'Compare the same feature of both things, point by point.', 'Understanding'], ['Describe / Explain', 'Describe says what happens in order; explain also says why it happens.', 'Understanding'], ['Calculate', 'Write the formula, put in the values, give the answer with its unit.', 'Application'], ['Balance / Write the formula', 'Use valencies or count atoms on both sides.', 'Application'], ['Predict / Suggest', 'Use what you know in a new situation and justify your answer.', 'Higher ability'], ['Draw a labelled diagram', 'In the exam: a neat pencil drawing with labels. In Science4U, practise with the label quizzes in the lessons.', 'Understanding']],
  makePaper(seed) {
    const r = H.seedRnd(seed), ids = [];
    this.GROUPS.forEach(([g]) => Object.keys(this.BP).forEach(n => { const k = this.BP[n][g] || 0; if (!k) return; const pool = H.allQ().filter(q => q._n === +n && q.exam === g); H.pick(pool, k, r).forEach(q => ids.push(q.id)); }));
    return ids;
  },
  mock(el) {
    const M = H.store.get('mock', null);
    if (M && !M.done) { this.mockRun(el, M); return; }
    if (M && M.done && M.marking) { this.mockMark(el, M); return; }
    const hist = H.rev.d.mocks.slice(-5).reverse();
    el.innerHTML = `<div class="panel"><h2 style="margin-top:0">Mock test: Basic Level Examination format</h2>
      <p>The Grade 8 Science and Technology paper of the Basic Level Examination (BLE) has 30 questions for 50 marks in 2 hours. Each mock test picks new questions from every unit in the same pattern.</p>
      <div class="tbl"><table><caption class="vh">Paper format</caption><thead><tr><th scope="col">Group</th><th scope="col">Questions</th><th scope="col">Marks</th></tr></thead><tbody><tr><td>A: Multiple choice</td><td>10 × 1 mark</td><td>10</td></tr><tr><td>B: Very short answer</td><td>8 × 1 mark</td><td>8</td></tr><tr><td>C: Short answer</td><td>8 × 2 marks</td><td>16</td></tr><tr><td>D: Long answer</td><td>4 × 4 marks</td><td>16</td></tr><tr><td><strong>Total</strong></td><td>30 questions, 2 hours</td><td><strong>50</strong></td></tr></tbody></table></div>
      <p class="mut">Marks by unit follow the national grid: Scientific Learning 3, ICT 6, Living Beings 4, Biodiversity 3, Life Process 5, Force and Motion 5, Energy 7, Electricity and Magnetism 3, Matter 6, Materials 5, Earth and Universe 3. About 20% of marks test knowledge, 30% understanding, 30% application and 20% higher ability. Source: <a href="https://ibs.neb.gov.np/mod/resource/view.php?id=44" target="_blank" rel="noopener">National Examinations Board, Assessment Framework for Basic Level Examination</a> (updated January 2025).</p>
      <p>Multiple-choice, true-or-false and fill-in answers are marked automatically. For written answers you see the mark scheme and give yourself marks honestly.</p>
      <div class="ctl"><button class="btn pri" data-mock="timed">Start: 2 hours</button><button class="btn" data-mock="free">Start without a timer</button></div></div>
      <h2>Command words</h2><div class="tbl"><table><caption class="vh">Command words and what they ask for</caption><thead><tr><th scope="col">Command word</th><th scope="col">What to do</th><th scope="col">Level</th></tr></thead><tbody>${this.CMD.map(c => `<tr><td><strong>${c[0]}</strong></td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('')}</tbody></table></div>
      ${hist.length ? `<h2>Your last mock tests</h2><ul class="l">${hist.map(h => `<li>${new Date(h.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}: <strong>${h.score} of ${h.total}</strong> (${Math.round(h.score / h.total * 100)}%)</li>`).join('')}</ul>` : ''}`;
    el.onclick = e => { const b = e.target.closest('[data-mock]'); if (!b) return; const P = { seed: Date.now() % 1000003, ids: this.makePaper(Date.now() % 1000003), ans: {}, start: Date.now(), timed: b.dataset.mock === 'timed', done: false }; H.store.set('mock', P); this.mockRun(el, P); };
  },
  mockRun(el, P) {
    const qs = P.ids.map(H.qById).filter(Boolean); let n = 0, tmr = 0;
    const field = q => { const v = P.ans[q.id] == null ? '' : P.ans[q.id], nm = 'mk_' + q.id;
      if (q.type === 'mcq') return `<div class="opts" role="radiogroup">${q.options.map((o, k) => `<label class="opt"><input type="radio" name="${nm}" value="${k}"${String(v) === String(k) ? ' checked' : ''}> <span>${H.fmt(o)}</span></label>`).join('')}</div>`;
      if (q.type === 'tf') return `<div class="opts" role="radiogroup">${['true', 'false'].map(t => `<label class="opt"><input type="radio" name="${nm}" value="${t}"${v === t ? ' checked' : ''}> ${t === 'true' ? 'True' : 'False'}</label>`).join('')}</div>`;
      if (q.type === 'fill') return `<label class="vh" for="${nm}">Your answer</label><input type="text" id="${nm}" name="${nm}" value="${H.esc(v)}" autocomplete="off">`;
      return `<label class="vh" for="${nm}">Your answer</label><textarea id="${nm}" name="${nm}" rows="${q.marks >= 4 ? 6 : q.marks >= 2 ? 4 : 2}">${H.esc(v)}</textarea>`; };
    el.innerHTML = `<div class="mockbar" role="status"><span id="mkT">${P.timed ? '' : 'No time limit'}</span><button class="btn sm pri" id="mkDone">Finish and mark</button></div>
      ${this.GROUPS.map(([g, t, mk]) => { const gq = qs.filter(q => q.exam === g); return `<section class="mockg"><h2>${t} <span class="mut">(${gq.length} × ${mk} = ${gq.length * mk} marks)</span></h2>${gq.map(q => { n++; return `<div class="q" data-id="${q.id}"><div class="qh"><span>Q${n}</span><span class="chip">Unit ${q._n}</span><span class="chip">${q.marks} mark${q.marks > 1 ? 's' : ''}</span></div><p class="qt">${H.fmt(q.q)}</p>${field(q)}</div>`; }).join('')}</section>`; }).join('')}
      <div class="ctl"><button class="btn pri" id="mkDone2">Finish and mark</button></div>`;
    const save = () => { H.$$('input,textarea', el).forEach(i => { const id = (i.name || '').replace(/^mk_/, ''); if (!id) return; if (i.type === 'radio') { if (i.checked) P.ans[id] = i.value; } else P.ans[id] = i.value; }); H.store.set('mock', P); };
    el.oninput = save; el.onchange = save;
    const finish = () => { clearInterval(tmr); save(); P.done = true; P.marking = true; P.self = {}; H.store.set('mock', P); this.mockMark(el, P); window.scrollTo(0, 0); };
    el.onclick = e => { if (e.target.id === 'mkDone' || e.target.id === 'mkDone2') finish(); };
    if (P.timed) { const end = P.start + 120 * 60000, tick = () => { if (!el.isConnected) { clearInterval(tmr); return; } const left = end - Date.now(); if (left <= 0) { finish(); return; } const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60; H.$('#mkT', el).textContent = `Time left: ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:${String(s).padStart(2, '0')}`; }; tick(); tmr = setInterval(tick, 1000); }
  },
  autoMark(q, a) { if (q.type === 'short') return null; if (a == null || a === '') return 0; if (q.type === 'mcq') return String(a) === String(q.answer) ? 1 : 0; if (q.type === 'tf') return a === String(q.answer) ? 1 : 0; if (q.type === 'fill') return q.answers.some(x => H.norm(x) === H.norm(a)) ? 1 : 0; return null; },
  mockMark(el, P) {
    const qs = P.ids.map(H.qById).filter(Boolean); let n = 0;
    el.innerHTML = `<div class="panel"><h2 style="margin-top:0">Mark your paper</h2><p>Automatic marks are already given. For each written answer, compare with the mark scheme and choose your marks.</p></div>
      ${qs.map(q => { n++; const a = P.ans[q.id], am = this.autoMark(q, a), yours = q.type === 'mcq' ? (a != null && a !== '' ? q.options[+a] : '') : q.type === 'tf' ? (a ? (a === 'true' ? 'True' : 'False') : '') : (a || '');
        return `<div class="q" data-id="${q.id}"><div class="qh"><span>Q${n}</span><span class="chip">Unit ${q._n}</span><span class="chip">${q.marks} mark${q.marks > 1 ? 's' : ''}</span></div><p class="qt">${H.fmt(q.q)}</p><p><span class="mut">Your answer:</span> ${yours ? H.esc(yours) : '<em>No answer</em>'}</p>
        ${am != null ? `<div class="fb ${am ? 'ok' : 'no'}"><strong>${am ? 'Correct.' : 'Not quite.'}</strong> ${am ? '' : `The answer is <strong>${H.fmt(H.answerText(q))}</strong>. `}${H.fmt(q.exp || '')} <span class="mut">(${am} of 1)</span></div>`
          : `<div class="model"><strong>Mark scheme.</strong> ${H.fmt(q.model || '')}${q.points ? `<ul class="l">${q.points.map(p => `<li>${H.fmt(p)}</li>`).join('')}</ul>` : ''}</div><label class="selfm">Your marks <select data-self="${q.id}">${Array.from({ length: q.marks + 1 }, (_, k) => `<option value="${k}"${(P.self[q.id] || 0) === k ? ' selected' : ''}>${k} of ${q.marks}</option>`).join('')}</select></label>`}</div>`; }).join('')}
      <div class="ctl"><button class="btn pri" id="mkRes">See my result</button></div>`;
    el.onchange = e => { const s = e.target.closest('[data-self]'); if (s) { P.self[s.dataset.self] = +s.value; H.store.set('mock', P); } };
    el.oninput = null;
    el.onclick = e => { if (e.target.id !== 'mkRes') return; this.mockResult(el, P); };
  },
  mockResult(el, P) {
    const qs = P.ids.map(H.qById).filter(Boolean), got = {}, byU = {}, byC = {}, byG = {};
    let score = 0, total = 0;
    qs.forEach(q => { const am = this.autoMark(q, P.ans[q.id]), m = am != null ? am : (P.self[q.id] || 0); got[q.id] = m; score += m; total += q.marks;
      byU[q._n] = byU[q._n] || [0, 0]; byU[q._n][0] += m; byU[q._n][1] += q.marks;
      byG[q.exam] = byG[q.exam] || [0, 0]; byG[q.exam][0] += m; byG[q.exam][1] += q.marks;
      (q.codes || []).forEach(c => { byC[c] = byC[c] || [0, 0]; byC[c][0] += m; byC[c][1] += q.marks; });
      H.mark(q.id, m >= q.marks / 2); });
    H.rev.d.mocks.push({ at: Date.now(), score, total, byC }); H.rev.save(); H.store.del('mock');
    const weak = Object.keys(byC).filter(c => byC[c][0] / byC[c][1] < 0.5);
    el.innerHTML = `<div class="panel"><h2 style="margin-top:0">Result: ${score} of ${total} marks (${Math.round(score / total * 100)}%)</h2>
      <div class="tbl"><table><caption class="vh">Marks by group</caption><thead><tr><th scope="col">Group</th><th scope="col">Marks</th></tr></thead><tbody>${this.GROUPS.map(([g, t]) => byG[g] ? `<tr><td>${t}</td><td>${byG[g][0]} of ${byG[g][1]}</td></tr>` : '').join('')}</tbody></table></div></div>
      <h2>By unit</h2><div class="tbl"><table><caption class="vh">Marks by unit</caption><thead><tr><th scope="col">Unit</th><th scope="col">Marks</th></tr></thead><tbody>${Object.keys(byU).map(n => `<tr><td>Unit ${n}: ${H.esc(App.unit(+n).title)}</td><td>${byU[n][0]} of ${byU[n][1]}</td></tr>`).join('')}</tbody></table></div>
      <h2>By outcome</h2><div class="tbl"><table><caption class="vh">Marks by curriculum outcome</caption><thead><tr><th scope="col">Outcome</th><th scope="col">Marks</th><th scope="col">Next step</th></tr></thead><tbody>${Object.keys(byC).sort().map(c => `<tr><td><span class="chip code">${c}</span> ${H.esc((H.allCodes().find(x => x.code === c) || {}).text || '')}</td><td>${byC[c][0]} of ${byC[c][1]}</td><td>${byC[c][0] / byC[c][1] < 0.5 ? `<a href="#revision-practice/${c}">Practise ${c}</a>` : '<span class="mut">–</span>'}</td></tr>`).join('')}</tbody></table></div>
      <p>${weak.length ? `Revise first: ${weak.map(c => `<span class="chip code">${c}</span>`).join(' ')}. Questions with less than half marks are now in your mistake bank.` : 'No outcome scored below half. Try another mock test in a few days.'}</p>
      <div class="ctl"><a class="btn pri" href="#revision-readiness">Readiness</a><a class="btn" href="#revision-mistakes">Mistake bank</a><button class="btn" data-again>New mock test</button></div>`;
    el.onclick = e => { if (e.target.closest('[data-again]')) this.mock(el); };
    el.onchange = null;
  },

  /* ---------- Revision planner ---------- */
  buildPlan(p) {
    const days = Math.max(1, p.end - p.start), rs = H.allCodes().map(c => H.readiness(c.code)), ord = { red: 0, none: 1, amber: 2, green: 3 };
    const order = rs.sort((a, b) => ord[a.st] - ord[b.st] || (a.score || 0) - (b.score || 0)).flatMap(r => r.st === 'red' ? [r.code, r.code] : [r.code]);
    const out = [];
    for (let i = 0; i < days; i++) {
      const day = p.start + i, last = i === days - 1, tasks = [{ t: 'Flashcards due today', href: '#revision-cards', min: 10 }];
      if (last) tasks.push({ t: 'Mistake bank', href: '#revision-practice/mistakes', min: 15 }, { t: 'Read the revision cards of your weakest units', href: '#revision-readiness', min: 15 });
      else if (days >= 7 && (i + 1) % 7 === 0) tasks.push({ t: 'Mock test (2 hours)', href: '#revision-mock', min: 120 });
      else { const per = p.min >= 45 ? 2 : 1; for (let k = 0; k < per; k++) { const c = order[(i * per + k) % order.length], l = H.lessonFor(c), cc = H.allCodes().find(x => x.code === c); tasks.push({ t: `${c} ${cc.text}: read the summary, then practise`, href: l ? `#${l.id}-summary` : '#revision', href2: `#revision-practice/${c}`, min: Math.round((p.min - 10) / per) }); } }
      out.push({ day, tasks });
    }
    return out;
  },
  todayPlan() {
    const p = H.rev.d.plan; if (!p) return '';
    const t = H.rev.today(), d = this.buildPlan(p).find(x => x.day === t); if (!d) return t >= p.end ? '<p>Your planned period has ended. Set a new date in the planner.</p>' : '';
    return this.dayHTML(d, true);
  },
  dayHTML(d, open) {
    const dt = new Date(d.day * 86400000).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    return `<div class="pday${d.day === H.rev.today() ? ' today' : ''}"><h3>${dt}</h3><ul>${d.tasks.map((t, j) => { const k = d.day + ':' + j, done = !!H.rev.d.planDone[k]; return `<li><label class="chk"><input type="checkbox" data-pdone="${k}"${done ? ' checked' : ''}> <span${done ? ' class="mut"' : ''}>${H.esc(t.t)} <span class="mut">· ${t.min} min</span></span></label> <a href="${t.href}">Open</a>${t.href2 ? ` · <a href="${t.href2}">Practise</a>` : ''}</li>`; }).join('')}</ul></div>`;
  },
  plan(el) {
    const draw = () => {
      const p = H.rev.d.plan, t = H.rev.today(), iso = d => new Date(d * 86400000).toISOString().slice(0, 10);
      el.innerHTML = `<div class="panel"><h2 style="margin-top:0">Plan your revision</h2><p>Enter your exam date or the number of weeks you have. The plan starts with your weakest outcomes (from Readiness) and adds a mock test every seventh day.</p>
        <div class="pgrid"><label>Exam date <input type="date" id="plD" min="${iso(t + 1)}" value="${p ? iso(p.end) : ''}"></label><label>or weeks from today <select id="plW"><option value="">–</option>${[1, 2, 3, 4, 6, 8].map(w => `<option>${w}</option>`).join('')}</select></label><label>Minutes a day <select id="plM">${[20, 30, 45, 60].map(m => `<option${(p ? p.min : 30) === m ? ' selected' : ''}>${m}</option>`).join('')}</select></label></div>
        <div class="ctl"><button class="btn pri" id="plGo">Make my plan</button>${p ? '<button class="btn" id="plClear">Delete plan</button>' : ''}</div></div>
        ${p ? `<h2>Your plan</h2><p class="mut">Built from your readiness on the day you made it. Make it again after a few days to follow your progress.</p><div class="plan">${this.buildPlan(p).filter(d => d.day >= t).map(d => this.dayHTML(d)).join('')}</div>` : ''}`;
    };
    el.onclick = e => {
      if (e.target.id === 'plGo') { const t = H.rev.today(), dv = H.$('#plD', el).value, w = +H.$('#plW', el).value; let end = 0; if (w) end = t + w * 7; else if (dv) end = Math.floor(new Date(dv + 'T00:00:00Z').getTime() / 86400000); if (!end || end <= t) { H.$('#plD', el).focus(); return; } H.rev.d.plan = { start: t, end, min: +H.$('#plM', el).value }; H.rev.d.planDone = {}; H.rev.save(); draw(); }
      if (e.target.id === 'plClear') { H.rev.d.plan = null; H.rev.save(); draw(); }
    };
    el.onchange = e => { const c = e.target.closest('[data-pdone]'); if (c) { H.rev.d.planDone[c.dataset.pdone] = c.checked; H.rev.save(); } };
    draw();
  },

  /* ---------- Marked for revision ---------- */
  marked(el) {
    const draw = () => {
      const m = H.rev.d.marks, ks = Object.keys(m);
      if (!ks.length) { el.innerHTML = '<div class="panel"><p><strong>Nothing marked yet.</strong> Use “Mark for revision” on any lesson, question, flashcard or interactive to collect it here.</p></div>'; return; }
      const groups = {}; ks.forEach(k => { (groups[m[k].t] = groups[m[k].t] || []).push(k); });
      el.innerHTML = `${groups.Question ? '<p><a class="btn pri sm" href="#revision-practice/marked">Practise marked questions</a></p>' : ''}${Object.keys(groups).map(g => `<h2>${H.esc(g)}s</h2><ul class="mbl">${groups[g].map(k => `<li><a href="${H.esc(m[k].href)}">${H.esc(m[k].title)}</a><button class="btn sm" data-unmark="${H.esc(k)}">Remove</button></li>`).join('')}</ul>`).join('')}`;
    };
    el.onclick = e => { const b = e.target.closest('[data-unmark]'); if (b) { delete H.rev.d.marks[b.dataset.unmark]; H.rev.save(); draw(); } };
    draw();
  },

  /* ---------- Unit revision page (#uN-revision) ---------- */
  unitPage(el, u) {
    const cc = H.cardCounts(c => c.n === u.n), bank = Object.keys(H.rev.d.bank).filter(id => (H.qById(id) || {})._n === u.n).length, codes = CURRICULUM.find(c => c.n === u.n).items.map(i => i.code);
    el.innerHTML = `<div class="tiles"><a class="tile" href="#u${u.n}-flashcards"><strong>Flashcards</strong><span>${cc.due} due · ${cc.fresh} new</span></a><a class="tile" href="#revision-practice/u${u.n}"><strong>Practise this unit</strong><span>${u.practice.length} questions</span></a><a class="tile" href="#u${u.n}-mistakebank"><strong>Mistake bank</strong><span>${bank} in this unit</span></a></div>
      <h2>Lesson summaries</h2><ul class="ulinks">${u.lessons.map(l => `<li><a href="#${l.id}-summary">${H.esc(l.num)} ${H.esc(l.title)}</a></li>`).join('')}</ul>
      <h2>Readiness</h2><div id="urd"></div><h2>Revise this next</h2>${H.revUI.nextList(3, codes)}<h2>Revision card</h2>${App.revCard(u)}`;
    this.readiness(H.$('#urd', el), { unit: u.n });
  },

  /* ---------- One-page lesson summary ---------- */
  summary(main, u, lid) {
    const l = u.lessons.find(x => x.id === lid); if (!l) { App.modulePage(main, u); return; }
    App.view = 's' + lid;
    const lw = H.words(H.lessonText(l)), ctx = { imgs: [] };
    const formulas = u.revision.groups.flatMap(g => g.points).filter(p => / = /.test(H.plain(p)) && H.overlap(H.words(p), lw) >= 2).slice(0, 4);
    const mist = u.mistakes.map(m => ({ m, s: H.overlap(H.words(m.title + ' ' + m.text), lw) })).filter(x => x.s >= 3).sort((a, b) => b.s - a.s).slice(0, 2).map(x => x.m);
    const work = u.worked.map(w => ({ w, s: H.overlap(H.words(w.title + ' ' + w.q), lw) })).filter(x => x.s >= 3).sort((a, b) => b.s - a.s).slice(0, 1).map(x => x.w);
    const fig = l.blocks.find(b => b.fig || b.figs), terms = u.glossary.filter(g => H.norm(H.lessonText(l)).includes(H.norm(g.term))).slice(0, 6);
    main.innerHTML = `<article class="item summ"><nav class="crumb" aria-label="Breadcrumb"><a href="#home">Grade 8 Science</a><span aria-hidden="true">›</span><a href="#u${u.n}">Unit ${u.n}</a><span aria-hidden="true">›</span><a href="#${l.id}">${H.esc(l.num)} ${H.esc(l.title)}</a><span aria-hidden="true">›</span><span aria-current="page">Summary</span></nav>
      <header class="ihead"><p class="ikind">One-page summary</p><h1>${H.esc(l.num)} ${H.esc(l.title)}</h1><div class="meta">${l.curriculum.map(c => `<span class="chip code">${c}</span>`).join('')} ${H.markBtn('L:' + l.id, 'Lesson', `${l.num} ${l.title}`, '#' + l.id + '-summary')}</div></header>
      <div class="sgrid"><div><h2>Key points</h2><ul class="l">${(H.KEYS[l.id] || []).map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>
        ${formulas.length ? `<h2>Formulas and rules</h2><ul class="l">${formulas.map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>` : ''}
        ${terms.length ? `<h2>Key terms</h2><dl class="gl">${terms.map(t => `<dt>${H.esc(t.term)}</dt><dd>${H.fmt(t.def)}</dd>`).join('')}</dl>` : ''}
        ${mist.length ? `<h2>Top mistakes</h2>${mist.map(m => H.block({ box: { type: 'mistake', title: m.title, text: m.text } }, ctx)).join('')}` : ''}</div>
        <div>${fig ? `<h2>Main diagram</h2>${H.block(fig, ctx)}` : ''}${work.length ? `<h2>Worked example</h2>${work.map(w => `<div class="panel" data-worked="0"><h3>${H.esc(w.title)}</h3><p>${H.fmt(w.q)}</p><ol class="l wsteps">${w.steps.map((s, i) => `<li${i ? ' hidden' : ''}>${H.fmt(s)}</li>`).join('')}</ol><div class="ctl"><button class="btn sm pri" data-step>Next step</button><button class="btn sm" data-wreset>Reset</button></div></div>`).join('')}` : ''}</div></div>
      <div class="ctl no-print"><a class="btn pri" href="#revision-practice/${l.id}">Practise this lesson</a><a class="btn" href="#revision-cards/${l.curriculum[0]}">Flashcards for ${l.curriculum[0]}</a><a class="btn" href="#${l.id}">Open the full lesson</a></div></article>`;
    ImageService.mountAll(main, u.n);
  }
};
