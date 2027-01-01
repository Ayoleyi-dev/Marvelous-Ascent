# Marvelous Ascent

**Practical data, automation and digital systems for growing businesses.**

We help teams make sense of scattered information, reduce repetitive work and build credible digital experiences. This repository is our current **public agency website** — not yet a client platform.

**Site:** https://ayoleyi-dev.github.io/Marvelous-Ascent/

## What is here

- Homepage with data, web and workflow service introductions.
- `online-presence/`: the monthly care offer, where we run a client's website, Google Search, Google Maps, business email and reporting.
- Visit counting with Cloudflare Web Analytics, without cookies, described in `privacy/`.
- Four small demos: new enquiries, business records, post once and read a document. All sample data; nothing typed is sent or saved.
- Sample analytics visualisation, **not** a live data feed.
- Case studies for GetStudyTools, the Suprema platform demo, SonofIAM and DIAMS, with other examples clearly marked fictional.
- Light and dark themes: one emerald accent on quiet neutrals. Emerald marks what you can act on, and the logo. The first visit follows the device; the button in the menu changes it.
- Every enquiry form writes a message and opens WhatsApp or the email app. The visitor must press **Send** there. Nothing is stored.
- Opens on old iPhones and cheap phones. Every WebP picture needs a JPG copy with the same name beside it, for iPhones before iOS 14, and scripts can't use `?.`, `??` or anything newer. `check-site.mjs` checks both, and the fallbacks for old iPhones are at the end of `brand.css`.
- Newsletter form uses an existing external Make webhook; delivery, consent records, list storage and unsubscribing require separate end-to-end verification.

## Addresses

Every page is a folder with an `index.html` inside, so its address ends in `/` and not `.html`: `work/diams/index.html` is `/work/diams/`. Link to the folder, with the `/` at the end. `check-site.mjs` stops links that end in `.html`.

Until January 2027 the addresses ended in `.html`. Google and people's messages still have those, and GitHub Pages can't redirect, so each old address keeps a tiny page (`work/diams.html`) that sends visitors on. The generator writes them from `moved` in `scripts/site-shell.mjs`. Don't edit or delete them, and don't add new pages to that list.

## File map

| Path | Purpose |
| --- | --- |
| `index.html` | Public homepage and contact |
| `brand.css` | The design: colours for light and dark, the font, the logo, buttons, the frame around screenshots (`.ma-shot`), fields, header, menu and footer. Change colours here only |
| `welcome.css`, `home.js` | The homepage, case studies and project form styles; the homepage's "Which one sounds like you?" picker, message form and sign-up |
| `services.css` | Service pages and the parts other pages share |
| `site-navigation.js` | On every page: the menu, light and dark, and the WhatsApp button at the bottom of a phone |
| `scripts/site-shell.mjs` | The one copy of the header, footer and shared `<head>`. Run `node scripts/generate-services.mjs` after changing it, and it is written into every page |
| `fonts/archivo.woff2` | Archivo, the only font, served from our own site. It has ₦ and the Yoruba letters, so check for both before changing the font. Licence in `fonts/OFL.txt` |
| `site.webmanifest`, `img/icon-192.png`, `img/icon-512.png` | The name and icon when someone adds the site to a phone's home screen |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | The climbing M in browser tabs and on phone home screens. The same drawing as the logo, and `check-site.mjs` compares them |
| `online-presence/`, `online-presence.css` | The online presence offer, with its sample monthly report. The CSS also styles its section on the homepage and services page |
| `ayoleyi/`, `ayoleyi.css`, `ayoleyi.js` | "Hello, I’m Ayoleyi": the page to send when someone is referred, with a message to forward. Change the message in both `#message` and the `#forward` link; `check-site.mjs` compares them |
| `money-tracker/`, `money-tracker.css`, `money-tracker.js` | The money tracker demo: one made-up week at a bakery that visitors can add to. Nothing typed is sent or saved, and `check-site.mjs` checks for that. The week matches `work/img/money-sample.webp` |
| `analytics.js` | Counts visits on every page. Holds the Cloudflare token and the live address |
| `privacy/` | What the site counts and what happens to what people type |
| `img/share-emerald.jpg`, `img/share-online-presence-emerald.jpg`, `img/ayoleyi-share.jpg`, `img/share-money-emerald.jpg` | The pictures shown when a page is shared, for example on WhatsApp. Keep faces and words in the middle 600 px, because some apps crop to a square, and give a new picture a new file name |
| `automated-lead-gen/`, `custom-bi-dashboards/`, `web-social-automation/`, `automated-document-processing/` | The four small demos. They keep their old names because Google knows them |
| `demos.css`, `demos.js` | Styles and script for those four demos |
| `style.css`, `ui-scripts.js`, `doc-processing.css`, `doc-processing.js` | From the older design. No page loads them now |

