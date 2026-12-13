// Without JavaScript every row, benchmark and route remains readable.
for (const section of document.querySelectorAll('[data-switch]')) {
  const group = section.querySelector('.choices');
  const options = [...group.querySelectorAll('button')];
  const items = section.querySelectorAll('[data-item]');

  function select(option) {
    const value = option.dataset.choice;
    for (const button of options) {
      button.setAttribute('aria-pressed', String(option === button));
    }
    for (const item of items) {
      item.hidden = value !== 'all' && item.dataset.item !== value;
    }
  }

  for (const button of options) {
    button.addEventListener('click', () => select(button));
  }
  select(group.querySelector('[aria-pressed="true"]'));
  group.hidden = false;
}
