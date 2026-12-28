/* On every page: the menu, light and dark, and the WhatsApp button at the bottom of a phone. */
(() => {
  'use strict';
  const root = document.documentElement;

  // iPhones before iOS 14 (5s, 6, and others never updated) lack this, and the page scripts that run after this one use it.
  if (!Element.prototype.replaceChildren) {
    Element.prototype.replaceChildren = function (...inside) {
      while (this.lastChild) this.removeChild(this.lastChild);
      this.append(...inside);
    };
  }
  // They can't show WebP pictures either, so swap in the JPG copy that sits beside each one.
  const useJpg = image => { if (/\.webp$/.test(image.src)) image.src = image.src.replace(/\.webp$/, '.jpg'); };
  document.addEventListener('error', event => { if (event.target.tagName === 'IMG') useJpg(event.target); }, true);
  document.querySelectorAll('img').forEach(image => { if (image.complete && image.currentSrc && !image.naturalWidth) useJpg(image); });

  // Light and dark. The first choice follows the device; the page's <head> sets it before anything is drawn.
  const toggle = document.querySelector('.ma-theme');
  const bars = document.querySelectorAll('meta[name="theme-color"]');
  const device = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem('ma_theme'); } catch (_) { return null; } };
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    // Colours the browser's own bar on iPhone and Android to match the page.
    bars.forEach(bar => bar.setAttribute('content', theme === 'dark' ? '#090F0C' : '#F9FAF9'));
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  if (toggle) toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('ma_theme', next); } catch (_) { /* Private browsing: the choice lasts for this page. */ }
  });
  const follow = event => { if (!saved()) apply(event.matches ? 'dark' : 'light'); };
  if (device.addEventListener) device.addEventListener('change', follow);

  // The menu on phones and tablets
  const button = document.querySelector('.ma-menu-button');
  const menu = document.getElementById('ma-menu');
  if (button && menu) {
    const set = open => {
      menu.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.querySelector('.ma-menu-label').textContent = open ? 'Close' : 'Menu';
    };
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';
    button.addEventListener('click', () => set(!isOpen()));
    menu.addEventListener('click', event => { if (event.target.closest('a')) set(false); });
    document.addEventListener('click', event => { if (isOpen() && !event.target.closest('.ma-header')) set(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) { set(false); button.focus(); }
    });
    // Tabbing past the last link closes the menu, so it never covers what has the focus.
    document.addEventListener('focusin', event => { if (isOpen() && !event.target.closest('.ma-header')) set(false); });
    // Coming back with an iPhone's back swipe restores the page as it was left, menu included.
    addEventListener('pageshow', event => { if (event.persisted) set(false); });
  }

  // The bottom button shows only while no other WhatsApp button is on screen, and never over the keyboard.
  const bar = document.querySelector('.ma-bar');
  if (bar && 'IntersectionObserver' in window) {
    const seen = new Set();
    const show = () => {
      const typing = document.activeElement && document.activeElement.matches('input,select,textarea');
      const visible = seen.size === 0 && scrollY > 200 && !typing;
      bar.classList.toggle('is-visible', visible);
    };
    const watch = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target));
      show();
    });
    document.querySelectorAll('main a[href*="wa.me"], [data-hide-bar]').forEach(element => watch.observe(element));
    addEventListener('scroll', show, { passive: true });
    document.addEventListener('focusin', show);
    document.addEventListener('focusout', () => setTimeout(show, 0));
  }

  // Parts of the page settle into place just before you reach them, so nothing you are reading looks faded.
  // Only on computers: a slow phone can scroll faster than it draws, and would show empty gaps.
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || !matchMedia('(hover: hover) and (min-width: 760px)').matches || !('IntersectionObserver' in window)) return;
  const parts = 'main h2,.offer,.home-work li,.showcase-preview,.warm-ceo,.home-form,.ma-service,.ma-demos li,.ma-steps li,.ma-says li,.ma-evidence figure,.ay-chat li,.ay-work li,.warm-case,.warm-figure,.op-questions>div,.op-three>div,.op-monthly';
  const working = '.demo,.mt-grid,.warm-intake-card';
  const waiting = [];
  const rise = new IntersectionObserver(entries => {
    const seen = entries.filter(entry => entry.isIntersecting);
    seen.forEach((entry, i) => {
      const part = entry.target;
      // A fast flick can jump past a part, so show everything above this one too.
      waiting.splice(0, waiting.indexOf(part) + 1).forEach(passed => {
        rise.unobserve(passed);
        if (passed !== part && !seen.some(other => other.target === passed)) passed.classList.remove('is-waiting');
      });
      if (!part.classList.contains('is-waiting')) return;
      part.style.setProperty('--wait', Math.min(i, 3) * 40 + 'ms');
      part.classList.add('is-arriving');
      part.classList.remove('is-waiting');
      setTimeout(() => { part.classList.remove('is-arriving'); part.style.removeProperty('--wait'); }, 500);
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });
  document.querySelectorAll(parts).forEach(part => {
    // Leave alone anything already on screen, anything inside a part that moves, and anything people type in.
    if (part.closest(working) || part.parentElement.closest(parts) || part.getBoundingClientRect().top < innerHeight) return;
    part.classList.add('is-waiting');
    waiting.push(part);
    rise.observe(part);
  });
  // Opening a page part-way down (a #link, a refresh, the back button) never leaves anything above or on screen hidden.
  const catchUp = () => {
    for (let i = waiting.length - 1; i >= 0; i -= 1) {
      if (waiting[i].getBoundingClientRect().top >= innerHeight) continue;
      rise.unobserve(waiting[i]);
      waiting.splice(i, 1)[0].classList.remove('is-waiting');
    }
  };
  addEventListener('load', catchUp);
  addEventListener('pageshow', catchUp);
  const showAll = () => { rise.disconnect(); waiting.splice(0).forEach(part => part.classList.remove('is-waiting')); };
  if (calm.addEventListener) calm.addEventListener('change', showAll);
  // Moving by keyboard: whatever has the focus is always visible.
  document.addEventListener('focusin', event => {
    const part = event.target.closest('.is-waiting');
    if (part) part.classList.remove('is-waiting');
  });
})();
