# Marvelous Ascent

**Practical data, automation and digital systems for growing businesses.**

We help teams make sense of scattered information, reduce repetitive work and build credible digital experiences. This repository is our current **public agency website** — not yet a client platform.

**Site:** https://ayoleyi-dev.github.io/Marvelous-Ascent/

## What is here

- Homepage with data, web and workflow service introductions.
- `online-presence.html`: the monthly care offer, where we run a client's website, Google Search, Google Maps, business email and reporting.
- Visit counting with Cloudflare Web Analytics, without cookies, described in `privacy.html`.
- Four detailed service/demo pages: lead generation, BI dashboards, web/social automation and document processing.
- Illustrative ROI scenarios, explicitly labelled as examples rather than measured customer outcomes.
- Sample analytics visualisation, **not** a live data feed.
- Case studies for GetStudyTools, the Suprema platform demo, SonofIAM and DIAMS, with other examples clearly marked fictional.
- Dark and light brand themes. The dark palette uses violet/lavender; the light palette uses teal/indigo accents.
- Project enquiry uses your email application to prepare a message; the visitor must press **Send** in that application.
- Newsletter form uses an existing external Make webhook; delivery, consent records, list storage and unsubscribing require separate end-to-end verification.
- Browser-local page personalisation is **not authentication**.

## File map

| Path | Purpose |
| --- | --- |
| `index.html` | Public homepage and contact |
| `style.css` | Original component/layout styles |
| `brand.css` | Current color, accessibility and theme overrides |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | The [MA] icon in browser tabs and on phone home screens |
| `ui-scripts.js` | Homepage interactivity and forms |
| `online-presence.html`, `online-presence.css` | The online presence offer, with its sample monthly report. The CSS also styles its section on the homepage and services page |
| `ayoleyi.html`, `ayoleyi.css`, `ayoleyi.js` | "Hello, I’m Ayoleyi": the page to send when someone is referred, with a message to forward. Change the message in both `#message` and the `#forward` link; `check-site.mjs` compares them |
| `money-tracker.html`, `money-tracker.css`, `money-tracker.js` | The money tracker demo: one made-up week at a bakery that visitors can add to. Nothing typed is sent or saved, and `check-site.mjs` checks for that. The week matches `work/img/money-sample.webp` |
| `analytics.js` | Counts visits on every page. Holds the Cloudflare token and the live address |
| `privacy.html` | What the site counts and what happens to what people type |
| `img/share.jpg`, `img/share-online-presence.jpg`, `img/ayoleyi-share.jpg`, `img/share-money.jpg` | The pictures shown when a page is shared, for example on WhatsApp. Keep faces and words in the middle 600 px, because some apps crop to a square, and give a new picture a new file name |
| `automated-lead-gen.html` | Lead pipeline demo/service page |
| `custom-bi-dashboards.html` | Analytics service page |
| `web-social-automation.html` | Web/social service page |
| `automated-document-processing.html` | Document-processing demo/service page |
| `doc-processing.css`, `doc-processing.js` | Document demo assets |

## Preview locally

Serve the repository folder as static files rather than opening the pages using `file://`.

```bash
python -m http.server 8000
```

Open http://localhost:8000/ and check homepage, service pages, anchor links and forms. GitHub Pages can publish from the `main` branch after a reviewed merge.

## Current limitations and launch checks

1. Newsletter Make webhook is external and unverified here; do not claim subscribers are stored or delivered until an end-to-end test succeeds. Avoid exposing privileged webhook credentials or sensitive personal data in public client code.
2. The enquiry form prepares a `mailto:` draft; it does not save prospects in a database. Next iteration should use a secure server-side lead intake and CRM.
3. No secure client login, private file storage, tenant permissions, billing or client portal is implemented. Browser-local personalisation must not be treated as login.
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

The canonical public catalogue is `services.html`, backed by structured copy in `data/services.json`. Eight static, indexable service detail pages are generated under `services/`.

After changing service descriptions, status, FAQ, scope or evidence links, regenerate the HTML and sitemap:

