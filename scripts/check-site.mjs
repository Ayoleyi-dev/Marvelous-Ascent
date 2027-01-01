// Dependency-free checks for the public site, routes and proof-first claims.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, fileOf, moved } from './site-shell.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root,'data/services.json'),'utf8'));
// Each page by its address after the site's own. '' is the homepage.
const pages = [
  '', 'online-presence/', 'ayoleyi/', 'money-tracker/', 'privacy/', 'services/', 'work/', 'work/sonofiam/',
  'work/getstudytools/', 'work/suprema/',
  'work/diams/', 'project-brief/',
  'automated-lead-gen/', 'custom-bi-dashboards/',
  'web-social-automation/', 'automated-document-processing/',
  ...data.map(s => 'services/'+s.slug+'/')
];
const readFile = (file) => fs.readFileSync(path.join(root,file), 'utf8');
const read = (name) => readFile(pages.includes(name) ? fileOf(name) : name);
const seen = new Set();

for (const page of pages) {
  assert.ok(fs.existsSync(path.join(root,fileOf(page))), 'Missing page: '+fileOf(page));
  const html = read(page);
  const lower = html.toLowerCase();
  assert.match(html,/<html lang="en"/, 'Language missing: '+page);
  assert.match(lower, /<h1\b/, 'Heading missing: '+page);
  assert.match(html,/<meta name="description"/, 'Description missing: '+page);
  assert.match(html, /href="(?:\.\.\/)*brand\.css"/, 'Brand stylesheet missing: '+page);
  assert.match(html, /<link rel="icon" href="(?:\.\.\/)*favicon\.svg"/, 'Tab icon missing: '+page);
  assert.match(html, /<script src="(?:\.\.\/)*analytics\.js" defer>/, 'Visit counting missing: '+page);
  const picture = html.match(/property="og:image" content="https:\/\/ayoleyi-dev\.github\.io\/Marvelous-Ascent\/([^"]+)"/);
  assert.ok(picture && fs.existsSync(path.join(root,picture[1])), 'Share picture missing: '+page);
  assert.ok(html.includes('<link rel="canonical" href="'+SITE+page+'">'), 'Wrong canonical address: '+page);
  const shared = html.match(/property="og:url" content="([^"]+)"/);
  assert.ok(!shared || shared[1]===SITE+page, 'Wrong share address: '+page);
  const title = html.match(/<title>([^<]+)<\/title>/i);
  assert.ok(title && title[1].trim(), 'Title missing: '+page);
  assert.ok(!seen.has(title[1]), 'Duplicate title: '+title[1]);
  seen.add(title[1]);
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(url)) continue;
    const [rel, fragment] = url.split('#');
    const local = decodeURIComponent((rel||'').split('?')[0]);
    assert.doesNotMatch(local, /\.html$/, 'Addresses end in / here, not .html. In '+page+': '+url);
    const place = path.resolve(root,page,local||'.');
    assert.ok(place===root||place.startsWith(root+path.sep), 'Bad relative path: '+url);
    // A folder's address opens the index.html inside it, and needs the / or its own links point to the wrong place.
    const folder = fs.existsSync(place) && fs.statSync(place).isDirectory();
    if (local && folder) assert.ok(local.endsWith('/'), 'Missing / at the end in '+page+': '+url);
    const dest = folder ? path.join(place,'index.html') : place;
    if (local) assert.ok(fs.existsSync(dest), 'Broken link/asset in '+page+': '+url);
    if (fragment && (!local || dest.endsWith('.html'))) {
      const target = local ? fs.readFileSync(dest, 'utf8') : html;
      const id = decodeURIComponent(fragment);
      assert.ok(target.includes('id="'+id+'"'), 'Broken anchor in '+page+': '+url);
    }
  }
}
const showcaseJs = read('showcase.js');
assert.match(showcaseJs, /reporting:|reporting :/, 'Reporting scenario required');
assert.match(showcaseJs, /automation:|automation :/, 'Automation scenario required');
assert.match(showcaseJs, /web:|web :/, 'Website scenario required');
assert.doesNotMatch(showcaseJs, /fetch\(/, 'Showcase must work without a network');
const brandCss = read('brand.css');
assert.match(brandCss, /:root\{[\s\S]*--plate:/, 'Light colours required');
assert.match(brandCss, /\[data-theme="dark"\]\{[\s\S]*--plate:/, 'Dark colours required');
assert.match(brandCss, /safe-area-inset-bottom/, 'Pages must clear the iPhone home bar');
assert.doesNotMatch(read('showcase.css'), /#[0-9a-f]{3,8}\b/i, 'Showcase must use the shared light and dark colours');
/* Prevent regressions in logo consistency and above-the-fold hero sizing. */
const mark = /<span class="brand-lockup__mark" aria-hidden="true"><svg viewBox="0 0 32 32"[^>]*>(?:<rect[^>]*\/>|<path[^>]*\/>)+<\/svg><\/span><span class="brand-lockup__name">Marvelous Ascent<\/span>/g;
for (const page of pages) {
  const html = read(page);
  const lockups = html.match(/class="(?:logo|ma-logo) brand-lockup"/g) || [];
  assert.equal(lockups.length, 2, 'Header and footer need matching logos: '+page);
  const marks = html.match(mark) || [];
  assert.equal(marks.length, 2, 'Logo markup must match on '+page);
  assert.equal(new Set(marks).size, 1, 'Header and footer logos differ on '+page);
  assert.doesNotMatch(html, /\[MA\]/, 'The old [MA] logo remains on '+page);
  assert.doesNotMatch(html, /class="logo-bracket"|class="ma-monogram"/, 'Legacy logo styling remains on '+page);
}
assert.match(read('scripts/site-shell.mjs'), /brand-lockup__mark/, 'Generated pages must use the same logo');
const markPath = read('favicon.svg').match(/ d="([^"]+)"/)[1];
assert.ok(read('scripts/site-shell.mjs').includes(markPath), 'The tab icon and the logo must be the same drawing');
/* One emerald accent. Royal blue, neon green and glows were retired in December 2026. */
for (const file of ['brand.css','welcome.css','services.css','showcase.css','online-presence.css','ayoleyi.css','money-tracker.css','demos.css','scripts/site-shell.mjs','site-navigation.js','favicon.svg']) {
  assert.doesNotMatch(read(file), /#(?:1D4ED8|2563EB|0E74C9|82C2FF|2BFF88|00E56B|00FF7F|00FF66)\b|--blue|conic-gradient/i, 'Retired colour in '+file);
}
const welcomeCss = read('welcome.css');
assert.ok(welcomeCss.includes('.warm-home .warm-headline{font-size:clamp(2.15rem,2.9vw,2.75rem)'), 'Compact responsive hero typography is required');
const home = read('');
assert.match(home, /id="showcase"/, 'Interactive showcase section required');
assert.match(home, /SAMPLE DATA/, 'Showcase must label sample data');
assert.match(home, /Let’s make work feel lighter/, 'Warm welcome headline missing');
assert.match(home, /class="warm-headline-line"/, "Hero needs separate readable lines");
assert.match(home, /href="work\/diams\/"/, 'DIAMS case study missing');
assert.match(home, /href="work\/sonofiam\/"/, 'SonofIAM case study missing');
assert.match(home, /href="project-brief\/"/, 'Project intake link missing');
assert.match(home, /SAMPLE DATA/, 'Demo must be labelled sample data');
assert.doesNotMatch(home, /Metro Health Clinic|Nordic Retail Co\.|Premier Properties/, 'Fictional testimonials must not appear');
assert.match(home, /href="work\/getstudytools\/"/, 'GetStudyTools case study missing');
assert.match(home, /href="work\/suprema\/"/, 'Suprema case study missing');
for (const page of ['', 'work/', 'work/suprema/']) {
  assert.match(read(page), /no real money moves/, 'Suprema must be described as a demo on '+page);
}
assert.match(read('work/suprema/'), /creativecommons\.org\/licenses\/by-sa\/4\.0/, 'Photo credits required for the Suprema screenshots');
/* The online presence offer: keep the sample labelled, and promise no rankings. */
const presence = read('online-presence/');
assert.match(presence, /<span class="op-sample">Sample<\/span>/, 'The sample report must be labelled');
assert.match(presence, /The bakery and its numbers are made up/, 'The sample report must say its numbers are made up');
assert.match(presence, /Nobody can promise that/, 'Google ranking promise must stay ruled out');
assert.match(presence, /What this doesn’t include/, 'Limits of the offer missing');
assert.match(showcaseJs, /The bakery and its numbers are made up/, 'Homepage report example must say it is made up');
assert.match(home, /href="online-presence\/"/, 'Homepage must link to the online presence page');
/* The page to forward: both buttons must send the same words, and the demo must be called a demo. */
const meet = read('ayoleyi/');
const forwarded = meet.match(/id="message">([\s\S]+?)<\/p>/)[1].replace(/<[^>]+>/g,'').replace(/\r\n/g,'\n');
const forwardLink = meet.match(/id="forward" href="https:\/\/wa\.me\/\?text=([^"]+)"/)[1];
assert.equal(decodeURIComponent(forwardLink), forwarded, 'The Forward button must send the message shown on the CEO page');
assert.match(meet, /no real money moves/, 'Suprema must be described as a demo on the CEO page');
assert.match(meet, /These are examples, not real chats/, 'The example chat must be labelled');
assert.match(home, /id="ceo-title">Meet our CEO/, 'The homepage must introduce the CEO');
for (const page of pages.filter(p => p !== 'ayoleyi/' && read(p).includes('class="ma-footer-links"'))) {
  assert.match(read(page), /href="(?:\.\.\/)*ayoleyi\/">Meet our CEO</, 'Footer link to the CEO page missing: '+page);
}
const bots = read('services/chat-bots/');
assert.match(bots, /The bakery isn’t real, and no real money moves/, 'The bot must be described as a demo');
/* The money tracker demo: labelled as made up, and nothing typed into it may be sent or kept. */
const tracker = read('money-tracker/');
const trackerJs = read('money-tracker.js');
assert.match(tracker, /<span class="mt-sample">Sample<\/span>/, 'The money tracker must be labelled as a sample');
assert.match(tracker, /The bakery, its customers and its figures are made up/, 'The money tracker must say its figures are made up');
assert.match(tracker, /It isn’t sent or saved/, 'The money tracker must say what happens to what people type');
assert.doesNotMatch(trackerJs, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|document\.cookie/, 'The money tracker must not send or save what people type');
assert.doesNotMatch(trackerJs, /innerHTML|outerHTML|insertAdjacentHTML|document\.write/, 'The money tracker must add typed words as text, not HTML');
assert.match(read('services/data-analytics/'), /href="\.\.\/\.\.\/money-tracker\/"/, 'The money tracking page must link to the demo');
const counter = read('analytics.js');
assert.match(counter, /location\.hostname !== HOST \|\| navigator\.webdriver/, 'Only real visits to the live site may be counted');
assert.match(read('privacy/'), /Cloudflare Web Analytics/, 'The privacy page must describe visit counting');
const diams = read('work/diams/');
assert.match(diams, /12 linked functional workbook sheets/, 'DIAMS scope must be described');
assert.match(diams, /not as a separately contracted/, 'DIAMS role boundary required');
const doc = read('automated-document-processing/');
assert.doesNotMatch(doc, /id="poc-upload-form"|AES-256 Encrypted/, 'Unimplemented document upload or claims resurfaced');
const brief = read('project-brief/');
assert.match(brief, /id="brief-review"/, 'Form review missing');
assert.match(brief, /does not submit anything to a server/, 'Draft-only notice missing');
assert.equal((brief.match(/class="warm-intake-step"/g)||[]).length,3,'Expected 3 project-intake steps');
assert.match(read('site-navigation.js'), /aria-expanded/, 'Mobile menu accessibility state required');
/* The small demos: labelled, never sent or saved, and typed words go in as text. */
const demosJs = read('demos.js');
assert.doesNotMatch(demosJs, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|document\.cookie/, 'The demos must not send or save what people type');
assert.doesNotMatch(demosJs, /innerHTML|outerHTML|insertAdjacentHTML|document\.write/, 'The demos must add typed words as text, not HTML');
for (const page of ['automated-lead-gen/','custom-bi-dashboards/','web-social-automation/','automated-document-processing/']) {
  assert.match(read(page), /<span class="ma-sample">Sample<\/span>/, 'The demo must be labelled as a sample: '+page);
}
assert.match(read('automated-document-processing/'), /We don’t take real documents until we’ve agreed in writing/, 'The document demo must say real documents are not taken');
const briefJs = read('project-brief.js');
assert.match(briefJs, /encodeURIComponent\(body\)/, 'Email draft encoding missing');
assert.doesNotMatch(briefJs, /fetch\(|XMLHttpRequest/, 'Project brief must not claim persistence');
const sitemap = read('sitemap.xml');
for (const page of pages) assert.ok(sitemap.includes('<loc>'+SITE+page+'</loc>'),'Sitemap missing '+(page||'the homepage'));
assert.doesNotMatch(sitemap, /\.html/, 'The sitemap must list the addresses without .html');
/* The old .html addresses are in Google and in people's messages, so they must keep leading to the page. */
for (const old of moved) {
  const stub = readFile(old+'.html');
  const to = old.split('/').pop()+'/';
  assert.ok(pages.includes(old+'/'), 'The old address leads nowhere: '+old+'.html');
  assert.ok(stub.includes('<link rel="canonical" href="'+SITE+old+'/">'), 'Wrong canonical address in '+old+'.html');
  assert.ok(stub.includes("location.replace('"+to+"'+location.search+location.hash)") && stub.includes('content="0; url='+to+'"'), 'The old address must send visitors on: '+old+'.html');
}
/* Links that scripts put on the homepage. */
for (const file of ['home.js','showcase.js']) {
  const links = [...readFile(file).matchAll(/'((?:[a-z-]+\/)+)'/g)].map(m => m[1]);
  assert.ok(links.length >= 3, 'No page links found in '+file);
  for (const link of links) assert.ok(pages.includes(link), 'Broken link in '+file+': '+link);
  assert.doesNotMatch(readFile(file), /\.html'/, 'Addresses end in / here, not .html: '+file);
}
/* Older iPhones (iOS 12 and 13): one line of newer syntax stops the whole file, and they can't show WebP. */
for (const file of new Set(pages.flatMap(page => [...read(page).matchAll(/<script src="(?:\.\.\/)*([^"]+)"/g)].map(m => m[1])))) {
  assert.doesNotMatch(read(file), /\?\.[a-z_$[(]|\?\?|\|\|=|&&=|\.replaceAll\(|\.at\(/i, 'Syntax older iPhones can’t read in '+file);
}
for (const page of pages) {
  for (const [, src] of read(page).matchAll(/<img[^>]*src="([^"]+)\.webp"/g)) {
    assert.ok(fs.existsSync(path.resolve(root, page, src+'.jpg')), 'JPG copy for older iPhones missing: '+src+'.webp in '+page);
  }
}
console.log('PASS: '+pages.length+' pages, links, anchors, honest proof and safe project brief');
