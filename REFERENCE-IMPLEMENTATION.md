# Reference-led homepage implementation

The supplied `Black Meridian Talent_ Where Talent Meets Direction.png` is the primary composition reference. The existing hero is explicitly excluded from redesign.

## Composition

- About: eggshell editorial spread with architectural photography, serif headline, approved Bordeaux italic emphasis and the existing company introduction and responsibilities.
- Services: near-black background, four photographic covers, numbering, line icons, Bordeaux arrow controls and keyboard-accessible detail dialogs. All original descriptions and deliverables remain accessible. Dialog CTAs preserve service-specific inquiry context.
- Creators: eggshell copy column beside a leading creator image and two supporting recording/product frames.
- Sports: separate wide action-led section with existing management content, inquiry route and reduced-motion-aware desktop parallax.
- Companies: wide production photograph paired with a compact brand story. Existing illustrative cooperation formats remain available in an expandable list; no invented case studies.
- Team: previously requested draft names and descriptions retained, clearly labeled as examples.
- Contact: existing forms, consent, honeypot, tabs, error states and integration contract retained, with editorial heading treatment.

## Brand and hero protection

The official accent remains `--brand-accent: #4b1024`, extracted from the approved submit button. Black (`#0b0c0b` / existing ink `#111110`) and eggshell (`#eee9df`) are retained. The mockup's brighter reds are not sampled or introduced.

Bordeaux typography appears on eggshell. Text on near-black uses eggshell for readable contrast, with Bordeaux reserved for decorative lines and arrow/button backgrounds. This is an intentional accessibility adjustment to the reference, not a new accent shade.

`homepage.css` scopes the new design to sections below the hero. Hero markup, images, text, controls and motion are unchanged. Baseline screenshots are retained at `artifacts/reference-redesign/hero-before-{390,768,1440}.png`; the reference QA compares hero pixels against the new version.

## Verification

- `npm test`: responsive page, all twelve locales, four service detail/inquiry routes, consent, mock delivery outcomes, unpublished roster filtering and profile inquiry.
- `node scripts/studio-qa.mjs`: motion, live reduced motion, keyboard dialogs/menu, locale cleanup and narrow layouts.
- `node scripts/check-reference-home.mjs`: hero pixel comparison, brand values and screenshots for mobile, tablet and desktop.
- `npm run build`: production compilation; no deployment.

## Existing launch configuration

The public form endpoint/inbox and authenticated CMS repository/OAuth remain unconfigured. Automated submissions use local interception, not live delivery. The roster remains hidden and no fixture profiles are saved. Legal company details still require confirmation. Additional-language editorial review remains advisable. This implementation does not change those existing integration limitations.

Validation completed: responsive captures at 390 / 768 / 1440px; additional motion/layout checks at 320px. The approved hero has zero changed interior pixels at all three capture widths. The bottom screenshot row is excluded because fractional element bounds capture one pixel of the following section, whose background intentionally changed. Full browser regression, motion checks and reference-specific checks passed. New photography credits are recorded in `public/assets/premium/sources.json`.