## Preview locally

Serve the repository folder as static files rather than opening the pages using `file://`.

```bash
python -m http.server 8000
```

Open http://localhost:8000/ and check homepage, service pages, anchor links and forms. GitHub Pages can publish from the `main` branch after a reviewed merge.

## Current limitations and launch checks

1. Newsletter Make webhook is external and unverified here; do not claim subscribers are stored or delivered until an end-to-end test succeeds. Avoid exposing privileged webhook credentials or sensitive personal data in public client code.
2. The enquiry forms open WhatsApp or an email draft; they do not save prospects in a database. Next iteration should use a secure server-side lead intake and CRM.
3. No secure client login, private file storage, tenant permissions, billing or client portal is implemented. 
4. Verify responsive rendering, navigation, accessibility and email handoff in actual mobile and desktop browsers.
5. Replace abstract project art with an authorised screenshot and validate project descriptions before publication.
6. Review the privacy page, SEO crawl assets and data handling before a full commercial launch. If the site ever uses something that sets cookies, such as Google Analytics, ask visitors first.
7. Document-processing and dashboard examples are demonstrations; do not process confidential data until security and storage design is completed.

## Roadmap

- **Phase 0 — Foundation:** branding, content accuracy, clean repository, deploy checks.
- **Phase 1 — Public website:** service detail, credible work/case studies, responsive pages, legal/SEO.
- **Phase 2 — Lead intake:** validated brief, secure storage, CRM status and confirmations.
- **Phase 3 — Demo/proof:** transparent data examples and reusable deliverable templates.
- **Later:** agency operating console, automation monitoring, then authenticated client portal.

We build in small reviewable increments so the public site remains stable while the platform matures.

## Contact

- Email: meet.ayoleyi@gmail.com
- WhatsApp: https://wa.me/2349061367007

© 2026 Marvelous Ascent.

## Phase 1 — Service catalogue and page architecture

The canonical public catalogue is `services/`, backed by structured copy in `data/services.json`. Eight static, indexable service detail pages are generated under `services/`.

After changing service descriptions, status, FAQ, scope or evidence links, regenerate the HTML and sitemap:

```bash
node scripts/generate-services.mjs
node scripts/generate-services.mjs --check
node scripts/check-site.mjs
```

Do **not** edit the generated files under `services/` directly. The header, footer and `<head>` live in `scripts/site-shell.mjs`, the service layout in `scripts/generate-services.mjs` and styles in `services.css`. Every other page keeps its own content, but its header and footer are overwritten by the generator.

The preserved historical demonstration pages are now labelled as simulations. The document-processing demo **does not accept file uploads**: its previous form pretended to upload and acknowledge a document without sending it. A real secure backend, data handling agreement and review are required before accepting documents from customers.

Current route flow: `/` → `/services/` → `/services/<slug>/` → `/#contact`. Search metadata and crawl routes are in `sitemap.xml` and `robots.txt`. Client authentication, CRM persistence and email integration remain future work.

## Welcoming public experience and case studies

The homepage now begins with what visitors need to accomplish, rather than unverified ROI figures or technical performance claims. It includes four problem-first paths, a real-work preview, transparent delivery steps and a guided project brief. The layout uses `welcome.css` over the existing brand tokens and keeps both colour themes.

- `work/` — entry point to selected proof-first case studies.
- `work/getstudytools/` — our own live product at https://getstudytools.com. No traffic, ranking or income figures are claimed. The number of tools is also on the homepage and `work/`, so change all three when tools are added.
- `work/suprema/` — a working demo built for Suprema Livestock & Genetics. Always say it is a demo: sample data, simulated payments, no real money. The page credits the animal photos, so keep that line while the screenshots stay.
- `work/img/` — real screenshots of both, as WebP, plus JPEG link previews. Leave out names of people when retaking them.
- `work/sonofiam/` — delivered website and commerce foundation; public website is the evidence, while outcomes such as conversion or SEO changes remain unmeasured.
- `work/diams/` — operational master tracker designed while working as a Data & Analytics Officer. This is founding professional experience, **not** an independently contracted agency case study. No internal contact records or sensitive workbook screenshots are published.
- `project-brief/` and `project-brief.js` — three-step intake, browser-side validation, safe text rendering and review. The last step **opens WhatsApp or the visitor's own email app**, or copies the message, and they press Send themselves. There is no backend, automatic lead record or response-time guarantee.

