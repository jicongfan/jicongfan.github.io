(() => {
  const toolbar = document.getElementById('pub-toolbar');
  if (!toolbar) return;
  const search = document.getElementById('pub-search');
  const year = document.getElementById('pub-year');
  const count = document.getElementById('pub-count');
  const none = document.getElementById('no-results');
  const groups = [...document.querySelectorAll('.pub-group')];
  const items = [...document.querySelectorAll('.publication-item')];
  const total = items.length;
  function update() {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const group of groups) {
      let matches = 0;
      for (const item of group.querySelectorAll('.publication-item')) {
        const text = item.textContent.toLowerCase();
        const show = (!year.value || year.value === group.dataset.year) && words.every(word => text.includes(word));
        item.hidden = !show;
        if (show) matches++;
      }
      group.hidden = !matches;
      visible += matches;
    }
    count.textContent = visible + ' of ' + total + ' records';
    none.hidden = visible !== 0;
  }
  toolbar.hidden = false;
  search.addEventListener('input', update);
  year.addEventListener('change', update);
  document.querySelectorAll('.year-nav a').forEach(link => link.addEventListener('click', () => {
    search.value = '';
    year.value = '';
    update();
  }));
  update();
})();
