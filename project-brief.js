// Project form: runs in the browser only. It writes the message; the visitor sends it on WhatsApp or by email.
(() => {
  'use strict';
  const form = document.getElementById('project-brief-form');
  if (!form) return;
  const byId = id => document.getElementById(id);
  const steps = [...form.querySelectorAll('.warm-intake-step')];
  const dots = [...document.querySelectorAll('.warm-progress-dot')];
  const label = byId('brief-step-label'), error = byId('brief-error'), status = byId('brief-status');
  const back = byId('brief-back'), next = byId('brief-next'), copy = byId('brief-copy');
  const byWhatsApp = byId('brief-whatsapp'), byEmail = byId('brief-send');
  const titles = ['About you', 'What you need', 'Check and send'];
  let active = 0;
  let message = '';
  // Links such as project-brief.html?help=online-presence choose the matching option.
  const help = new URLSearchParams(location.search).get('help');
  const wanted = [...form.querySelectorAll('#brief-service option')].find(option => option.dataset.help && option.dataset.help === help);
  if (wanted) wanted.selected = true;

  function showStep(index, move) {
    active = index;
    steps.forEach((section, i) => { section.hidden = i !== index; });
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i <= index));
    byId('brief-progress').setAttribute('aria-valuenow', String(index + 1));
    label.textContent = 'Step ' + (index + 1) + ' of 3: ' + titles[index];
    back.hidden = index === 0;
    next.hidden = index === 2;
    byWhatsApp.hidden = byEmail.hidden = copy.hidden = index !== 2;
    error.textContent = status.textContent = '';
    if (move) {
      label.focus({ preventScroll: true });
      label.scrollIntoView({ block: 'start' });
    }
  }
  // Says what is wrong in the page itself: iPhones show the browser's own bubble only briefly.
  // Spaces around an answer don't count. The browser's own length check skips text that a script has trimmed, so measure it here.
  const words = field => field.value.trim();
  const tooShort = field => field.required && field.minLength > 0 && words(field).length < field.minLength;
  const good = field => field.checkValidity() && !(field.required && !words(field)) && !tooShort(field);
  function problem(field) {
    const { typeMismatch } = field.validity;
    const valueMissing = field.required && !words(field);
    if (field.id === 'brief-name' && valueMissing) return 'Please type your name.';
    if (typeMismatch) return 'That email address doesn’t look right. It should look like name@example.com.';
    if (field.id === 'brief-challenge' && (valueMissing || tooShort(field))) return 'Please tell us a little more about what you need.';
    if (field.tagName === 'SELECT') return field.id === 'brief-timing' ? 'Please choose when you’d like to start.' : 'Please choose what sounds closest.';
    return 'Please check this answer.';
  }
  function clear(field) {
    field.removeAttribute('aria-invalid');
    if (field.dataset.hint) field.setAttribute('aria-describedby', field.dataset.hint);
    else field.removeAttribute('aria-describedby');
  }
  form.querySelectorAll('[aria-describedby]').forEach(field => { field.dataset.hint = field.getAttribute('aria-describedby'); });
  function validate(index) {
    const fields = [...steps[index].querySelectorAll('input,select,textarea')];
    fields.forEach(clear);
    fields.forEach(field => { if (field.matches('input,textarea')) field.value = field.value.trim(); });
    const wrong = fields.find(field => !good(field));
    if (!wrong) return true;
    wrong.setAttribute('aria-invalid', 'true');
    wrong.setAttribute('aria-describedby', [wrong.dataset.hint, 'brief-error'].filter(Boolean).join(' '));
    // Sits under the box it is about, so it stays in view above an open keyboard.
    wrong.closest('.ma-field').append(error);
    error.textContent = problem(wrong);
    // iPhones move the cursor without scrolling to it, so do both.
    wrong.focus({ preventScroll: true });
    wrong.closest('.ma-field').scrollIntoView({ block: 'center' });
    return false;
  }
  form.addEventListener('input', event => {
    if (event.target.getAttribute('aria-invalid') && good(event.target)) {
      clear(event.target);
      error.textContent = '';
    }
  });

  const questions = [
    ['Name', 'name'], ['Business', 'company'], ['Email', 'email'], ['Where', 'country'], ['Help with', 'service'],
    ['What I need', 'challenge'], ['What I use now', 'tools'], ['When', 'timing'], ['Budget', 'budget']
  ];
  function prepare() {
    const values = new FormData(form);
    const answers = questions.map(([title, key]) => [title, String(values.get(key) || '').trim()]).filter(([, value]) => value);
    const review = byId('brief-review');
    review.replaceChildren(...answers.map(([title, value]) => {
      const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = title;
      dd.textContent = value;
      row.append(dt, dd);
      return row;
    }));
    const body = ['Hello Marvelous Ascent,', '', ...answers.map(([title, value]) => title + ': ' + value)].join('\n');
    const company = String(values.get('company') || '').trim();
    message = body;
    // Real links, not scripted ones, so an iPhone hands them straight to WhatsApp or Mail.
    byWhatsApp.href = 'https://wa.me/2349061367007?text=' + encodeURIComponent(body);
    byEmail.href = 'mailto:meet.ayoleyi@gmail.com?subject=' + encodeURIComponent('Project enquiry: ' + (company || 'new project')) + '&body=' + encodeURIComponent(body);
  }

  function forward() {
    if (active === 2 || !validate(active)) return;
    if (active === 1) prepare();
    showStep(active + 1, true);
  }
  back.addEventListener('click', () => showStep(Math.max(active - 1, 0), true));
  form.addEventListener('submit', event => { event.preventDefault(); forward(); });
  byWhatsApp.addEventListener('click', () => { status.textContent = 'WhatsApp should open now. Press Send there.'; });
  byEmail.addEventListener('click', () => { status.textContent = 'Your email app should open now. Press Send there. If nothing opens, copy the message instead.'; });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message);
      status.textContent = 'Copied. Paste it into WhatsApp or an email to meet.ayoleyi@gmail.com.';
    } catch (_) {
      getSelection().selectAllChildren(byId('brief-review'));
      status.textContent = 'Your browser blocked copying, so we selected your answers. Press and hold them to copy.';
    }
  });
  showStep(0);
})();
