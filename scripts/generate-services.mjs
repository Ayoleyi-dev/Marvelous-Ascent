// Builds the service pages and sitemap from data/services.json, and puts the shared header, menu and footer
// (scripts/site-shell.mjs) into the hand-written pages. Also writes the pages left at the old .html addresses.
// Add --check to compare without writing.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { SITE, esc, whatsapp, head, header, footer, pages, stamp, fileOf, up, moved, movedPage } from './site-shell.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'data/services.json'), 'utf8'));
assert.ok(Array.isArray(data) && data.length === 8, 'Expected eight curated service families');
assert.equal(new Set(data.map(x => x.slug)).size, data.length, 'Slugs must be unique');

const waButton = (text, label, outline) => `<a class="ma-button${outline ? ' ma-button--outline' : ''} ma-wa" href="${whatsapp(text)}" target="_blank" rel="noopener noreferrer">${label}</a>`;

function siteShell({ title, description, route, body, text }) {
  const p = up(route);
  const canonical = SITE + route;
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
${head(p)}
<meta name="description" content="${esc(description)}">
<title>${esc(title)} | Marvelous Ascent</title>
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)} | Marvelous Ascent">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}img/share-emerald.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Marvelous Ascent: websites, chat bots and clear records for your business"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${p}brand.css"><link rel="stylesheet" href="${p}services.css">
<script src="${p}site-navigation.js" defer></script>
<script src="${p}analytics.js" defer></script>
</head>
<body class="ma-services ma-has-bar">
<a class="ma-skip" href="#main">Skip to content</a>
${header(p, 'services', text)}
<main id="main" tabindex="-1">${body}</main>
${footer(p, { text })}
</body>
</html>
`;
}

const steps = items => `<ol class="ma-steps">${items.map(([name, words]) => `<li><strong>${esc(name)}</strong><p>${esc(words)}</p></li>`).join('')}</ol>`;

function renderHub(data) {
  const icons = {
    'data-analytics': 'M4 20v-8M10 20V5M16 20v-6M3 20h18M21 20V9',
    'workflow-automation': 'M4 9.500a8 8 0 0 1 14-3l2 2M20 4v4.500h-4.500M20 14.500a8 8 0 0 1-14 3l-2-2M4 20v-4.500h4.5',
    'chat-bots': 'M21 12a8.5 8.5 0 0 1-12.3 7.600L3.5 21l1.5-4.800A8.5 8.5 0 1 1 21 12zM8.5 12h.01M12.5 12h.01M16.5 12h.01',
    'web-presence': 'M3 5h18v14H3zM3 9.500h18M6 7.300h.01M9 7.300h.01',
    'commerce-conversion': 'M3 4h2.200l2.4 11h10.200L20.5 8H6.200M9 20h.01M16.5 20h.01',
    'seo-visibility': 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.3 15.300L21 21',
    'advertising-optimisation': 'M4 9.500v5h3.500l8.5 4v-13l-8.5 4zM19 9a4.5 4.5 0 0 1 0 6M8 14.500l1 5h2.5',
    'market-research': 'M6 4.500h12V21H6zM9.5 3h5v3h-5zM9.3 13l2 2 3.6-4'
  };
  const row = s => `<li><a class="ma-service" href="${esc(s.slug)}/"><svg class="ma-service-icon" viewBox="0 0 24 24" width="46" height="46" aria-hidden="true"><path d="${icons[s.slug]}"/></svg><h3>${esc(s.plain)}</h3><p>${esc(s.summary)}</p><span class="ma-service-name">${esc(s.title)}</span></a></li>`;
  const ready = data.filter(s => s.status === 'Available to scope');
  const pilot = data.filter(s => s.status !== 'Available to scope');
  const hello = 'Hello Marvelous Ascent, I looked at your services. What I need help with is: ';
  return siteShell({ title: 'Our Services', description: 'What Marvelous Ascent does for businesses: websites, Google, chat bots, money records, automation, online selling, adverts and research, in plain words.', route: 'services/', text: hello, body: `
