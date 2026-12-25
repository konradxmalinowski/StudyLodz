// Turns the list of monthly costs into the app's calculator. Without this script the page shows the starting amounts.
(function () {
  const costs = document.getElementById('costs');
  const total = costs.querySelector('.total b');
  const share = costs.querySelector('.share');
  const reset = costs.querySelector('button');
  const format = (amount) => amount.toLocaleString(document.documentElement.lang, { useGrouping: amount > 9999 }) + ' ' + costs.dataset.currency;

  const rows = [...costs.querySelectorAll('li')].map((row, i) => {
    const input = document.createElement('input');
    const label = document.createElement('label');
    const name = row.querySelector('span');
    input.type = 'range';
    input.id = 'cost-' + i;
    for (const key of ['min', 'max', 'step', 'value']) input[key] = row.dataset[key];
    label.htmlFor = input.id;
    label.textContent = name.textContent;
    name.replaceWith(label);
    row.append(input);
    input.addEventListener('input', update);
    return { input, start: row.dataset.value, amount: row.querySelector('b'), part: share.children[i] };
  });

  function update() {
    const sum = rows.reduce((all, row) => all + Number(row.input.value), 0);
    let x = 0;
    for (const row of rows) {
      const width = Number(row.input.value) / sum * 100;
      row.amount.textContent = format(Number(row.input.value));
      row.input.setAttribute('aria-valuetext', row.amount.textContent);
      row.part.setAttribute('x', x);
      row.part.setAttribute('width', width);
      x += width;
    }
    total.textContent = format(sum);
  }

  reset.addEventListener('click', () => {
    rows.forEach((row) => { row.input.value = row.start; });
    update();
  });
  reset.hidden = false;
  costs.classList.add('live');
  update();

  if (!navigator.clipboard) return;
  document.querySelectorAll('[data-copy]').forEach((button) => {
    const text = button.textContent;
    const source = document.getElementById(button.dataset.copy);
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source.textContent);
        button.textContent = button.dataset.done;
      } catch {
        // The browser refused: leave the commands selected, ready for Ctrl+C.
        getSelection().selectAllChildren(source);
        button.textContent = button.dataset.failed;
      }
      setTimeout(() => { button.textContent = text; }, 4000);
    });
  });
})();
