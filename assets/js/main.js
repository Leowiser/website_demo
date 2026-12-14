// Footer year
(function () {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Tabs on the home page + deep links (#panel-about, #panel-projects, #panel-posts)
(function () {
  const root = document.getElementById('home-tabs');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

  function activate(panel) {
    tabs.forEach(t => {
      const on = t.getAttribute('aria-controls') === panel.id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(p => { p.hidden = p !== panel; });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      activate(panel);
      // Remember the tab in the URL (no scrolling, no extra history entry)
      history.replaceState(null, '', '#' + panel.id);
    });
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.focus(); }
    });
  });

  // Links to #panel-… (nav, hero button, links from project pages):
  // open that tab and scroll to it.
  function openFromHash() {
    const panel = document.getElementById(location.hash.slice(1));
    if (!panel || !panels.includes(panel)) return false;
    activate(panel);
    panel.scrollIntoView();
    return true;
  }

  // Without a panel in the URL, show the first tab and leave the URL alone,
  // so the page opens at the top.
  if (!openFromHash()) activate(panels[0]);
  window.addEventListener('hashchange', openFromHash);
})();
