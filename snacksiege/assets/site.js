// Turns each [data-switch] into tabs. Without this script every panel simply shows, one under the other.
document.querySelectorAll('[data-switch]').forEach((box) => {
  const panels = [...box.querySelectorAll('.panel')];
  const list = document.createElement('div');
  list.className = 'seg';
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', box.dataset.switch);
  const tabs = panels.map((panel, i) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = panel.id + '-tab';
    tab.textContent = panel.querySelector('.panel__name').textContent;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = (i + step + tabs.length) % tabs.length;
      show(next);
      tabs[next].focus();
    });
    list.append(tab);
    return tab;
  });
  function show(n) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === n);
      tab.tabIndex = i === n ? 0 : -1;
      panels[i].hidden = i !== n;
    });
  }
  box.prepend(list);
  box.dataset.ready = '';
  show(0);
});
