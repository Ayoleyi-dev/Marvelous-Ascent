// The parts every page shares: the head settings, the header with its menu, and the footer.
// Change them here, then run: node scripts/generate-services.mjs
export const SITE = 'https://ayoleyi-dev.github.io/Marvelous-Ascent/';
export const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
export const whatsapp = text => 'https://wa.me/2349061367007?text=' + encodeURIComponent(text).replace(/'/g, '%27');
const HELLO = 'Hello Marvelous Ascent, I found your website. My business is: ';

// The sizes keep the drawings small if a bad connection loses the stylesheet.
const logo = '<span class="brand-lockup__mark" aria-hidden="true"><svg viewBox="0 0 32 32" width="30" height="30" focusable="false"><rect width="32" height="32" rx="8"/><path d="M8.2 25V14.6L14.4 20.8L23.8 9.8V25"/></svg></span><span class="brand-lockup__name">Marvelous Ascent</span>';

// A page's route is its address after the site's own: 'work/diams/' is the file work/diams/index.html, and '' is the homepage.
// Folders like this keep .html out of the address.
export const fileOf = route => route + 'index.html';
export const up = route => '../'.repeat(route.split('/').length - 1);

// Hand-written pages. `active` marks the menu link; `bar: false` leaves out the WhatsApp button at the bottom of phones.
export const pages = [
  { route: '', active: 'home' },
  { route: 'online-presence/', active: 'online-presence', text: 'Hello Marvelous Ascent, I’d like help with my online presence. My business is: ' },
  { route: 'work/', active: 'work' },
  { route: 'work/getstudytools/', active: 'work' },
  { route: 'work/suprema/', active: 'work' },
  { route: 'work/sonofiam/', active: 'work' },
  { route: 'work/diams/', active: 'work' },
  { route: 'money-tracker/', active: 'demo', bar: false },
  { route: 'ayoleyi/', active: 'ceo', text: 'Hello Ayoleyi, someone sent me your page. My business is: ', button: 'Message me on WhatsApp' },
  { route: 'project-brief/', active: 'contact', bar: false },
  { route: 'privacy/', bar: false },
  { route: 'automated-lead-gen/' },
  { route: 'custom-bi-dashboards/' },
  { route: 'web-social-automation/' },
  { route: 'automated-document-processing/' }
];

// Pages that ended in .html until January 2027. Google and people's old messages still point there, and GitHub Pages
// can't redirect, so each old address keeps a tiny page that sends visitors on. New pages don't go in this list.
export const moved = [
  'online-presence', 'ayoleyi', 'money-tracker', 'services', 'work', 'project-brief', 'privacy',
  'automated-lead-gen', 'custom-bi-dashboards', 'web-social-automation', 'automated-document-processing',
  'work/getstudytools', 'work/suprema', 'work/sonofiam', 'work/diams',
  'services/data-analytics', 'services/workflow-automation', 'services/chat-bots', 'services/web-presence',
  'services/commerce-conversion', 'services/seo-visibility', 'services/advertising-optimisation', 'services/market-research'
];

// The page left at an old address. It keeps anything after ? or #, and the share picture for links already in chats.
export function movedPage(old, html) {
  const to = old.split('/').pop() + '/';
  const title = html.match(/<title>[^<]*<\/title>/)[0];
  const share = html.match(/<meta (?:name="description"|property="og:|name="twitter:)[^>]*>/g).join('\n');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>location.replace('${to}'+location.search+location.hash)</script>
<meta http-equiv="refresh" content="0; url=${to}">
${title}
<link rel="canonical" href="${SITE}${old}/">
${share}
</head>
<body><p>This page has moved. <a href="${to}">Open it here</a>.</p></body>
</html>
`;
}

export function head(p = '') {
  return `<!-- shared head: edit scripts/site-shell.mjs -->
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>try{var t=localStorage.getItem('ma_theme')}catch(e){}document.documentElement.setAttribute('data-theme',t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')</script>
<meta name="theme-color" content="#F9FAF9" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#090F0C" media="(prefers-color-scheme: dark)">
<meta name="format-detection" content="telephone=no">
<meta name="apple-mobile-web-app-title" content="Marvelous Ascent">
<link rel="icon" href="${p}favicon.ico" sizes="48x48">
<link rel="icon" href="${p}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${p}apple-touch-icon.png">
<link rel="manifest" href="${p}site.webmanifest">
<link rel="preload" href="${p}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<!-- end of shared head -->`;
}

export function header(p = '', active = '', text = HELLO) {
  const link = (label, url, key, extra = '') => `<a href="${p + url || './'}"${extra}${active === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<header class="ma-header" id="site-header"><div class="ma-container ma-header-inner">
 <a class="ma-logo brand-lockup" href="${p || './'}" aria-label="Marvelous Ascent home">${logo}</a>
 <button class="ma-menu-button" type="button" aria-expanded="false" aria-controls="ma-menu"><span class="ma-menu-icon" aria-hidden="true"></span><span class="ma-menu-label">Menu</span></button>
 <nav class="ma-main-nav" id="ma-menu" aria-label="Main menu">
  ${link('Home', '', 'home', ' class="ma-only-phone"')}
  ${link('Services', 'services/', 'services')}
  ${link('Online presence', 'online-presence/', 'online-presence')}
  ${link('Our work', 'work/', 'work')}
  ${link('Try a demo', 'money-tracker/', 'demo')}
  ${link('Meet our CEO', 'ayoleyi/', 'ceo')}
  <button class="ma-theme" type="button" aria-pressed="false"><span>Dark mode</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button>
  <a class="ma-button ma-wa" href="${whatsapp(text)}" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
 </nav>
</div></header>`;
}

export function footer(p = '', { text = HELLO, bar = true, button = 'Message us on WhatsApp' } = {}) {
  return `<footer class="ma-footer"><div class="ma-container ma-footer-content">
 <div><a href="${p || './'}" class="ma-logo brand-lockup">${logo}</a><p>Websites, chat bots and clear records for businesses, looked after for you. Based in Lagos.</p><div class="ma-footer-contact"><a href="https://wa.me/2349061367007" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="tel:+2349061367007">Call 0906 136 7007</a><a href="mailto:meet.ayoleyi@gmail.com">Email us</a></div></div>
 <div class="ma-footer-links"><a href="${p}services/">Services</a><a href="${p}online-presence/">Online presence</a><a href="${p}work/">Our work</a><a href="${p}money-tracker/">Money tracker demo</a><a href="${p}ayoleyi/">Meet our CEO</a><a href="${p}project-brief/">Start a project</a><a href="${p}privacy/">Privacy</a></div>
</div><div class="ma-container ma-copyright">© 2026 Marvelous Ascent</div>${bar ? `
<div class="ma-bar"><a class="ma-button ma-wa" href="${whatsapp(text)}" target="_blank" rel="noopener noreferrer">${button}</a></div>` : ''}
</footer>`;
}

// Puts the shared parts into a hand-written page and leaves the rest of it alone.
export function stamp(html, page) {
  const p = up(page.route);
  const swap = (source, pattern, value, name) => {
    if (!pattern.test(source)) throw new Error(`${fileOf(page.route)} has no ${name}`);
    return source.replace(pattern, () => value);
  };
  let out = html.replace(/\r\n/g, '\n');
  out = swap(out, /<!-- shared head[\s\S]*?<!-- end of shared head -->/, head(p), 'shared head');
  out = swap(out, /<header class="ma-header"[\s\S]*?<\/header>/, header(p, page.active, page.text), 'header');
  out = swap(out, /<footer class="ma-footer"[\s\S]*?<\/footer>/, footer(p, page), 'footer');
  return out.replace(/<body class="([^"]*)"/, (_, names) => {
    const kept = names.split(/\s+/).filter(name => name && name !== 'ma-has-bar');
    return `<body class="${[...kept, ...(page.bar === false ? [] : ['ma-has-bar'])].join(' ')}"`;
  });
}
