// VECTOR Mobile · Data by line — zero dependencies.
// Usage: By line cuts seven daily columns into Alex, Jo and Sam; the heights and the total stay. The chart opens in Total each time you enter Usage.
// Lines: •• 0126 or •• 0184 shows its phone and SIM. Roaming: Canada or Japan shows its package.
;(() => {
  'use strict';
  const START = { usage: 'total', lines: 'a', roaming: 'canada' };
  const LINE = { '0126': 'a', '0184': 'b' }, LAND = { canada: 'canada', japan: 'japan' };

  const mount = (root) => {
    const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
    const view = (k) => q(`[data-view="${k}"]`);
    const mark = (el, on) => el.setAttribute('aria-pressed', String(on));

    const press = () => {
      qa('[data-mode]').forEach(b => mark(b, b.dataset.mode === view('usage').dataset.state));
      qa('[data-line]').forEach(b => mark(b, LINE[b.dataset.line] === view('lines').dataset.state));
      qa('[data-land]').forEach(b => mark(b, LAND[b.dataset.land] === view('roaming').dataset.state));
    };
    const setState = (k, state) => { view(k).dataset.state = state; press(); };
    const setView = (k) => {
      if (k === 'usage' && !view(k).classList.contains('is-on')) setState(k, START.usage);
      qa('[data-view]').forEach(el => el.classList.toggle('is-on', el.dataset.view === k));
      qa('[data-nav]').forEach(a => a.dataset.nav === k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    };

    qa('[data-nav]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setView(a.dataset.nav); }));
    qa('[data-mode]').forEach(b => b.addEventListener('click', () => setState('usage', b.dataset.mode)));
    // the demo data covers two lines and two countries; the other rows are read-only
    const wire = (sel, key, map, k) => qa(sel).forEach(b => {
      const to = map[b.dataset[key]];
      if (to) b.addEventListener('click', () => setState(k, to)); else b.disabled = true;
    });
    wire('[data-line]', 'line', LINE, 'lines');
    wire('[data-land]', 'land', LAND, 'roaming');

    const reset = () => {
      root.classList.add('is-cut');
      Object.entries(START).forEach(([k, s]) => setState(k, s));
      setView('usage');
      void root.offsetWidth;
      root.classList.remove('is-cut');
    };
    reset();
    root.app = { reset, setView, setState };
  };

  document.querySelectorAll('.mb[data-live]').forEach(mount);
})();