The previous fictional healthcare, ecommerce and real-estate testimonials, automated ROI figures and fake performance proof have been removed from the homepage. The old concept/demo pages remain secondary and explicitly labelled.

### Manual review before release

1. Check welcome copy, service fit and tone with real prospects.
2. Preview both themes at 360px, 768px and desktop widths.
3. Test keyboard focus, mobile menu, reduced motion and screen-reader labels.
4. Complete project brief with invalid and valid inputs, verify the review screen and email app handoff.
5. Approve SonofIAM case-study wording and verify that public use of the website as evidence is appropriate.
6. Confirm the DIAMS description contains no confidential workbook contents.
7. Verify newsletter integrations separately: no subscriber storage or email automation is established by this phase.

The new pages are included in the generated sitemap. Do not merge the development PR until those checks are reviewed.

## The online presence offer

`online-presence/` sells ongoing care, not a one-off build. Keep these true when you edit it:

- **The sample report is made up.** The label "Sample" and the line under it stay. The same numbers are in `showcase.js` (the "Your website’s month" example), `work/img/monthly-report.webp` and `img/share-online-presence-emerald.jpg`, so change them all together.
- **No prices, and no ranking promises.** Setup and monthly prices are quoted in writing.
- **What it leaves out:** posting on social media, running adverts, taking photos and videos.
- **No details from client proposals.** Suprema stays described as a demo.
- **Proof has to be real.** GetStudyTools is in Google Search Console and Bing Webmaster Tools, and SonofIAM has Google Analytics with a consent choice. Add numbers only when there are real ones and the client agrees.

`project-brief/?help=online-presence` opens the brief with that option already chosen.

### Moving to our own domain

1. Add the domain in Cloudflare Web Analytics, and change `HOST` in `analytics.js` (and `TOKEN`, if Cloudflare gives a new one).
2. Replace `https://ayoleyi-dev.github.io/Marvelous-Ascent/` in every page, `robots.txt`, `scripts/generate-services.mjs` and `scripts/check-site.mjs`, then run the generator.
3. Add the new address to Google Search Console and send it `sitemap.xml`. `robots.txt` only starts to work then: search engines read it at the top of a domain, not inside a folder. The `google-site-verification` line in `index.html` proves the site is ours, so keep it.

## Interactive workflow showcase

The homepage `#showcase` section provides three keyboard-accessible examples: reporting clarity, smoother operations and web presence. These are **fictional, static examples**, not live customer data, connected workflows or quantified business results.

- `showcase.js` owns the three scenario records and updates the preview using safe DOM APIs; it does not make requests or send notifications.
- `showcase.css` provides a high-contrast, responsive experience in both dark and light modes.
- The page continues to link into canonical service descriptions and the guided project brief.
- On desktop and mobile, check that the three tabs work by mouse, touch and keyboard (arrow keys, Home/End), and that each preview stays legible in both themes.

Do not introduce mock conversion improvements, anonymous partner logos or live-looking client metrics into the showcase.

## Hero layout and brand consistency QA

The welcome headline uses a compact responsive scale and balanced two-column layout, rather than an oversized 5rem desktop title. On screens below 960px, the welcome card stacks under the introduction; phone widths use another smaller headline scale.

One shared lockup now appears in every public header and footer:
a small SVG in `brand-lockup__mark` (an M that climbs, in an emerald rounded square) and `<span class="brand-lockup__name">Marvelous Ascent</span>`, inside a `brand-lockup` anchor. The mark/name styling lives in `brand.css`, and the markup lives in `scripts/site-shell.mjs`. The square is `--plate` and the M is `--plate-ink`. There is no glow or background behind the lockup. Do not re-introduce a different mark on individual pages.

The static test checks the markup and generated service-page parity. A separate browser layout workflow checks 390px, 768px, 1024px, 1100px, 1440px and 1650px viewports, verifies that the headline and card do not overflow or overlap and that no menu link wraps, and uploads screenshot artifacts for human review. Run locally after installing `playwright@1.56.1` and the Chromium browser:

```bash
node scripts/check-site.mjs
node scripts/generate-services.mjs --check
node scripts/check-layout.mjs
```

Before merging, inspect the uploaded screenshots in GitHub Actions and double-check the actual Chrome/Edge presentation in both light and dark modes.