```bash
node scripts/generate-services.mjs
node scripts/generate-services.mjs --check
node scripts/check-site.mjs
```

Do **not** edit generated `services.html` or files under `services/` directly. Shared layout lives in `scripts/generate-services.mjs`, styles in `services.css` and theme behaviour in `site-navigation.js`.

The preserved historical demonstration pages are now labelled as simulations. The document-processing demo **does not accept file uploads**: its previous form pretended to upload and acknowledge a document without sending it. A real secure backend, data handling agreement and review are required before accepting documents from customers.

Current route flow: `index.html` → `services.html` → `services/<slug>.html` → `index.html#contact`. Search metadata and crawl routes are in `sitemap.xml` and `robots.txt`. Client authentication, CRM persistence and email integration remain future work.

## Welcoming public experience and case studies

The homepage now begins with what visitors need to accomplish, rather than unverified ROI figures or technical performance claims. It includes four problem-first paths, a real-work preview, transparent delivery steps and a guided project brief. The layout uses `welcome.css` over the existing brand tokens and keeps both colour themes.

- `work.html` — entry point to selected proof-first case studies.
- `work/getstudytools.html` — our own live product at https://getstudytools.com. No traffic, ranking or income figures are claimed. The number of tools is also on `index.html` and `work.html`, so change all three when tools are added.
- `work/suprema.html` — a working demo built for Suprema Livestock & Genetics. Always say it is a demo: sample data, simulated payments, no real money. The page credits the animal photos, so keep that line while the screenshots stay.
- `work/img/` — real screenshots of both, as WebP, plus JPEG link previews. Leave out names of people when retaking them.
- `work/sonofiam.html` — delivered website and commerce foundation; public website is the evidence, while outcomes such as conversion or SEO changes remain unmeasured.
- `work/diams.html` — operational master tracker designed while working as a Data & Analytics Officer. This is founding professional experience, **not** an independently contracted agency case study. No internal contact records or sensitive workbook screenshots are published.
- `project-brief.html` and `project-brief.js` — three-step intake, browser-side validation, safe text rendering and review. Submission **opens the visitor's own email app** and requires them to press Send. There is no backend, automatic lead record or response-time guarantee.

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

`online-presence.html` sells ongoing care, not a one-off build. Keep these true when you edit it:

- **The sample report is made up.** The label "Sample" and the line under it stay. The same numbers are in `showcase.js` (the "Better digital presence" example) and in `img/share-online-presence.jpg`, so change all three together.
- **No prices, and no ranking promises.** Setup and monthly prices are quoted in writing.
- **What it leaves out:** posting on social media, running adverts, taking photos and videos.
- **No details from client proposals.** Suprema stays described as a demo.
- **Proof has to be real.** GetStudyTools is in Google Search Console and Bing Webmaster Tools, and SonofIAM has Google Analytics with a consent choice. Add numbers only when there are real ones and the client agrees.

`project-brief.html?help=online-presence` opens the brief with that option already chosen.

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

The welcome headline uses a compact responsive scale and balanced two-column layout, rather than an oversized 5rem desktop title. On screens below 900px, the welcome card stacks under the introduction; phone widths use another smaller headline scale.

One shared lockup now appears in every public header and footer:
`<span class="brand-lockup__mark">[MA]</span><span class="brand-lockup__name">Marvelous Ascent</span>` inside a `brand-lockup` anchor. The mark/name styling lives in `brand.css`, and the generated service-page version lives in `scripts/generate-services.mjs`. Do not re-introduce a different mark on individual pages.

The static test checks the markup and generated service-page parity. A separate browser layout workflow checks 390px, 768px, 1440px and 1650px viewports, verifies the headline and card do not overflow or overlap, and uploads screenshot artifacts for human review. Run locally after installing `playwright@1.56.1` and the Chromium browser:

```bash
node scripts/check-site.mjs
node scripts/generate-services.mjs --check
node scripts/check-layout.mjs
```

Before merging, inspect the uploaded screenshots in GitHub Actions and double-check the actual Chrome/Edge presentation in both light and dark modes.
