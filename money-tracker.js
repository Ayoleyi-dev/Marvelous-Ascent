/* The money tracker demo: one made-up week at a bakery that visitors can add to.
   Nothing typed here is sent or saved, so reloading the page brings the sample back. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const WALK_IN = 'Walk-in customers';
  // The same week as "Money tracking SAMPLE.xlsx" and the picture in work/img/money-sample.webp.
  const ITEMS = [
    { name: 'Chocolate cake, 10 inch', price: 28000, start: 1, made: 5, thrown: 0, counted: 1 },
    { name: 'Vanilla cake, 10 inch', price: 25000, start: 0, made: 5, thrown: 0, counted: 1 },
    { name: 'Red velvet cake, 8 inch', price: 22000, start: 1, made: 3, thrown: 0, counted: 1 },
    { name: 'Cupcakes, box of 6', price: 9000, start: 2, made: 12, thrown: 0, counted: 1 },
    { name: 'Meat pie', price: 1200, start: 10, made: 180, thrown: 6, counted: 16 },
    { name: 'Small chops, one pack', price: 5000, start: 0, made: 32, thrown: 2, counted: 2 },
  ];
  const [CHOC, VANILLA, VELVET, CUPCAKES, PIE, CHOPS] = ITEMS.keys();
  const TYPES = ['Ingredients', 'Staff', 'Fuel and gas', 'Packaging', 'Transport', 'Repairs', 'Data and airtime', 'Other'];
  // The pie keeps these groups, and their colours, whatever people add.
  const KEPT = 'What’s left', REST = 'Everything else';
  const SPLIT = [KEPT, 'Ingredients', 'Fuel and gas', 'Staff', REST];
  const DAYS = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' };
  const sale = (day, who, item, count, paid = count * ITEMS[item].price) => ({ day, who, item, count, paid });
  const cost = (day, what, type, amount) => ({ day, what, type, amount });
  const sample = () => ({
    sales: [
      sale('Mon', 'Mrs Okafor', CHOC, 1), sale('Mon', WALK_IN, PIE, 22), sale('Mon', WALK_IN, CHOPS, 4), sale('Mon', 'Mr Bassey', VANILLA, 2, 0),
      sale('Tue', WALK_IN, PIE, 18), sale('Tue', 'Tolu', CUPCAKES, 2), sale('Tue', WALK_IN, CHOPS, 3), sale('Tue', 'Ngozi', VELVET, 1),
      sale('Wed', WALK_IN, PIE, 25), sale('Wed', 'Mrs Bello', CUPCAKES, 5), sale('Wed', WALK_IN, CHOPS, 2), sale('Wed', 'Ibrahim', CHOC, 1), sale('Wed', 'Chidinma', VANILLA, 1),
      sale('Thu', WALK_IN, PIE, 20), sale('Thu', 'Halima', VELVET, 1, 10000), sale('Thu', WALK_IN, CHOPS, 5), sale('Thu', 'Femi', CUPCAKES, 1),
      sale('Fri', WALK_IN, PIE, 31), sale('Fri', 'Mrs Adeleke', CHOC, 2), sale('Fri', WALK_IN, CHOPS, 6), sale('Fri', 'Kemi', VANILLA, 1), sale('Fri', 'Emeka', CUPCAKES, 2),
      sale('Sat', WALK_IN, PIE, 38), sale('Sat', 'Zainab', CHOC, 1), sale('Sat', WALK_IN, CHOPS, 8), sale('Sat', 'David', VELVET, 1), sale('Sat', 'Blessing', CUPCAKES, 3),
    ],
    costs: [
      cost('Mon', 'Flour, 1 bag', 'Ingredients', 62000), cost('Mon', 'Sugar', 'Ingredients', 18000), cost('Mon', 'Eggs, 4 crates', 'Ingredients', 24000), cost('Mon', 'Butter and milk', 'Ingredients', 38000),
      cost('Mon', 'Trip to the market', 'Transport', 9500), cost('Mon', 'Fuel for the generator', 'Fuel and gas', 15000), cost('Tue', 'Meat for the pies', 'Ingredients', 45000), cost('Tue', 'Cake boxes and nylon', 'Packaging', 26000),
      cost('Wed', 'Fuel for the generator', 'Fuel and gas', 18000), cost('Wed', 'Cooking gas', 'Fuel and gas', 17500), cost('Thu', 'Oven repair', 'Repairs', 15000), cost('Thu', 'Chicken for small chops', 'Ingredients', 32000),
      cost('Fri', 'Fuel for the generator', 'Fuel and gas', 22000), cost('Fri', 'Data and airtime', 'Data and airtime', 4000), cost('Sat', 'Soap and cleaning', 'Other', 5500), cost('Sat', 'Staff pay, 2 people', 'Staff', 70000),
    ],
  });

  let week = sample();
  let fresh = null; // the line that was just added, to point it out
  const before = []; // earlier versions of the week, for Undo

  const naira = (n) => (n < 0 ? '-' : '') + '₦' + Math.abs(n).toLocaleString('en-GB');
  const short = (n) => (n >= 999500 ? `₦${(n / 1e6).toFixed(1).replace('.0', '')}m` : n >= 1000 ? `₦${Math.round(n / 1000)}k` : naira(n));
  const add = (list, pick) => list.reduce((sum, one) => sum + pick(one), 0);
  const totalOf = (s) => s.count * ITEMS[s.item].price;
  const owes = (s) => totalOf(s) - s.paid;
  const lots = (s) => ITEMS[s.item].name + (s.count > 1 ? ' × ' + s.count.toLocaleString('en-GB') : '');
  const shouldBeLeft = (n) => ITEMS[n].start + ITEMS[n].made - ITEMS[n].thrown - add(week.sales.filter((s) => s.item === n), (s) => s.count);
  const missingOf = (n) => Math.max(0, shouldBeLeft(n) - ITEMS[n].counted);
  const spentOn = (type) => add(week.costs.filter((c) => c.type === type), (c) => c.amount);

  // Text always goes in as text, never as HTML, because visitors type some of it.
  const make = (tag, className, ...inside) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...inside);
    return node;
  };
  const fill = (id, rows) => $(id).replaceChildren(...rows);
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  let shown = null, counting = 0;
  const showFollow = (amount) => {
    const write = (n) => { $('follow').textContent = amount > 0 || n > 0 ? naira(n) + ' to follow up' : 'Nothing to follow up'; };
    cancelAnimationFrame(counting);
    const from = shown;
    shown = amount;
    if (from === null || from === amount || calm()) return write(amount);
    const start = performance.now();
    const step = (now) => {
      const part = Math.min(1, (now - start) / 600);
      write(Math.round(from + (amount - from) * (1 - (1 - part) ** 3)));
      if (part < 1) counting = requestAnimationFrame(step);
    };
    counting = requestAnimationFrame(step);
  };

  const drawPie = (taken, spent) => {
    const left = taken - spent, whole = Math.max(taken, spent);
    const amounts = SPLIT.map((name) => (name === KEPT ? Math.max(0, left) : name === REST ? spent - spentOn('Ingredients') - spentOn('Fuel and gas') - spentOn('Staff') : spentOn(name)));
    $('split-title').textContent = `Where the ${naira(whole)} went`;
    $('split-note').hidden = left >= 0;
    $('split-note').textContent = left < 0 ? `${naira(-left)} more went out than came in.` : '';
    const svg = (tag, attributes, text = '') => {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
      node.textContent = text;
      return node;
    };
    const at = (turn, radius) => [100 + radius * Math.sin(turn * 2 * Math.PI), 100 - radius * Math.cos(turn * 2 * Math.PI)].map((v) => v.toFixed(2)).join(' ');
    let turn = 0;
    const slices = [], labels = [], rows = [];
    amounts.forEach((amount, n) => {
      if (amount <= 0) return;
      const share = amount / whole, percent = share < 0.01 ? 'under 1%' : Math.round(share * 100) + '%', middle = turn + share / 2;
      slices.push(share > 0.9999 ? svg('circle', { cx: 100, cy: 100, r: 98, 'data-part': n })
        : svg('path', { d: `M100 100 L${at(turn, 98)} A98 98 0 ${share > 0.5 ? 1 : 0} 1 ${at(turn + share, 98)} Z`, 'data-part': n }));
      if (share >= 0.08) {
        const [x, y] = at(middle, share > 0.9999 ? 0 : 66).split(' ');
        labels.push(svg('text', { x, y, 'data-part': n }, percent));
      }
      const row = make('li', '', make('i'), make('span', '', SPLIT[n]), make('b', '', naira(amount)), make('small', '', percent));
      row.dataset.part = n;
      rows.push(row);
      turn += share;
    });
    $('pie').replaceChildren(...slices, ...labels);
    fill('split', rows);
  };

  const drawDays = () => {
    const names = week.sales.some((s) => s.day === 'You') ? [...Object.keys(DAYS), 'You'] : Object.keys(DAYS);
    const sums = names.map((day) => add(week.sales.filter((s) => s.day === day), (s) => s.paid));
    const top = Math.max(...sums), best = sums.indexOf(top);
    $('days-title').textContent = `${DAYS[names[best]] || 'Your sales'} brought in the most`;
    fill('days', names.map((day, n) => {
      const bar = make('i');
      bar.style.height = `calc((100% - 24px) * ${sums[n] / top})`; // 24px is room for the label
      const label = make('b', '', short(sums[n]));
      label.setAttribute('aria-hidden', 'true');
      const column = make('li', n === best ? 'mt-best' : '', make('div', '', label, bar), make('span', '', day), make('span', 'mt-hidden', `: ${naira(sums[n])}`));
      column.title = `${DAYS[day] || 'You added'}: ${naira(sums[n])}`;
      return column;
    }));
  };

  const draw = () => {
    const taken = add(week.sales, (s) => s.paid), spent = add(week.costs, (c) => c.amount);
    $('in').textContent = naira(taken);
    $('out').textContent = naira(spent);
    $('left').textContent = naira(taken - spent);
    $('left').classList.toggle('mt-red', taken < spent);

    drawPie(taken, spent);
    drawDays();

    const debts = week.sales.filter((s) => owes(s) > 0).sort((a, b) => owes(b) - owes(a));
    const gaps = [...ITEMS.keys()].filter(missingOf).sort((a, b) => missingOf(b) * ITEMS[b].price - missingOf(a) * ITEMS[a].price);
    const owed = add(debts, owes), missing = add(gaps, (n) => missingOf(n) * ITEMS[n].price);
    showFollow(owed + missing);
    $('follow').classList.toggle('mt-red', owed + missing > 0);
    $('follow-note').hidden = !(owed + missing);
    $('owed-total').textContent = owed ? naira(owed) : '';
    $('missing-total').textContent = missing ? naira(missing) : '';
    $('missing-note').hidden = !missing;

    fill('owed', debts.length ? debts.map((s) => {
      const button = make('button', 'mt-paid', 'Mark as paid');
      button.type = 'button';
      button.setAttribute('aria-label', `Mark ${naira(owes(s))} from ${s.who} as paid`);
      button.addEventListener('click', () => markPaid(s));
      return make('li', s === fresh ? 'mt-fresh' : '', make('div', '', make('strong', '', s.who), make('span', '', lots(s) + (s.paid ? `, paid ${naira(s.paid)}` : ''))), make('b', '', naira(owes(s))), button);
    }) : [make('li', 'mt-none', 'Everyone has paid.')]);
    fill('missing', gaps.length ? gaps.map((n) => make('li', '', make('div', '', make('strong', '', ITEMS[n].name), make('span', '', `${missingOf(n)} missing`)), make('b', '', naira(missingOf(n) * ITEMS[n].price))))
      : [make('li', 'mt-none', 'Nothing is missing.')]);

    const types = TYPES.filter(spentOn).sort((a, b) => spentOn(b) - spentOn(a));
    fill('types', types.map((type) => {
      const bar = make('i');
      bar.style.width = Math.max(1, spentOn(type) / spentOn(types[0]) * 100) + '%';
      bar.setAttribute('aria-hidden', 'true');
      return make('li', fresh && fresh.type === type ? 'mt-fresh' : '', make('span', '', type), make('b', '', naira(spentOn(type))), bar);
    }));

    const row = (one, ...cells) => make('tr', one === fresh ? 'mt-fresh' : '', ...cells.map((c) => make('td', '', ...[].concat(c))));
    fill('sales', [...week.sales].reverse().map((s) => row(s, s.day, [make('strong', '', s.who), make('span', '', lots(s))], naira(totalOf(s)), owes(s) ? make('b', '', naira(owes(s))) : '-')));
    fill('costs', [...week.costs].reverse().map((c) => row(c, c.day, [make('strong', '', c.what), make('span', '', c.type)], naira(c.amount))));
    fill('stock', ITEMS.map((item, n) => row(item, make('strong', '', item.name), String(Math.max(0, shouldBeLeft(n))), missingOf(n) ? make('b', '', String(item.counted)) : String(item.counted))));
    $('sale-count').textContent = `(${week.sales.length})`;
    $('cost-count').textContent = `(${week.costs.length})`;
  };

  const say = (text) => {
    $('news-bar').hidden = false;
    $('news').textContent = text;
    $('undo').hidden = $('restart').hidden = !before.length;
  };
  // On a phone the week is under the form, so take people to it.
  const showBook = () => {
    if (matchMedia('(min-width: 900px)').matches) return;
    $('book').focus({ preventScroll: true });
    $('book').scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' });
  };
  const change = (edit) => {
    before.push({ sales: [...week.sales], costs: [...week.costs] });
    edit();
  };

  function markPaid(debt) {
    const amount = owes(debt);
    change(() => { week.sales = week.sales.map((s) => (s === debt ? { ...s, paid: totalOf(s) } : s)); });
    fresh = null;
    draw();
    say(`${debt.who} paid ${naira(amount)}. Money in is now ${$('in').textContent}.`);
    $('news').focus({ preventScroll: true });
  }

  // Pointing at a slice or its row shows which belongs to which.
  const pie = document.querySelector('.mt-pie');
  const point = (event) => {
    const over = event.type === 'pointerleave' ? null : event.target.closest('[data-part]');
    const part = over ? over.dataset.part : undefined;
    pie.querySelectorAll('[data-part]').forEach((node) => node.classList.toggle('mt-dim', part !== undefined && node.dataset.part !== part));
  };
  pie.addEventListener('pointerover', point);
  pie.addEventListener('pointerleave', point);

  // ---- the form ----
  const picked = (name) => document.querySelector(`input[name="${name}"]:checked`).value;
  ITEMS.forEach((item, n) => $('item').append(new Option(`${item.name}: ${naira(item.price)}`, n)));
  TYPES.forEach((type) => $('type').append(new Option(type, type)));
  $('type').value = 'Fuel and gas';

  const draft = () => sale('You', $('who').value.trim(), Number($('item').value), Number($('count').value) || 0);
  const refresh = () => {
    const isSale = picked('kind') === 'sale', part = picked('paid') === 'part', total = totalOf(draft());
    $('sale-fields').hidden = $('sale-fields').disabled = !isSale;
    $('cost-fields').hidden = $('cost-fields').disabled = isSale;
    $('part-field').hidden = $('part').disabled = !part;
    // Leaving a box runs this in the middle of a tap. Safari drops the tap if the button's words are rewritten then.
    const label = isSale ? 'Add this sale' : 'Add this expense';
    if ($('add').textContent !== label) $('add').textContent = label;
    $('total').textContent = naira(total);
    $('who').setCustomValidity($('who').value.trim() ? '' : 'Type a name. Any name will do.');
    $('what').setCustomValidity($('what').value.trim() ? '' : 'Type what the money was for.');
    $('part').setCustomValidity(part && Number($('part').value) >= total ? `Type less than ${naira(total)}, or choose “All of it”.` : '');
  };
  $('entry').addEventListener('input', refresh);
  $('entry').addEventListener('change', refresh);

  $('entry').addEventListener('submit', (event) => {
    event.preventDefault();
    const kind = picked('kind');
    if (kind === 'sale') {
      const one = draft(), gap = missingOf(one.item);
      one.paid = { no: 0, part: Number($('part').value), all: totalOf(one) }[picked('paid')];
      change(() => { week.sales = [...week.sales, one]; });
      fresh = one;
      draw();
      const found = gap - missingOf(one.item);
      say((one.paid === 0 ? `${one.who} owes ${naira(owes(one))}.` : owes(one) ? `${one.who} paid ${naira(one.paid)} and still owes ${naira(owes(one))}.` : `${one.who} paid ${naira(one.paid)}.`)
        + (found ? ` It also explains ${found} of the ${gap} missing from “${ITEMS[one.item].name}”.` : ''));
    } else {
      const one = cost('You', $('what').value.trim(), $('type').value, Number($('amount').value));
      change(() => { week.costs = [...week.costs, one]; });
      fresh = one;
      draw();
      say(`${naira(one.amount)} went out. ${one.type} is now ${naira(spentOn(one.type))}.`);
    }
    $('entry').reset();
    document.querySelector(`input[name="kind"][value="${kind}"]`).checked = true;
    $('type').value = 'Fuel and gas';
    refresh();
    showBook();
  });

  $('undo').addEventListener('click', () => {
    week = before.pop();
    fresh = null;
    draw();
    say('Undone.');
    $('news').focus({ preventScroll: true });
  });
  $('restart').addEventListener('click', () => {
    week = sample();
    before.length = 0;
    fresh = null;
    draw();
    say('The sample is back to how it started.');
    $('news').focus({ preventScroll: true });
  });

  refresh();
  draw();
  $('tracker').hidden = false;
})();
