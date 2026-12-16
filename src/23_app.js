/* =====================================================================
   App: sidebar, router and page renderers (home, unit, search, revision,
   settings, image credits, present mode, teacher mode).
   ===================================================================== */
const App = {
  handles: [], view: '', teacher: false,
  unit(n) { return UNITS.find(u => u && u.n === n); },
  cleanup() { this.handles.forEach(h => { try { h.destroy && h.destroy(); } catch (e) {} }); this.handles = []; if (Scene3D.current) Scene3D.current.destroy(); H.popClose(); },

  /* ----- Course structure (Coursera-style): course home → module → items.
     Each module (unit) has lesson groups, one per curriculum item, then a
     "Review and practice" group. Every item opens on its own page. ----- */
  ICON: {
    lesson: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5C5.5 4.3 8.6 4.3 12 6c3.4-1.7 6.5-1.7 9-.5V19c-2.5-1.2-5.6-1.2-9 .5-3.4-1.7-6.5-1.7-9-.5z"/><path d="M12 6v13.5"/></svg>',
    read: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    worked: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14 9.5h3M14 15.5h3"/></svg>',
    sum: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/></svg>',
    cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="14" height="12" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v10"/></svg>',
    bank: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v12H4z"/><path d="M4 7l2-3h12l2 3M9 12l2 2 4-4"/></svg>'
  },
  KIND: { lesson: 'Lesson', read: 'Reading', worked: 'Practice', quiz: 'Quiz', sum: 'Revision', cards: 'Flashcards', bank: 'Review' },
  readMin(blocks, extra) {
    const words = H.plain(blocks.map(b => b.p || b.h3 || (b.list || b.olist || []).join(' ') || (b.table ? b.table.rows.flat().join(' ') : '') || (b.box ? (b.box.text || '') + ' ' + (b.box.list || []).join(' ') : '') || (b.note ? b.note.text || '' : '')).join(' ')).split(/\s+/).length;
    return Math.max(2, Math.round(words / 130 + (extra || 0)));
  },
  groups(u) {
    if (u._groups) return u._groups;
    const cu = CURRICULUM.find(c => c.n === u.n), gs = [];
    u.lessons.forEach(l => {
      const code = l.group || l.curriculum[0];
      let g = gs[gs.length - 1];
      if (!g || g.code !== code) { const it = cu.items.find(i => i.code === code); g = { code, title: code === 'intro' ? 'Introduction' : it ? it.text.split(':')[0] : code, items: [] }; gs.push(g); }
      const act = l.blocks.filter(b => b.ix).length;
      g.items.push({ id: l.id, kind: 'lesson', title: `${l.num} ${l.title}`, l, act, min: this.readMin(l.blocks, act * 4) });
    });
    const n = u.n, gl = u.glossary.length, pr = (u.practice || []).length;
    gs.push({ code: 'review', title: 'Review and practice', items: [
      { id: `u${n}-terms`, kind: 'read', title: 'Key terms', note: `${gl} terms`, min: Math.max(3, Math.round(gl / 6)) },
      { id: `u${n}-mistakes`, kind: 'read', title: 'Common mistakes', note: `${u.mistakes.length} to avoid`, min: Math.max(2, u.mistakes.length) },
      { id: `u${n}-worked`, kind: 'worked', title: 'Worked examples', note: `${u.worked.length} examples`, min: u.worked.length * 4 },
      { id: `u${n}-flashcards`, kind: 'cards', title: 'Flashcards', note: 'Spaced repetition', min: 10 },
      { id: `u${n}-practice`, kind: 'quiz', title: 'Practice quiz', note: `${pr} questions`, min: Math.round(pr * 1.2) },
      { id: `u${n}-mistakebank`, kind: 'bank', title: 'Mistake bank', note: 'Your wrong answers', min: 5 },
      { id: `u${n}-revision`, kind: 'sum', title: 'Revision card and readiness', note: 'Summaries, readiness, printable card', min: 10 },
      { id: `u${n}-sources`, kind: 'read', title: 'Sources', note: 'Where the facts come from', min: 2 }] });
    return (u._groups = gs);
  },
  items(u) { return this.groups(u).flatMap(g => g.items); },
  quizScore(u) { const ps = u.practice || []; const ok = ps.filter(p => H.prog.practice[p.id] === 'ok').length, ans = ps.filter(p => H.prog.practice[p.id]).length; return { ok, ans, total: ps.length, pass: ps.length > 0 && ok / ps.length >= 0.8 }; },
  isDone(it) {
    if (it.kind === 'lesson') return !!H.prog.lessons[it.id];
    if (it.kind === 'quiz') return this.quizScore(this.unit(+it.id.match(/^u(\d+)/)[1])).pass;
    return !!(H.prog.items || {})[it.id];
  },
  setDone(it, on) {
    if (it.kind === 'quiz') return;
    const bag = it.kind === 'lesson' ? H.prog.lessons : (H.prog.items = H.prog.items || {});
    if (on) bag[it.id] = 1; else delete bag[it.id];
    H.saveProg();
  },
  findItem(id) { for (const u of UNITS.filter(Boolean)) { const its = this.items(u), k = its.findIndex(i => i.id === id); if (k > -1) return { u, its, k, it: its[k] }; } return null; },
  stIcon(it) { const d = this.isDone(it); return `<span class="st${d ? ' on' : ''}" aria-hidden="true">${d ? '<svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9"/></svg>' : ''}</span>${d ? '<span class="vh"> (completed)</span>' : ''}`; },
  dur(m) { m = Math.max(5, Math.round(m / 5) * 5); const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`; },
  bar(f, label) { const p = Math.round(f * 100); return `<div class="pbar2" role="progressbar" aria-label="${H.esc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div>`; },
  thumb(n) { return H.THUMB[n]; },

  /* ----- Sidebar and drawer: course material, with the open module's items ----- */
  sideHTML() {
    const id = decodeURIComponent(location.hash.slice(1)) || 'home';
    const mods = CURRICULUM.map(cu => {
      const u = this.unit(cu.n);
      if (!u) return `<div class="side-u"><span class="mut">Unit ${cu.n}: ${H.esc(cu.title)}</span></div>`;
      const its = this.items(u), d = its.filter(i => this.isDone(i)).length;
      return `<details class="side-u" data-su="${u.n}"${this.openUnits.has(u.n) ? ' open' : ''}><summary><span class="sm-t"><small>Unit ${u.n}</small>${H.esc(u.title)}</span><span class="sm-c" aria-label="${d} of ${its.length} completed">${d}/${its.length}</span></summary>
        <a class="side-ov" href="#u${u.n}" data-lid="u${u.n}">Unit overview</a>
        ${this.groups(u).map(g => `<div class="side-g">${H.esc(g.title)}</div><ol>${g.items.map(it => `<li><a href="#${it.id}" data-lid="${it.id}">${this.stIcon(it)}<span>${H.esc(it.title)}</span></a></li>`).join('')}</ol>`).join('')}</details>`;
    }).join('');
    return `<a class="side-home" href="#home" data-lid="home">Home</a><div class="side-h">Units</div>${mods}<div class="side-h">Tools</div><div class="side-tools"><a href="#revision" data-lid="revision">Revision</a><a href="#revision-cards" data-lid="revision-cards">Flashcards</a><a href="#revision-mock" data-lid="revision-mock">Mock test</a><a href="#search" data-lid="search">Search</a><a href="#credits" data-lid="credits">Image credits</a>${this.teacher ? '<a href="#teacher" data-lid="teacher">Teacher mode</a>' : ''}</div>`;
  },
  openUnits: new Set(),
  refreshSide() {
    const cur = (location.hash.match(/^#u(\d+)/) || [])[1]; if (cur) this.openUnits.add(+cur);
    document.body.classList.toggle('tmode', !!this.teacher);
    const h = this.sideHTML(); H.$('#side').innerHTML = h; H.$('#drawerBody').innerHTML = h; this.markCurrent();
  },
  markCurrent() {
    const id = decodeURIComponent(location.hash.slice(1)) || 'home';
    H.$$('[data-lid]').forEach(a => a.setAttribute('aria-current', a.dataset.lid === id ? 'page' : 'false'));
    const a = H.$(`#side [data-lid="${id}"]`);
    if (a && window.innerWidth >= 1000) { const r = a.getBoundingClientRect(), sb = H.$('#side').getBoundingClientRect(); if (r.top < sb.top + 40 || r.bottom > sb.bottom - 40) a.scrollIntoView({ block: 'center' }); }
  },
  drawer(open) {
    const d = H.$('#drawer'); d.classList.toggle('open', open); d.setAttribute('aria-hidden', String(!open));
    H.$('#bContents').setAttribute('aria-expanded', String(open));
    if (open) { const a = H.$('#drawerBody [aria-current=page]'); if (a) a.scrollIntoView({ block: 'center' }); H.$('[data-close]', d.querySelector('.panel')).focus({ preventScroll: true }); }
  },

  /* ----- Router: plain #name hashes only ----- */
  route() {
    const raw = decodeURIComponent(location.hash.slice(1)) || 'home';
    /* An in-page anchor (for example in teacher mode) scrolls instead of changing page */
    if (!/^(home|search|revision|settings|preferences|credits|teacher|u\d+)/.test(raw)) { const el = document.getElementById(raw); if (el && H.$('#main').contains(el)) { el.scrollIntoView(); return; } }
    this.cleanup(); this.drawer(false);
    const main = H.$('#main'); main.onclick = null;
    H.$$('.bot [data-go]').forEach(b => b.setAttribute('aria-current', String(raw === b.dataset.go)));
    let m;
    if (raw === 'home') this.home(main);
    else if ((m = raw.match(/^u(\d+)(?:-(.+))?$/))) {
      const u = this.unit(+m[1]);
      if (!u) this.home(main);
      else {
        if (!this.openUnits.has(u.n)) { this.openUnits.add(u.n); this.refreshSide(); }
        if (!m[2]) this.modulePage(main, u);
        else if (m[2] === 'notes') this.notesPage(main, u);
        else if (/-summary$/.test(m[2])) H.revUI.summary(main, u, `u${u.n}-` + m[2].replace(/-summary$/, ''));
        else this.itemPage(main, u, raw);
      }
    }
    else if (raw === 'search') this.search(main);
    else if (raw === 'revision' || raw.startsWith('revision-')) this.revision(main, raw);
    else if (raw === 'settings' || raw === 'preferences') this.settings(main);
    else if (raw === 'credits') this.credits(main);
    else if (raw === 'teacher') { this.teacher = true; this.refreshSide(); this.teacherPage(main); }
    else this.home(main);
    window.scrollTo(0, 0); this.markCurrent();
    if (raw !== 'home') main.focus({ preventScroll: true });
  },

  /* ----- Course home ----- */
  home(main) {
    this.view = 'home';
    const units = UNITS.filter(Boolean), all = units.flatMap(u => this.items(u)), done = all.filter(i => this.isDone(i)).length;
    const last = H.prog.last && this.findItem(H.prog.last), next = last ? last.it : (units[0] ? this.items(units[0])[0] : null);
    main.innerHTML = `<div class="home">
      <section class="chero" aria-labelledby="ch1"><div class="chero-t">
        <h1 id="ch1">Grade 8 Science and Technology</h1>
        <p class="lead">Eleven units on how scientists work, digital technology, living things, forces, energy, electricity, matter, everyday materials and the universe, based on the CDC Nepal curriculum. Use it alongside your lessons and practicals: to read ahead, revise and check what you know.</p>
        <div class="cprog">${this.bar(all.length ? done / all.length : 0, 'Your progress')}<span>${done} of ${all.length} items completed</span></div>
        ${next ? `<a class="btn pri lg" href="#${next.id}">${last ? 'Resume' : 'Start with Unit 1'}<span class="vh">: ${H.esc(next.title)}</span></a>${last ? `<span class="resume-t">${H.esc(next.title)}</span>` : ''}` : ''}
      </div><div class="chero-art" aria-hidden="true">${H.MOSAIC.map(k => `<span>${H.figImg(k, 200).replace(' data-lb tabindex="0"', '').replace(/alt="[^"]*"/, 'alt=""')}</span>`).join('')}</div></section>
      <div class="cgrid"><section aria-labelledby="mh"><h2 id="mh">Units</h2><ol class="mlist">${CURRICULUM.map(cu => this.modCard(cu)).join('')}</ol></section>
      <aside class="cside" aria-label="Study tools and help">
        <div class="cbox"><h3>Study tools</h3><ul class="tl"><li><a href="#revision">Revision</a><span>Flashcards, practice, mistake bank, readiness, mock test and planner</span></li><li><a href="#search">Search</a><span>Find a lesson, a key term or a curriculum code</span></li></ul></div>
        <div class="cbox"><h3>Need help?</h3><ul class="tl hl">${H.HELPLINES.map(h => `<li><a href="${h.href || 'tel:' + h.n}">${h.n}</a><span>${H.esc(h.t)}</span></li>`).join('')}</ul></div>
        <div class="cbox"><h3>About</h3><p>A study and revision companion based on the CDC Nepal Basic Education Curriculum 2077 for Grade 8 Science and Technology. It does not replace your lessons, practicals or teachers. Facts and data were last checked in ${H.REVIEWED}.</p><a href="#preferences">Settings and privacy</a></div>
      </aside></div></div>`;
  },
  modCard(cu) {
    const u = this.unit(cu.n);
    if (!u) return `<li class="mcard off"><div class="mbody"><span class="eyebrow">Unit ${cu.n}</span><h3>${H.esc(cu.title)}</h3><p class="mut">Not added yet</p></div></li>`;
    const its = this.items(u), d = its.filter(i => this.isDone(i)).length, nx = its.find(i => !this.isDone(i)) || its[0];
    const min = its.reduce((s, i) => s + i.min, 0);
    return `<li class="mcard"><a href="#u${u.n}" class="mthumb" tabindex="-1" aria-hidden="true">${H.figImg(this.thumb(u.n), 140).replace(' data-lb tabindex="0"', '').replace(/alt="[^"]*"/, 'alt=""')}</a>
      <div class="mbody"><span class="eyebrow">Unit ${u.n}</span><h3><a href="#u${u.n}">${H.esc(u.title)}</a></h3>
      <p class="mut">${this.dur(min)} of study</p>
      <div class="cprog sm">${this.bar(d / its.length, `Unit ${u.n} progress`)}<span>${d} of ${its.length} items</span></div></div>
      <a class="btn${d && d < its.length ? ' pri' : ''} mgo" href="#${d ? (d === its.length ? 'u' + u.n : nx.id) : its[0].id}">${d ? (d === its.length ? 'Review' : 'Resume') : 'Start'}<span class="vh"> unit ${u.n}</span></a></li>`;
  },

  /* ----- Module page ----- */
  modulePage(main, u) {
    this.view = 'm' + u.n;
    const cu = CURRICULUM.find(c => c.n === u.n), its = this.items(u), d = its.filter(i => this.isDone(i)).length;
    const nx = its.find(i => !this.isDone(i)) || its[0];
    const row = it => { const done = this.isDone(it), sc = it.kind === 'quiz' ? this.quizScore(u) : null;
      return `<li><a class="irow${done ? ' done' : ''}" href="#${it.id}"><span class="iic k-${it.kind}">${this.ICON[it.kind]}</span><span class="itx"><span class="it">${H.esc(it.title)}</span><span class="im">${this.KIND[it.kind]} · ${it.min} min${it.act ? ` · ${it.act} activit${it.act > 1 ? 'ies' : 'y'}` : ''}${it.note ? ' · ' + H.esc(it.note) : ''}${sc && sc.ans ? ` · score ${sc.ok}/${sc.total}` : ''}</span></span>${this.stIcon(it)}</a></li>`; };
    main.innerHTML = `<div class="module">
      <nav class="crumb" aria-label="Breadcrumb"><a href="#home">Grade 8 Science</a><span aria-hidden="true">›</span><span aria-current="page">Unit ${u.n}</span></nav>
      <header class="mhead"><div class="mhead-t"><p class="eyebrow">Unit ${u.n}</p><h1>${H.esc(u.title)}</h1>
        <p class="lead">In this unit you will learn to ${cu.items.map(i => H.esc(i.can)).join('; ')}.</p>
        <div class="cprog">${this.bar(d / its.length, 'Unit progress')}<span>${d} of ${its.length} items completed · ${this.dur(its.reduce((s, i) => s + i.min, 0))} of study</span></div>
        <div class="ctl no-print"><a class="btn pri" href="#${nx.id}">${d ? 'Resume' : 'Start this unit'}</a><button class="btn" data-present="${u.n}">Present mode</button><a class="btn" href="#u${u.n}-notes">Printable notes</a></div></div>
        <div class="mhead-art" aria-hidden="true">${H.figImg(this.thumb(u.n), 220).replace(' data-lb tabindex="0"', '').replace(/alt="[^"]*"/, 'alt=""')}</div></header>
      <details class="objd"><summary>Learning objectives (${cu.items.length})</summary><ul class="objs">${cu.items.map(it => `<li><label><input type="checkbox" data-obj="${it.code}"${H.prog.objs[it.code] ? ' checked' : ''}> <span><span class="chip code">${it.code}</span> I can ${H.esc(it.can)}</span></label></li>`).join('')}</ul></details>
      ${this.groups(u).map((g, gi) => `<section class="mgroup" aria-labelledby="g${gi}"><div class="mg-h"><h2 id="g${gi}">${H.esc(g.title)}</h2><span class="mut">${g.items.length} item${g.items.length > 1 ? 's' : ''} · ${g.items.reduce((s, i) => s + i.min, 0)} min</span></div><ol class="ilist">${g.items.map(row).join('')}</ol></section>`).join('')}
    </div>`;
  },

  /* ----- Item page: one lesson or review item, with previous/next ----- */
  itemPage(main, u, id) {
    const f = this.findItem(id);
    if (!f || f.u !== u) { this.modulePage(main, u); return; }
    const { its, k, it } = f, prev = its[k - 1], next = its[k + 1], nu = this.unit(u.n + 1);
    this.view = 'i' + id;
    const ctx = { imgs: [] }, l = it.l, n = u.n;
    let body = '';
    if (it.kind === 'lesson') body = `${(H.KEYS && H.KEYS[l.id]) ? `<div class="quick"><h2 class="qk">Quick look</h2><ul>${H.KEYS[l.id].map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul></div>` : ''}${H.lessonBody(l, ctx)}`;
    else if (id === `u${n}-terms`) body = `<dl class="gl">${u.glossary.map(t => `<dt>${H.esc(t.term)}${t.ne ? ` <span class="ne">${H.esc(t.ne)}</span>` : ''}</dt><dd>${H.fmt(t.def)}</dd>`).join('')}</dl>`;
    else if (id === `u${n}-mistakes`) body = u.mistakes.map(m => H.block({ box: { type: 'mistake', title: m.title, text: m.text } }, ctx)).join('');
    else if (id === `u${n}-worked`) body = u.worked.map((w, j) => `<div class="panel" data-worked="${j}"><h2 class="h3">${H.esc(w.title)}</h2><p>${H.fmt(w.q)}</p><ol class="l wsteps">${w.steps.map((s, i) => `<li${i ? ' hidden' : ''}>${H.fmt(s)}</li>`).join('')}</ol><div class="ctl"><button class="btn sm pri" data-step>Next step</button><button class="btn sm" data-wreset>Reset</button></div></div>`).join('');
    else if (id === `u${n}-practice`) { const sc = this.quizScore(u); body = `<p class="qintro">Answer each question and check it. You complete this quiz when at least 80% of the answers are correct. ${sc.ans ? `<strong>So far: ${sc.ok} of ${sc.total} correct.</strong>` : ''}</p><div id="quiz"></div>`; }
    else if (id === `u${n}-revision`) body = '<div id="urev"></div>';
    else if (id === `u${n}-flashcards`) body = '<p>Cards come from this unit’s key terms, key points, formulas and common mistakes. Rate each card: the better you remember it, the longer it waits before it comes back.</p><div id="ucards"></div>';
    else if (id === `u${n}-mistakebank`) body = '<div id="ubank"></div>';
    else if (id === `u${n}-sources`) body = H.sourcesHTML(n);
    body = body.replace(/<h3(\s|>)/g, '<h2$1').replace(/<\/h3>/g, '</h2>').replace(/<h4(\s|>)/g, '<h3$1').replace(/<\/h4>/g, '</h3>');
    const done = this.isDone(it);
    const nextHref = next ? '#' + next.id : nu ? '#u' + nu.n : '#home', nextT = next ? next.title : nu ? `Unit ${nu.n}: ${nu.title}` : 'Home';
    main.innerHTML = `<article class="item k-${it.kind}">
      <nav class="crumb" aria-label="Breadcrumb"><a href="#home">Grade 8 Science</a><span aria-hidden="true">›</span><a href="#u${n}">Unit ${n}</a><span aria-hidden="true">›</span><span aria-current="page">${H.esc(it.title)}</span></nav>
      <header class="ihead"><p class="ikind"><span class="iic k-${it.kind}">${this.ICON[it.kind]}</span>${this.KIND[it.kind]} · ${it.min} min${it.act ? ` · ${it.act} activit${it.act > 1 ? 'ies' : 'y'}` : ''}</p>
        <h1>${H.esc(it.title)}${l && l.ne ? ` <span class="ne">${H.esc(l.ne)}</span>` : ''}</h1>
        ${l ? `<div class="meta">${l.curriculum.map(c => `<span class="chip code">${c}</span>`).join('')}${l.label === 'beyond' ? '<span class="chip ca">Beyond the curriculum</span>' : ''}</div><div class="ltools no-print"><a class="btn sm" href="#${l.id}-summary">One-page summary</a><a class="btn sm" href="#revision-practice/${l.id}">Practise this lesson</a>${H.markBtn('L:' + l.id, 'Lesson', `${l.num} ${l.title}`, '#' + l.id)}</div>` : ''}</header>
      <div class="ibody">${body}</div>
      <footer class="inav no-print">
        <div class="inav-done">${it.kind === 'quiz' ? `<span class="qstate${done ? ' on' : ''}">${done ? 'Completed: 80% or more correct' : 'Not completed yet: aim for 80% correct'}</span>` : `<button class="btn" data-complete="${it.id}" aria-pressed="${done}">${done ? '<span aria-hidden="true">✓</span> Completed' : 'Mark as completed'}</button>`}</div>
        <div class="inav-go">${prev ? `<a class="btn" href="#${prev.id}" aria-label="Previous item: ${H.esc(prev.title)}">Previous</a>` : `<a class="btn" href="#u${n}">Unit overview</a>`}<a class="btn pri" data-next="${it.id}" href="${nextHref}">${next ? 'Go to next item' : nu ? 'Next unit' : 'Back to home'}</a></div>
        <p class="upnext"><span class="mut">Up next:</span> ${H.esc(nextT)}</p>
      </footer></article>`;
    this.handles = H.mountIx(main);
    ImageService.mountAll(main, n);
    if (it.kind === 'quiz') H.quiz(H.$('#quiz', main), u.practice, n);
    if (id === `u${n}-revision`) H.revUI.unitPage(H.$('#urev', main), u);
    if (id === `u${n}-flashcards`) H.revUI.cards(H.$('#ucards', main), { unit: n });
    if (id === `u${n}-mistakebank`) H.revUI.bank(H.$('#ubank', main), { unit: n });
    if (it.kind === 'lesson') { H.prog.last = id; H.saveProg(); }
  },

  /* ----- Printable notes: the whole module on one page ----- */
  notesPage(main, u) {
    this.view = 'n' + u.n;
    const ctx = { imgs: [] };
    main.innerHTML = `<div class="notes"><nav class="crumb no-print" aria-label="Breadcrumb"><a href="#home">Grade 8 Science</a><span aria-hidden="true">›</span><a href="#u${u.n}">Unit ${u.n}</a><span aria-hidden="true">›</span><span aria-current="page">Printable notes</span></nav>
      <h1>Unit ${u.n}: ${H.esc(u.title)}</h1><p class="mut no-print">All lessons and key terms of this unit on one page, for printing or reading offline.</p><div class="ctl no-print"><button class="btn pri" data-print>Print notes</button><a class="btn" href="#u${u.n}">Back to unit</a></div>
      ${u.lessons.map(l => `<section class="lesson"><h2>${H.esc(l.num)} ${H.esc(l.title)}</h2>${H.lessonBody(l, ctx)}</section>`).join('')}
      <section class="lesson"><h2>Key terms</h2><dl class="gl">${u.glossary.map(t => `<dt>${H.esc(t.term)}</dt><dd>${H.fmt(t.def)}</dd>`).join('')}</dl></section></div>`;
    this.handles = H.mountIx(main); ImageService.mountAll(main, u.n);
    H.$$('img[loading=lazy]', main).forEach(i => { i.loading = 'eager'; });
  },
  /* One-page printable revision card: only the card, compact type, two columns */
  revPrint(u) {
    return `<div class="revprint"><header><strong>Science4U · Unit ${u.n}: ${H.esc(u.title)}</strong><span>Revision card · ${u.revision.codes.join(', ')}</span></header><div class="rp-cols">${u.revision.groups.map(g => `<section><h4>${H.esc(g.h)}</h4><ul>${g.points.map(p => `<li>${H.fmt(p)}</li>`).join('')}</ul></section>`).join('')}</div></div>`;
  },
  revCard(u) {
    return `<div class="rev"><h3>Unit ${u.n}: ${H.esc(u.title)}</h3><p>${u.revision.codes.map(c => `<span class="chip code">${c}</span>`).join(' ')}</p><div class="cols">${u.revision.groups.map(g => `<div><h4>${H.esc(g.h)}</h4><ul class="l">${g.points.map(p => `<li>${H.fmt(p)}</li>`).join('')}</ul></div>`).join('')}</div><button class="btn sm no-print" data-print-rev="${u.n}">Print revision card (1 page)</button></div>`;
  },

  /* ----- Search ----- */
  index() {
    const out = [];
    UNITS.forEach(u => { if (!u) return;
      u.lessons.forEach(l => { const text = l.blocks.map(b => b.p || b.h3 || (b.list || b.olist || []).join(' ') || (b.table ? b.table.rows.flat().join(' ') : '') || (b.box ? (b.box.text || '') + ' ' + (b.box.list || []).join(' ') : '')).join(' '); out.push({ kind: 'Lesson', t: `${l.num} ${l.title}`, s: H.plain(text), href: '#' + l.id, codes: l.curriculum.join(' ') }); });
      u.glossary.forEach(g => out.push({ kind: 'Key term', t: g.term, s: H.plain(g.def), href: `#u${u.n}-terms`, codes: '' }));
    });
    UNITS.forEach(u => { if (!u) return;
      u.lessons.forEach(l => out.push({ kind: 'Summary', t: `${l.num} ${l.title}: one-page summary`, s: H.plain((H.KEYS[l.id] || []).join(' ')), href: `#${l.id}-summary`, codes: l.curriculum.join(' ') }));
      u.practice.forEach(q => out.push({ kind: 'Question', t: H.plain(q.q), s: H.plain(q.exp || q.model || ''), href: `#revision-practice/q:${q.id}`, codes: (q.codes || []).join(' ') }));
      u.lessons.forEach(l => l.blocks.filter(b => b.ix && IX[b.ix]).forEach(b => out.push({ kind: 'Interactive', t: IX[b.ix].title, s: H.plain(IX[b.ix].goal || ''), href: '#' + l.id, codes: (IX[b.ix].code || []).join(' ') })));
    });
    [['Flashcards', 'Spaced repetition cards for key terms, key points, formulas and mistakes', 'cards'], ['Practice', 'Build a quiz by unit, outcome and question type', 'practice'], ['Mistake bank', 'Questions you got wrong', 'mistakes'], ['Readiness', 'Confidence and accuracy for every outcome', 'readiness'], ['Mock test', 'Basic Level Examination format, 50 marks, 2 hours, command words', 'mock'], ['Revision planner', 'Day-by-day plan to your exam', 'plan'], ['Marked for revision', 'Lessons, questions, cards and interactives you marked', 'marked']].forEach(x => out.push({ kind: 'Revision tool', t: x[0], s: x[1], href: '#revision-' + x[2], codes: '' }));
    Object.keys(H.rev.d.marks).forEach(k => { const m = H.rev.d.marks[k]; out.push({ kind: 'Marked', t: m.title, s: m.t, href: m.href, codes: '' }); });
    CURRICULUM.forEach(cu => cu.items.forEach(it => out.push({ kind: 'Curriculum', t: `${it.code} ${it.text}`, s: `Unit ${cu.n}: ${cu.title}`, href: this.unit(cu.n) ? `#u${cu.n}` : '#home', codes: it.code })));
    return out;
  },
  search(main) {
    this.view = 'search';
    main.innerHTML = `<h1>Search</h1><div class="field"><label for="q">Search lessons, summaries, key terms, questions, interactives and curriculum codes</label><input type="search" id="q" placeholder="For example: lever, valency, C7.2" autocomplete="off"></div><ul class="res" id="res"></ul>`;
    const idx = this.index(), q = H.$('#q'), res = H.$('#res');
    const run = () => {
      const v = q.value.trim(); if (v.length < 2) { res.innerHTML = '<li class="mut">Type at least two letters.</li>'; return; }
      const terms = H.norm(v).split(' ').filter(Boolean), codeQ = v.toUpperCase().replace(/\s/g, '');
      const hits = idx.map(r => { const hay = H.norm(r.t + ' ' + r.s); let sc = 0; terms.forEach(t => { if (H.norm(r.t).includes(t)) sc += 3; else if (hay.includes(t)) sc += 1; else sc -= 10; }); if (r.codes && r.codes.toUpperCase().includes(codeQ)) sc += 5; return { r, sc }; }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 30);
      const mk = s => { let t = H.esc(s); terms.forEach(w => { if (w.length > 1) t = t.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return t; };
      res.innerHTML = hits.length ? hits.map(({ r }) => { const i = H.norm(r.s).indexOf(terms[0]); const snip = r.s.slice(Math.max(0, i - 50), i + 110); return `<li><a href="${r.href}"><small>${r.kind}</small><strong>${mk(r.t)}</strong><small>${mk(snip)}</small></a></li>`; }).join('') : '<li class="mut">No results. Try a shorter word.</li>';
    };
    q.addEventListener('input', run); q.focus(); run();
  },

  /* ----- Revision mode ----- */
  revision(main, raw) { this.view = 'revision'; H.revUI.hub(main, raw); },

  /* ----- Settings ----- */
  settings(main) {
    this.view = 'settings';
    const s = H.settings, seg = (k, opts) => `<div class="seg" role="group">${opts.map(o => `<button data-set="${k}" data-v="${o[0]}" aria-pressed="${String(s[k]) === String(o[0])}">${o[1]}</button>`).join('')}</div>`;
    main.innerHTML = `<h1>Settings</h1>
      <div class="panel"><div class="field"><span class="lbl">Theme</span>${seg('theme', [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']])}</div>
      <div class="field"><span class="lbl">Lite mode</span>${seg('lite', [['auto', 'Auto'], ['on', 'On'], ['off', 'Off']])}<small class="mut">Lite mode swaps 3D for flat diagrams and reduces animation. Auto is ${H.autoLite() ? 'on' : 'off'} for this device.</small></div>
      <div class="field"><span class="lbl">Images</span>${seg('images', [['always', 'Always'], ['wifi', 'Wi-Fi only'], ['never', 'Never']])}${H.saveData() ? '<small class="mut">Data Saver is on, so images load only when you tap “Load image”.</small>' : ''}</div>
      <div class="field"><span class="lbl">Text size</span>${seg('size', [[0, 'Normal'], [1, 'Large'], [2, 'Larger']])}</div></div>
      <div class="panel"><h2 style="margin-top:0">Progress</h2><p>Progress, flashcard boxes, the mistake bank, readiness ratings, mock results and your revision plan are saved on this device only.</p><div id="resetBox"><button class="btn" id="resetP">Reset progress</button></div></div>
      <div class="panel" id="about"><h2 style="margin-top:0">About</h2><p>Based on the CDC Nepal Basic Education Curriculum 2077 for Grade 8 Science and Technology. Facts and data were last checked in ${H.REVIEWED}; each unit lists its sources at the end.</p><p>Science4U is a study and revision companion: use it alongside your lessons and practicals, not instead of them.</p><p><strong>Privacy.</strong> Science4U has no accounts and collects no personal information. Your progress and settings are saved only in this browser, and Reset progress clears them.</p></div>`;
    main.onclick = e => {
      const b = e.target.closest('[data-set]');
      if (b) { const k = b.dataset.set; s[k] = k === 'size' ? +b.dataset.v : b.dataset.v; H.applySettings(); this.settings(main); return; }
      if (e.target.id === 'resetP') { H.$('#resetBox').innerHTML = '<p><strong>Delete all saved progress on this device?</strong></p><button class="btn pri" id="resetYes">Delete progress</button> <button class="btn" id="resetNo">Cancel</button>'; H.$('#resetYes').focus(); }
      if (e.target.id === 'resetNo') this.settings(main);
      if (e.target.id === 'resetYes') { H.prog = { lessons: {}, objs: {}, practice: {}, last: '' }; H.saveProg(); H.rev.d = H.rev.fresh(); H.rev.save(); H.store.del('mock'); this.refreshSide(); H.$('#resetBox').innerHTML = '<p>Progress deleted.</p>'; }
    };
  },

  /* ----- Image credits (auto-generated) ----- */
  credits(main) {
    this.view = 'credits';
    const used = k => Object.values(H.FIGS).filter(f => f.src === k);
    main.innerHTML = `<h1>Image credits</h1><p>Illustrations and photos come from open-licensed textbooks and collections, listed below with their licences. Interactive diagrams, simulations and 3D models are drawn for Science4U.</p><h2>Sources</h2><ul class="l">${Object.keys(H.FIGSRC).map(k => { const n = used(k).length; const s = H.FIGSRC[k]; return n ? `<li><a href="${s[2]}" target="_blank" rel="noopener">${H.esc(s[0])}</a>, ${H.esc(s[1])}: ${n} picture${n > 1 ? 's' : ''}.</li>` : ''; }).join('')}</ul><h2>Every picture</h2><div class="tbl"><table><thead><tr><th>Picture</th><th>Source and licence</th></tr></thead><tbody>${Object.values(H.FIGS).map(f => `<tr><td>${H.esc(f.label)}</td><td>${H.esc(H.FIGSRC[f.src][0])}, ${H.esc(H.FIGSRC[f.src][1])}${f.credit ? `. ${H.esc(f.credit)}` : ''}</td></tr>`).join('')}</tbody></table></div><h2>Maps</h2><p>Country outline of Nepal and the land map on the 3D globes: Natural Earth (public domain), via the world-atlas package.</p>`;
  },

  /* ----- Present mode (smart board): each lesson becomes a short run of slides that fit the screen.
     Slide 1: lesson title and key points. Then one slide per picture or interactive (with its short
     text beside it) and short text slides. Every slide is scaled to fit, so nothing scrolls. ----- */
  present(n) {
    const u = this.unit(n); if (!u) return;
    const deck = [];
    u.lessons.forEach((l, li) => H.pslides(l).forEach((s, si) => deck.push(Object.assign(s, { l, li, si }))));
    const here = (location.hash.match(/#(u\d+-l\d+)/) || [])[1];
    let i = Math.max(0, deck.findIndex(s => s.l.id === here && s.si === 0));
    let box = H.$('#present');
    if (!box) { box = H.el('div', { id: 'present', class: 'present', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Present mode' }); document.body.appendChild(box); }
    let ro = null, mo = null;
    const fitAll = () => H.$$('.pcol', box).forEach(H.pfit);
    const show = () => {
      this.cleanup(); if (ro) ro.disconnect(); if (mo) mo.disconnect();
      const s = deck[i], l = s.l, ctx = { imgs: [] };
      const lessonN = deck.filter(d => d.li === s.li).length;
      box.innerHTML = `<div class="pprog" aria-hidden="true"><i style="width:${((i + 1) / deck.length * 100).toFixed(1)}%"></i></div>
        <div class="ps ps-${s.kind}">${H.pslideHTML(s, ctx)}</div>
        <div class="pbar"><label class="vh" for="pLes">Go to lesson</label><select id="pLes" class="psel">${u.lessons.map((x, k) => `<option value="${k}"${k === s.li ? ' selected' : ''}>${H.esc(x.num)} ${H.esc(H.plain(x.title))}</option>`).join('')}</select>
        <span class="pg" aria-live="polite">Slide ${s.si + 1} of ${lessonN}</span>
        <button class="btn" data-p="-1" aria-label="Previous slide"${i === 0 ? ' disabled' : ''}>Previous</button><button class="btn pri" data-p="1" aria-label="Next slide"${i === deck.length - 1 ? ' disabled' : ''}>Next</button>
        <button class="btn" data-p="f" aria-label="Full screen">Full screen</button><button class="btn" data-p="x">Exit</button></div>`;
      this.handles = H.mountIx(box); ImageService.mountAll(box, u.n);
      ro = new ResizeObserver(es => es.forEach(e => { const c = e.target.parentElement; if (c && !c._fitting) requestAnimationFrame(() => H.pfit(c)); }));
      H.$$('.pcol', box).forEach(c => { H.pfit(c); ro.observe(c.firstElementChild); });
      mo = new MutationObserver(ms => { const cs = new Set(ms.map(m => m.target.closest && m.target.closest('.pcol')).filter(Boolean)); cs.forEach(c => { if (!c._mq) { c._mq = 1; requestAnimationFrame(() => { c._mq = 0; H.pfit(c); }); } }); });
      H.$$('.pin', box).forEach(p => mo.observe(p, { childList: true, subtree: true }));
      H.$$('img', box).forEach(im => { if (!im.complete) im.addEventListener('load', () => H.pfit(im.closest('.pcol')), { once: true }); });
      H.$('#pLes', box).onchange = e => { i = deck.findIndex(d => d.li === +e.target.value); show(); };
    };
    const go = d => { const j = Math.max(0, Math.min(deck.length - 1, i + d)); if (j !== i) { i = j; show(); const b = H.$(`[data-p="${d > 0 ? 1 : -1}"]`, box); if (b && !b.disabled) b.focus(); } };
    const full = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen(); } catch (e) {} };
    const close = () => { this.cleanup(); if (ro) ro.disconnect(); if (mo) mo.disconnect(); if (document.fullscreenElement) try { document.exitFullscreen(); } catch (e) {} box.classList.remove('open'); box.innerHTML = ''; document.body.classList.remove('presenting'); document.removeEventListener('keydown', key); window.removeEventListener('resize', fitAll); document.removeEventListener('fullscreenchange', fitAll); this.route(); };
    const key = e => { if (e.target.closest('input,textarea,select,[contenteditable]')) return; if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.target.closest('button,a,[role=button],[tabindex]'))) { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); } else if (e.key === 'Escape' && !document.fullscreenElement) close(); else if (e.key === 'f' || e.key === 'F') full(); };
    box.onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; const p = b.dataset.p; if (p === 'x') close(); else if (p === 'f') full(); else go(+p); };
    let sx = null; box.onpointerdown = e => { sx = e.target.closest('.ix,.pbar,select,img') ? null : e.clientX; }; box.onpointerup = e => { if (sx != null && Math.abs(e.clientX - sx) > 80) go(e.clientX < sx ? 1 : -1); sx = null; };
    document.addEventListener('keydown', key); window.addEventListener('resize', fitAll); document.addEventListener('fullscreenchange', fitAll);
    document.body.classList.add('presenting'); box.classList.add('open'); show(); H.$('[data-p="1"]', box).focus();
  },

  /* ----- Teacher mode (?teacher=1 or #teacher) ----- */
  coverage() {
    const rows = [];
    const lessonsAll = UNITS.filter(Boolean).flatMap(u => u.lessons.map(l => Object.assign({ unit: u.n }, l)));
    const ixOf = l => l.blocks.filter(b => b.ix).map(b => b.ix);
    const tasksAll = UNITS.filter(Boolean).flatMap(u => u.tasks.concat(u.lessons.flatMap(l => l.blocks.filter(b => b.task).map(b => b.task))));
    const pracAll = UNITS.filter(Boolean).flatMap(u => u.practice);
    CURRICULUM.forEach(cu => {
      const has = !!this.unit(cu.n);
      cu.items.forEach(it => {
        const ls = lessonsAll.filter(l => l.curriculum.includes(it.code));
        const ixs = [...new Set(ls.flatMap(ixOf).filter(n => IX[n] && (IX[n].code || []).includes(it.code)))];
        const pr = pracAll.filter(p => (p.codes || []).includes(it.code));
        const tk = tasksAll.filter(t => (t.codes || []).includes(it.code));
        const st = !has ? 'na' : !ls.length ? 'gap' : ls.some(l => l.gapFill && l.gapFill.includes(it.code)) ? 'gf' : 'ok';
        rows.push({ unit: cu.n, code: it.code, text: it.text, kind: 'Content', ls, ixs, pr, tk, st });
      });
      cu.activities.forEach(a => {
        const ix = Object.keys(IX).filter(k => (IX[k].activity || []).includes(a.id));
        const tk = tasksAll.filter(t => (t.activity || []).includes(a.id));
        rows.push({ unit: cu.n, code: a.id, text: a.text, kind: 'Activity', ls: [], ixs: ix, pr: [], tk, st: !has ? 'na' : (ix.length || tk.length) ? 'ok' : 'off' });
      });
      cu.assessments.forEach(a => {
        const ix = Object.keys(IX).filter(k => (IX[k].assess || []).includes(a.id));
        const pr = pracAll.filter(p => (p.assess || []).includes(a.id));
        const tk = tasksAll.filter(t => (t.assess || []).includes(a.id));
        rows.push({ unit: cu.n, code: a.id, text: a.text, kind: 'Assessment', ls: [], ixs: ix, pr, tk, st: !has ? 'na' : (ix.length || pr.length || tk.length) ? 'ok' : 'off' });
      });
    });
    return rows;
  },
  verifyList() {
    const out = [];
    const walk = (v, where) => { if (typeof v === 'string') { const m = v.match(/\[VERIFY[^\]]*\]/g); if (m) out.push({ where, text: H.plain(v.replace(/\[VERIFY[^\]]*\]/g, '')).replace(/\s+/g, ' ').slice(0, 180) }); } else if (Array.isArray(v)) v.forEach(x => walk(x, where)); else if (v && typeof v === 'object') Object.values(v).forEach(x => walk(x, where)); };
    UNITS.filter(Boolean).forEach(u => { u.lessons.forEach(l => walk(l.blocks, `Unit ${u.n} · ${l.num} ${l.title}`)); walk(u.practice, `Unit ${u.n} · Practice`); walk(u.glossary, `Unit ${u.n} · Key terms`); (u.images || []).filter(i => i.verify).forEach(i => out.push({ where: `Unit ${u.n} · Image`, text: `Commons title ${i.title}` })); });
    Object.keys(IX).forEach(k => walk(IX[k].alt, 'Interactive · ' + IX[k].title));
    return out;
  },
  teacherPage(main) {
    this.view = 'teacher';
    const rows = this.coverage(), lab = { ok: ['Covered', 'st-ok'], gf: ['Gap filled', 'st-gf'], gap: ['Gap', 'st-gap'], na: ['Unit not added yet', 'st-na'], off: ['Done in class (not in the online units)', 'st-na'] };
    const list = a => a.length ? a.join('<br>') : '<span class="mut">–</span>';
    const plan = UNITS.filter(Boolean).map(u => {
      const cu = CURRICULUM.find(c => c.n === u.n), mins = cu.hours * 60;
      const parts = u.lessons.map(l => ({ t: `${l.num} ${l.title}`, w: l.w || 1 })).concat([{ t: 'Practice and revision', w: 1.5 }]);
      const tw = parts.reduce((s, p) => s + p.w, 0);
      return `<h3>Unit ${u.n}: ${H.esc(u.title)} (${cu.hours} h)</h3><div class="tbl"><table class="tt"><thead><tr><th>Part</th><th>Minutes</th></tr></thead><tbody>${parts.map(p => `<tr><td>${H.esc(p.t)}</td><td>${Math.round(mins * p.w / tw / 5) * 5}</td></tr>`).join('')}</tbody></table></div>`;
    }).join('');
    main.innerHTML = `<h1>Teacher mode</h1><p>Science4U supports classroom teaching; it does not replace it. Practicals, projects, field work and group work belong in your lessons: curriculum activities that cannot be done online are listed below as “Done in class”. The map joins the curriculum with the online units; a code with no lesson shows as a gap.</p>
      <nav class="unav"><a href="#tcov">Coverage map</a><a href="#tplan">Time plan</a><a href="#tver">VERIFY list</a></nav>
      <h2 id="tcov">Curriculum coverage map</h2><div class="tbl"><table class="tt"><thead><tr><th>Code</th><th>Curriculum item</th><th>Lessons</th><th>Interactives</th><th>Practice</th><th>Status</th></tr></thead><tbody>${rows.map(r => `<tr><td><strong>${H.esc(r.code)}</strong><br><small class="mut">${r.kind}</small></td><td>${H.esc(r.text)}</td><td>${list(r.ls.map(l => `<a href="#${l.id}">${H.esc(l.num)}</a>`))}</td><td>${list(r.ixs.map(k => H.esc(IX[k].title)))}</td><td>${r.pr.length ? r.pr.length + (r.pr.length > 1 ? ' items' : ' item') : '<span class="mut">–</span>'}</td><td class="${lab[r.st][1]}">${lab[r.st][0]}</td></tr>`).join('')}</tbody></table></div>
      <h2 id="tplan">Suggested time plan (${CURRICULUM.reduce((s, c) => s + c.hours, 0)} hours)</h2><p>Curriculum hours: ${CURRICULUM.map(c => c.hours).join(' / ')}. Minutes are split by lesson weight and rounded to 5.</p>${plan}
      <h2 id="tver">VERIFY items still in the content</h2><div class="tbl"><table class="tt"><thead><tr><th>Where</th><th>Item</th></tr></thead><tbody>${this.verifyList().map(v => `<tr><td>${H.esc(v.where)}</td><td>${H.esc(v.text)}</td></tr>`).join('')}</tbody></table></div>`;
  }
};
H.refreshSide = () => App.refreshSide();
H.unitProgress = u => { const its = App.items(u); return its.filter(i => App.isDone(i)).length / its.length; };