<section class="ma-hero"><div class="ma-container">
 <h1>What do you <span class="lit">need help with?</span></h1>
 <p class="ma-lead">Pick the one that sounds like your business. If you’re not sure, send us a message and we’ll point you to the right one.</p>
 <div class="ma-actions">${waButton(hello, 'Message us on WhatsApp')}<a class="ma-button ma-button--outline" href="../work/">See our work</a></div>
</div></section>
<section class="ma-section ma-section--first" aria-labelledby="catalogue-title"><div class="ma-container">
 <h2 class="sr-only" id="catalogue-title">Our services</h2>
 <ul class="ma-service-list">${ready.map(row).join('\n')}</ul>
 <div class="ma-pilot"><h2>These start with a small trial</h2><p>We test the idea on a small scale first, so you can see whether it works before you pay for more.</p>
 <ul class="ma-service-list">${pilot.map(row).join('\n')}</ul></div>
</div></section>
<section class="ma-section ma-section--first" id="demos"><div class="ma-container">
 <h2>Try one now</h2>
 <p>Five small demos you can use on this site. They use made-up businesses, and nothing you type is sent or saved.</p>
 <ul class="ma-demos">
  <li><a href="../money-tracker/"><strong>Money tracker</strong><span>Add a sale and see who owes the shop</span></a></li>
  <li><a href="../automated-lead-gen/"><strong>New enquiries</strong><span>Send a test order and see what the owner gets</span></a></li>
  <li><a href="../custom-bi-dashboards/"><strong>Business records</strong><span>Turn a week of notes into one clear page</span></a></li>
  <li><a href="../web-social-automation/"><strong>Post once</strong><span>Write your news and see it in three places</span></a></li>
  <li><a href="../automated-document-processing/"><strong>Read a document</strong><span>Turn a messy invoice into a tidy table</span></a></li>
 </ul>
</div></section>
<section class="ma-section ma-section--soft"><div class="ma-container ma-handover">
 <div><h2>Rather hand it all over?</h2><p>We can run your whole online presence: website, Google Search, Google Maps, business email and a monthly report.</p></div><a class="ma-button" href="../online-presence/">See what we handle</a>
</div></section>
<section class="ma-section"><div class="ma-container">
 <h2>How it goes</h2>
 ${steps([['You tell us the problem', 'What you use now, what’s slowing you down and when you need it.'], ['We send a plan and a price', 'It’s in writing, and it says what you get and what we need from you.'], ['We build it and show you', 'We test it, teach you how to use it, and hand it over or keep running it.']])}
