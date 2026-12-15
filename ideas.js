/* Ideas page — tag filter for the idea cards. */
(() => {
  const grid = document.querySelector('.ideas-grid');
  if (!grid) return;

  const cards = [...grid.querySelectorAll('.idea-card')];
  const tags = [...new Set(cards.map(c => c.dataset.tag).filter(Boolean))].sort();

  const bar = document.createElement('div');
  bar.className = 'idea-filter';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Filter ideas by tag');

  const makeBtn = (label, value) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'filter-btn' + (value === 'all' ? ' active' : '');
    b.textContent = label;
    b.dataset.filter = value;
    return b;
  };

  bar.append(makeBtn('All', 'all'));
  tags.forEach(t => bar.append(makeBtn(t, t)));

  const head = document.querySelector('.ideas-section .section-head');
  if (head) head.insertAdjacentElement('afterend', bar);

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    const want = btn.dataset.filter;
    bar.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    cards.forEach(c => {
      c.hidden = want !== 'all' && c.dataset.tag !== want;
    });
  });
})();
