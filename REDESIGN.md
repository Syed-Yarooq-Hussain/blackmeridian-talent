# Black Meridian — cinematic redesign

## Direction established before implementation

- **Hero:** almost full-screen licensed action photography, exact `Where Talent Meets Direction` tagline, equal Sport/Creators scene controls, management and partnership CTAs. No fashion-model hero, automatic carousel, split-screen or pill navigation.
- **Sport:** dark performance-led composition, large outlined display heading, three sports disciplines in a photographic grid, concrete management responsibilities.
- **Creators:** eggshell editorial story, real recording/product activities, asymmetric image sizes and deliberate spacing. No film crew presented as influencers.
- **Services:** Bordeaux editorial index with four numbered controls, contextual image transitions, deliverables and service-specific enquiry context.
- **Motion:** GSAP + ScrollTrigger, short staggered typography, scroll reveals, image masks, desktop-only subtle parallax. Motion respects live reduced-motion preference changes and cleans up on locale changes. No scroll hijacking.
- **Commercial story:** season sponsorship, product launch, event activation and long-term partnership are explicitly illustrative formats, not invented case studies.

References inspected: [AGM Digital projects](https://www.agm-digital.de/projekte), [Aaron Hunt](https://www.aaronhunt.de/). They inform photographic presence, clear audience positioning and enquiry routes. No reference artwork, branding or code is reused.

## Brand verification

The original supplied PDF `Black_Meridian_Eierschalenweiss (1).pdf` and its unchanged `brand-1.png` render were inspected. The artwork uses a raster Bordeaux gradient and contains no extractable flat RGB fill token. The previously documented approved Bordeaux `#4b1024` is retained, with eggshell `#eee9df` and near-black `#111110`. It is not described as an exact sampled flat colour from the PDF. Logo artwork is unchanged; placement crops the supplied rendering.

## Implementation

`ui/components.js` contains reusable page, photo, CTA and section-heading components. `ui/copy.js` contains authored German/English editorial copy. `ui/motion.js` owns animation lifecycle. `premium.css` replaces the four previously stacked stylesheets; those older files remain unimported for reference. Existing roster data, form endpoint, admin and privacy flows remain in place.

The requested career/talent section remains hidden. Its rendering and individual enquiry path are validated using browser-only fixtures; no invented talent data is saved to `public/talents.json`.

## Existing integration limitations

- `public/config.json` has an empty form endpoint and inbox. Live delivery is not configured; the UI reports non-delivery honestly. Success/error paths are tested with intercepted local requests only.
- Decap's editable roster schema is present, but `public/admin/config.yml` still has a placeholder repository. Authenticated CMS publishing cannot be verified until the real backend/OAuth configuration is supplied. The frontend and file schema are verified, not a live CMS login.
- Legal company information remains an existing preview placeholder.
- No verified team biographies, client list, performance statistics or achievements were supplied. None were invented.
- Ten additional languages preserve existing copy with localized new controls; DE/EN are the editorial source. Native-language editorial review remains advisable.
- No production deployment is performed. Review the local design first.

## Review artifacts

Before screenshots: `artifacts/before/home-{390,768,1440}.png` and `hero-{390,768,1440}.png`.
After screenshots and test results: `artifacts/after/`.
Media source and licence records: `public/assets/premium/sources.json`.

## Client-feedback checklist and validation

| Request | Delivered / evidence |
|---|---|
| Cinematic opening with meaningful imagery | Nearly fullscreen real sprinter photo; selectable creator-recording scene |
| Exact brand tagline | Where Talent Meets Direction in hero and footer |
| Distinct sport and creator identities | Multi-sport dark grid; eggshell asymmetric creator editorial |
| Authentic creators, no fashion-model hero | Phone recording, product demonstration and podcast photography |
| Stronger concrete copy | Authored DE/EN responsibilities, deliverables and specific inquiry routes |
| Four interactive services | Numbered keyboard-operated index, image transitions and inquiry context |
| Companies section | Four explicitly illustrative collaboration formats |
| Credible About section | Responsibilities only; no invented team, achievements or clients |
| Editable roster and individual inquiry | Existing CMS schema preserved; browser fixtures verify filtering and inquiry. Live CMS remains unconfigured |
| Career section hidden | Hidden on the actual page and removed from navigation |
| Motion | GSAP reveals, headline stagger, masks, transitions, subtle desktop parallax; reduced-motion support |
| Brand palette and official logo | Original logo; black, eggshell and documented Bordeaux; no blue link styling |
| Twelve languages | All locale switching and responsive-copy tests pass; native review recommended for additional languages |
| Responsive and accessible interactions | 320/390/768/1440 overflow checks; keyboard services/menu, consent, focus and reduced-motion checks |
| Performance and media provenance | Responsive compressed WebP, lazy secondary imagery, local fonts; seven licensed source records |
| Preserve integrations | Existing config, roster and admin contracts retained; no production submission in tests |
| Before/after review | Desktop, tablet and mobile screenshots in artifacts/review.html |
| No deployment | Local preview only |

Final validation: `npm test`, `node scripts/studio-qa.mjs`, and `npm run build` passed. Browser suite covers twelve locales, image loading, contextual CTAs, consent, honeypot, mocked success/failure and unpublished talent filtering. Screenshots are captured with reduced motion for stable review. These checks are not a formal WCAG certification or verified production email/CMS integration.
