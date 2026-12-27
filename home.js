/* The home page: the "Which one sounds like you?" picker, the message form and the email sign-up. */
(() => {
  'use strict';
  const NUMBER = '2349061367007';
  const EMAIL = 'meet.ayoleyi@gmail.com';
  const SUBSCRIBE_WEBHOOK = 'https://hook.eu1.make.com/9dwcriyxkyo8e27i8dg9cgzd3a4lfgac';
  const whatsapp = text => 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(text);
  const byId = id => document.getElementById(id);

  // Each choice shows what we'd do, where to see it, and the exact message it would send.
  const answers = {
    online: ['We’ll build you a website, put you on Google and Google Maps, and keep it all running.',
      'online-presence.html', 'See a sample monthly report', 'Hello Marvelous Ascent. People can’t find my business online. Can you help?'],
    replies: ['We’ll set up a bot that replies on WhatsApp and other apps, and passes hard questions to you.',
      'services/chat-bots.html', 'See what the bot does', 'Hello Marvelous Ascent. I answer the same customer questions all day. Can you help?'],
    money: ['We’ll set up one record of every sale and expense, so you can see who owes you.',
      'money-tracker.html', 'Try the money tracker', 'Hello Marvelous Ascent. I can’t tell where my business money goes. Can you help?'],
    admin: ['We’ll connect your forms, spreadsheets and messages, so routine steps take less time.',
      'services/workflow-automation.html', 'See how it works', 'Hello Marvelous Ascent. We do a lot of our work by hand. Can you help?'],
    other: ['Tell us in your own words. We’ll say whether we can help, and what we’d do first.',
      'services.html', 'See everything we do', 'Hello Marvelous Ascent. What I need help with is: ']
  };
  const picker = byId('picker');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const still = calm.matches;
  // Runs an element's entrance again.
  const replay = (element, name) => { element.classList.remove(name); void element.offsetWidth; element.classList.add(name); };

  // The headline makes three promises. The highlight moves through them twice, then stays on the one that fits the picker.
  const lines = [...document.querySelectorAll('.warm-headline-line')];
  const promise = { online: [0], replies: [1], money: [2], admin: [1, 2], other: [0, 1, 2] };
  const light = which => lines.forEach((line, i) => line.classList.toggle('is-lit', which.includes(i)));
  let turn = 0;
  const tour = still || !lines.length ? 0 : setInterval(() => {
    turn += 1;
    light([turn % lines.length]);
    if (turn === lines.length * 2) clearInterval(tour);
  }, 2400);
  if (calm.addEventListener) calm.addEventListener('change', () => clearInterval(tour));
  if (picker) picker.addEventListener('click', event => {
    const chosen = event.target.closest('[data-pick]');
    if (!chosen) return;
    const [reply, href, label, message] = answers[chosen.dataset.pick];
    picker.querySelectorAll('[data-pick]').forEach(button => button.setAttribute('aria-pressed', String(button === chosen)));
    byId('pick-reply').textContent = reply;
    byId('pick-link').textContent = label;
    byId('pick-link').href = href;
    byId('pick-message').textContent = message.trim();
    byId('pick-send').href = whatsapp(message);
    replay(byId('pick-message'), 'is-new');
    replay(picker.querySelector('.pick-answer'), 'is-new');
    clearInterval(tour);
    light(promise[chosen.dataset.pick]);
  });

  // The sample chat opens with the first question and answer already there. The follow-up plays once, when you reach it.
  const chat = byId('live-chat');
  if (chat && !still && 'IntersectionObserver' in window) {
    chat.classList.add('is-ready');
    const watch = new IntersectionObserver(entries => {
      const { boundingClientRect, intersectionRatio } = entries[entries.length - 1];
      // Coming up from further down the page, you meet the end of the chat first, so it is simply whole.
      const past = boundingClientRect.top < 0;
      if (!past && intersectionRatio < 0.5) return;
      watch.disconnect();
      chat.classList.remove('is-ready');
      if (!past) chat.classList.add('is-playing');
    }, { threshold: [0, 0.5] });
    watch.observe(chat);
    if (calm.addEventListener) calm.addEventListener('change', () => { watch.disconnect(); chat.classList.remove('is-ready', 'is-playing'); });
  }

  // Nothing is sent from here: it opens WhatsApp or the email app with the message written.
  const contact = byId('contact-form');
  let way = 'whatsapp';
  // Older iPhones don't say which button was pressed, so remember it here.
  if (contact) contact.querySelectorAll('button[type="submit"]').forEach(button => button.addEventListener('click', () => { way = button.value; }));
  if (contact) contact.addEventListener('submit', event => {
    event.preventDefault();
    const status = byId('contact-status');
    const email = (event.submitter ? event.submitter.value : way) === 'email';
    way = 'whatsapp';
    // Spaces alone don't count as an answer.
    const empty = ['c-name', 'c-msg'].map(byId).find(field => !field.value.trim());
    if (empty) {
      status.textContent = empty.id === 'c-name' ? 'Please type your name.' : 'Please tell us what your business needs.';
      empty.focus({ preventScroll: true });
      empty.closest('.ma-field').scrollIntoView({ block: 'center' });
      return;
    }
    const text = 'Hello Marvelous Ascent, my name is ' + byId('c-name').value.trim() + '.\n\n' + byId('c-msg').value.trim();
    const address = email
      ? 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('A message from your website') + '&body=' + encodeURIComponent(text)
      : whatsapp(text);
    // Some apps' built-in browsers block the jump, so leave a real link to tap.
    const link = document.createElement('a');
    link.className = 'ma-link';
    link.href = address;
    link.textContent = email ? 'tap here to open your email' : 'tap here to open WhatsApp';
    status.replaceChildren((email ? 'Your email app' : 'WhatsApp') + ' should open now. Press Send there. If nothing opens, ', link, '.');
    location.href = address;
  });

  const subscribe = byId('subscribe-form');
  if (subscribe) subscribe.addEventListener('submit', async event => {
    event.preventDefault();
    const button = subscribe.querySelector('button');
    const status = byId('subscribe-status');
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 15000);
    button.disabled = true;
    status.textContent = 'Signing you up…';
    try {
      const reply = await fetch(SUBSCRIBE_WEBHOOK, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: byId('sub-email').value }), signal: stop.signal
      });
      if (!reply.ok) throw new Error(String(reply.status));
      subscribe.reset();
      status.textContent = 'Thank you. We got your email address.';
    } catch (_) {
      status.textContent = 'That didn’t go through. Check your connection and try again, or email ' + EMAIL + '.';
    }
    clearTimeout(timer);
    button.disabled = false;
  });
})();
