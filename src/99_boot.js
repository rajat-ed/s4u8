/* =====================================================================
   Boot: global events and first render.
   ===================================================================== */
{
  H.applySettings();
  const qs = location.search || '';
  App.teacher = /[?&]teacher=1\b/.test(qs) || location.hash === '#teacher';
  if (/[?&]teacher=1\b/.test(qs) && !location.hash) location.hash = '#teacher';

  document.addEventListener('click', e => {
    const t = e.target;
    const go = t.closest('[data-go]'); if (go) { location.hash = '#' + go.dataset.go; return; }
    if (t.closest('#bSearch')) { location.hash = '#search'; return; }
    if (t.closest('#bSettings')) { location.hash = '#preferences'; return; }
    if (t.closest('#bContents') || t.closest('#bBotContents')) { App.drawer(true); return; }
    if (t.closest('#bSide')) { const off = !document.body.classList.contains('side-off'); document.body.classList.toggle('side-off', off); H.store.set('sideOff', off); t.closest('#bSide').setAttribute('aria-expanded', String(!off)); return; }
    if (t.closest('.ochip')) { const ob = t.closest('details'); if (ob) ob.open = false; }
    if (t.closest('[data-close]')) { App.drawer(false); return; }
    if (t.closest('#drawer a')) { App.drawer(false); return; }
    const term = t.closest('.term'); if (term) { H.pop(term); return; }
    if (t.closest('[data-popclose]')) { H.popClose(); return; }
    if (!t.closest('#pop')) H.popClose();
    const cp = t.closest('[data-complete]');
    if (cp) { const f = App.findItem(cp.dataset.complete); if (f) { const on = !App.isDone(f.it); App.setDone(f.it, on); cp.setAttribute('aria-pressed', String(on)); cp.innerHTML = on ? '<span aria-hidden="true">✓</span> Completed' : 'Mark as completed'; App.refreshSide(); H.say(on ? 'Marked as completed.' : 'Marked as not completed.'); } return; }
    const nx = t.closest('[data-next]');
    if (nx) { const f = App.findItem(nx.dataset.next); if (f && f.it.kind !== 'quiz' && !App.isDone(f.it)) { App.setDone(f.it, true); App.refreshSide(); } }
    const rt = t.closest('[data-imgretry]');
    if (rt) { const box = rt.closest('.imgfail'), img = box && box.previousElementSibling; if (img && img.tagName === 'IMG') { const s = img.getAttribute('src').split('?')[0]; delete img.dataset.retry; img.hidden = false; box.remove(); img.src = s + '?t=' + Date.now(); } return; }
    const step = t.closest('[data-step]');
    if (step) { const p = step.closest('[data-worked]'), next = H.$('.wsteps li[hidden]', p); if (next) { next.hidden = false; next.setAttribute('tabindex', '-1'); next.focus(); } if (!H.$('.wsteps li[hidden]', p)) { step.disabled = true; step.textContent = 'All steps shown'; } return; }
    const wr = t.closest('[data-wreset]');
    if (wr) { const p = wr.closest('[data-worked]'); H.$$('.wsteps li', p).forEach((li, i) => { li.hidden = i > 0; }); const s = H.$('[data-step]', p); s.disabled = false; s.textContent = 'Next step'; return; }
    const prv = t.closest('[data-print-rev]'); if (prv) { const u = App.unit(+prv.dataset.printRev); if (u) H.printHTML(App.revPrint(u)); return; }
    const pel = t.closest('[data-print-el]'); if (pel) { const src = pel.closest('.ix'); const tb = src && H.$('.tbl', src); if (tb) H.printHTML(`<h3>${H.esc(H.$("h3", src).textContent)}</h3>` + tb.outerHTML.replace(" hidden", "").replace(/<select[^>]*>[\s\S]*?<\/select>/g, m => { const v = (m.match(/<option selected[^>]*>([^<]*)/) || [])[1]; return v || '______________'; })); return; }
    if (t.closest('[data-print]')) { try { window.print(); } catch (err) {} return; }
    const pt = t.closest('[data-print-template]');
    if (pt) { const tpl = (window.TEMPLATES || {})[pt.dataset.printTemplate]; if (tpl) H.printHTML(tpl); return; }
    const pr = t.closest('[data-present]'); if (pr) { App.present(+pr.dataset.present); return; }
    const ru = t.closest('[data-runit]'); if (ru) { location.hash = '#revision-' + ru.dataset.runit; return; }
  });
  document.addEventListener('change', e => {
    const o = e.target.closest('[data-obj]');
    if (o) { if (o.checked) H.prog.objs[o.dataset.obj] = 1; else delete H.prog.objs[o.dataset.obj]; H.saveProg(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    H.popClose(); App.drawer(false);
    const lb = H.$('#lb'); if (lb && lb.classList.contains('open') && H.lbClose) H.lbClose();
  });
  window.addEventListener('hashchange', () => App.route());
  matchMedia('(prefers-color-scheme: dark)').addEventListener && matchMedia('(prefers-color-scheme: dark)').addEventListener('change', H.applySettings);
  window.addEventListener('online', () => { ImageService.blocked = false; H.say('Back online.'); });


  if (H.store.get('sideOff', false)) { document.body.classList.add('side-off'); const sb = document.getElementById('bSide'); if (sb) sb.setAttribute('aria-expanded', 'false'); }
  /* An SVG that holds focusable parts is a group, not a single image (screen-reader friendly) */
  const fixSvg = () => H.$$('svg[role="img"]').forEach(s => { if (s.querySelector('[tabindex],a[href],button')) s.setAttribute('role', 'group'); });
  let fq = 0; new MutationObserver(() => { if (!fq) fq = requestAnimationFrame(() => { fq = 0; fixSvg(); }); }).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('beforeprint', () => { H.$$('details.more').forEach(d => { d.open = true; }); H.$$('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); });
  App.refreshSide();
  App.route();
}
</script>
