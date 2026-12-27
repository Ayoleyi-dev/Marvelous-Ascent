// The four small demos. Nothing typed here is sent or saved, and typed words are only ever added as text.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  // On a phone the result is below the form, so take people to it.
  const showResult = () => {
    if (window.innerWidth < 860) $('demo-results').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };
  const words = (input, fallback) => input.value.trim() || fallback;

  // New enquiries: one form, three things that happen.
  const enquiry = $('enquiry-form');
  if (enquiry) enquiry.addEventListener('submit', event => {
    event.preventDefault();
    const name = words($('enquiry-name'), 'Halima');
    const wants = words($('enquiry-wants'), '50 small chops for Saturday');
    $('row-name').textContent = name;
    $('row-wants').textContent = wants;
    $('alert-text').textContent = 'New enquiry from ' + name + ': ' + wants;
    $('reply-text').textContent = 'Hello ' + name + ', thank you for your message. We’ve got your request: ' + wants + '. We’ll confirm the price with you shortly.';
    $('demo-status').textContent = 'Done. This is what would happen with your enquiry.';
    showResult();
  });

  // Business records: the notes, or the clear page.
  document.querySelectorAll('[data-show]').forEach((button, i, all) => button.addEventListener('click', () => {
    all.forEach(other => {
      const on = other === button;
      other.setAttribute('aria-pressed', String(on));
      $(other.dataset.show).hidden = !on;
    });
  }));

  // Post once: the same news in three places, as it is typed.
  const news = $('news-text');
  if (news) news.addEventListener('input', () => {
    document.querySelectorAll('[data-news]').forEach(el => { el.textContent = words(news, 'Your news will show here.'); });
  });

  // Read a document: a messy page, then the tidy version.
  const picker = $('doc-choice');
  if (picker) {
    const show = read => {
      ['invoice', 'orders'].forEach(name => {
        $('paper-' + name).hidden = name !== picker.value;
        $('table-' + name).hidden = !read || name !== picker.value;
      });
      $('doc-empty').hidden = read;
      $('doc-status').textContent = read ? 'Done. One thing needs a person to check it.' : '';
    };
    picker.addEventListener('change', () => show(false));
    $('doc-read').addEventListener('click', () => { show(true); showResult(); });
    show(false);
  }
})();
