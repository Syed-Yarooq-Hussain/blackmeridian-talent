# Black Meridian Talent

Local cinematic redesign. No production deployment and no Black Meridian Global changes.

## Run and verify

- `npm install`
- `npm run dev` — http://127.0.0.1:5173
- `npm test` — responsive screenshots, twelve locales, forms and browser-only roster fixtures (dev server required).
- `node scripts/studio-qa.mjs` — motion, keyboard, reduced motion and 320px layout.
- `npm run build` — production bundle.

## Implementation and review

`src.js` preserves form and roster integration. `ui/components.js`, `ui/copy.js`, `ui/motion.js` and `premium.css` implement the new frontend. Older stylesheets are unimported reference files.

Read [REDESIGN.md](REDESIGN.md) for direction, client-feedback checklist, validation and limitations. Open [the before/after gallery](artifacts/review.html) for desktop, tablet and mobile evidence. Licensed photographs and sources are recorded in `public/assets/premium/sources.json`; photos are illustrative, not represented talents. Official logo artwork remains unchanged. The career/talent section is intentionally hidden.

## Required launch configuration

`public/config.json` has no form endpoint or management inbox. Live email delivery is not configured; automated success/error checks use intercepted requests. Configure a server endpoint with validation and delivery handling before launch.

`public/admin/config.yml` retains a placeholder GitHub repository. Supply the real repository and Decap OAuth configuration before authenticated editorial publishing. The roster is empty; no fake talent profiles are persisted.

Confirm legal company details and review additional-language editorial copy before launch. German and English copy are authored in `ui/copy.js`; ten other languages retain adapted existing translations.

## Current reference implementation

The latest homepage follows the supplied full-page mockup below the approved hero. See [REFERENCE-IMPLEMENTATION.md](REFERENCE-IMPLEMENTATION.md) and [the visual review](artifacts/reference-redesign/review.html). `homepage.css` and `ui/reference-home.js` own the new section compositions; `ui/services.js` supplies four service covers and the existing details are available in accessible dialogs.

Run `node scripts/check-reference-home.mjs` for hero pixel preservation and responsive screenshots, in addition to `npm test` and `node scripts/studio-qa.mjs`. No deployment is included.