</div></section>
<section class="ma-cta"><div class="ma-container"><h2>Not sure which one you need?</h2><p>Tell us what’s bothering you, in your own words. You don’t need to know the technical name.</p><div class="ma-actions">${waButton(hello, 'Message us on WhatsApp')}<a class="ma-button ma-button--outline" href="../project-brief/">Fill in a short form</a></div></div></section>` });
}

// A picture of the example, for services that have one. It opens full size, because its text is small on a phone.
const picture = i => i ? `<figure><a class="ma-shot" href="${esc(i.src)}" target="_blank" rel="noopener noreferrer"><img src="${esc(i.src)}" width="${i.width}" height="${i.height}" loading="lazy" decoding="async" alt="${esc(i.alt)}"></a><figcaption>${esc(i.caption)}</figcaption></figure>` : '';

function renderService(s, data) {
  const bullets = items => items.map(x => `<li>${esc(x)}</li>`).join('');
  const faqs = s.faqs.map(([q, a]) => `<details class="ma-faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  const away = s.evidence.href.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : '';
  const related = data.filter(x => x.slug !== s.slug).slice(0, 3).map(x => `<li><a href="../${esc(x.slug)}/">${esc(x.plain)}</a></li>`).join('');
  const hello = `Hello Marvelous Ascent, I’d like to ask about ${s.title}. My business is: `;
  const example = !s.evidence.href.includes('#contact');
  const trial = s.status !== 'Available to scope';
  return siteShell({ title: s.title, description: s.summary, route: `services/${s.slug}/`, text: hello, body: `
<section class="ma-hero"><div class="ma-container">
 <nav aria-label="Breadcrumb" class="ma-breadcrumb"><a href="../">Services</a><span aria-hidden="true">/</span><span aria-current="page">${esc(s.title)}</span></nav>
 <h1>${esc(s.plain).replace(esc(s.glow), words => `<span class="lit">${words}</span>`)}</h1>
 <p class="ma-lead">${esc(s.summary)}</p>
 <div class="ma-actions">${waButton(hello, 'Ask about this on WhatsApp')}<a class="ma-button ma-button--outline" href="${example ? '#example">See an example' : '#how">See how it goes'}</a></div>
</div></section>
<section class="ma-section ma-section--first"><div class="ma-container ma-split">
 <div><h2>Does this sound like you?</h2><ul class="ma-says">${bullets(s.symptoms)}</ul></div>
 <div><h2>What you get</h2><ul class="ma-check-list">${bullets(s.includes)}</ul></div>
</div></section>
<section class="ma-section ma-section--soft" id="example"><div class="ma-container ma-evidence">
 <div><h2>${esc(s.evidence.title)}</h2><p class="ma-evidence-type">${esc(s.evidence.type)}</p><p>${esc(s.evidence.description)}</p><a class="ma-button ma-button--outline" href="${esc(s.evidence.href)}"${away}>${esc(s.evidence.action || 'Take a look')}</a></div>${picture(s.evidence.image)}
</div></section>
<section class="ma-section" id="how"><div class="ma-container">
 <h2>How it goes</h2>
 ${steps(s.steps)}
 <dl class="ma-facts"><div><dt>Price</dt><dd>You get a written quote before you agree to anything.</dd></div><div><dt>Time</dt><dd>We give you dates once we’ve seen how much work it is.</dd></div><div><dt>Who it suits</dt><dd>${esc(s.audience)}.${trial ? ' It starts with a small trial.' : ''}</dd></div><div><dt>Tools we use</dt><dd>${esc(s.tools)}.</dd></div></dl>
</div></section>
<section class="ma-section ma-section--soft"><div class="ma-container ma-split">
 <h2>Questions people ask</h2>
 <div>${faqs}</div>
</div></section>
<section class="ma-cta"><div class="ma-container"><h2>Want this for your business?</h2><p>Tell us what you use now and what isn’t working. We’ll say whether we can help.</p><div class="ma-actions">${waButton(hello, 'Ask about this on WhatsApp')}<a class="ma-button ma-button--outline" href="../../project-brief/">Fill in a short form</a></div>
 <div class="ma-related"><h3>Other things we do</h3><ul>${related}<li><a href="../">All services</a></li></ul></div></div></section>` });
}

function renderSitemap(data) {
  const urls = ['', 'online-presence/', 'ayoleyi/', 'money-tracker/', 'services/', 'work/', 'work/getstudytools/', 'work/suprema/', 'work/sonofiam/', 'work/diams/', 'project-brief/', 'privacy/', 'automated-lead-gen/', 'custom-bi-dashboards/', 'web-social-automation/', 'automated-document-processing/', ...data.map(s => 'services/' + s.slug + '/')];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(x => `  <url><loc>${SITE + x}</loc></url>`).join('\n')}\n</urlset>\n`;
}

const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const output = { 'services/index.html': renderHub(data), 'sitemap.xml': renderSitemap(data) };
for (const s of data) output[`services/${s.slug}/index.html`] = renderService(s, data);
for (const page of pages) output[fileOf(page.route)] = stamp(read(fileOf(page.route)), page);
for (const old of moved) output[old + '.html'] = movedPage(old, output[old + '/index.html']);
const check = process.argv.includes('--check');
for (const [file, content] of Object.entries(output)) {
  const dest = path.join(root, file);
  if (check) {
    assert.ok(fs.existsSync(dest), `Generated file missing: ${file}`);
    assert.ok(read(file) === content, `Out of date: ${file}. Run node scripts/generate-services.mjs`);
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content, 'utf8');
  }
}
console.log(`${check ? 'Verified' : 'Wrote'} ${Object.keys(output).length} files: services, sitemap, old addresses and the shared header and footer`);
