# Spec: portfolio redesign "Signal field"

Source of truth for the redesign. Read before every change, update when a phase closes.
Plan of origin: `~/.claude/plans/vamos-a-hidden-volcano-of-711c742c-...md` (session "Rediseño front web liquid glass").
Preview (viewer with Desktop 1440 / Mobile 390 and Projects A / B toggles): https://claude.ai/artifact/Pw5snhAKp9XbFjpipZu4Ni
Source of the preview: plain HTML (`index.html` viewer + `site.html` page), easy to port section by section.

## Intent
- Audience: recruiters and hiring companies. They must find name, role, CV and contact in the first screen.
- Language: futuristic, drum and bass **visual** aesthetic (no audio), particles and geometric line work.
- Keep and accent the liquid glass navbar.
- Do not break SEO (worked in a separate session, see "SEO" below).

### Anti-goals
- Pretty but slow (Lighthouse mobile < 90).
- Content invisible without JS.
- Motion sickness on mobile (no scroll hijack on touch).
- Audio of any kind.

## References and what was taken from each
| Reference | Taken | Not taken |
|---|---|---|
| be-of-dao.com | Wide uppercase display (Syncopate), fine dust particle disk with glow | Their DAO logotype, CJK glyphs, slide counter |
| theartstock.com | Pill CTAs, poster-like project framing (purple smoke dropped) | Masonry of client work, live clock, testimonials |
| geometric-art.com/en/pro | Line and node vocabulary: rings, reticles, dot fields, scan pulse | Generated images (license not stated on the page; only use if the license allows it) |
| Drum and bass | Motion rhythm: a 16-step break at 174 BPM (kick on steps 0 and 10, snare on 4 and 12) drives the particle field | Sound, waveform players |

## Tokens
- Ground white `#fafaf9` (contact/footer band `#f0f0ee`), ink graphite `#26282c`, lead (plomo) `#6e7177` for secondary text, body `#4a4d52`, hairline `rgba(38,40,44,.10-.16)`.
- No accent color. Purple removed. Emphasis comes from graphite fills (primary CTA, active nav, active sort) and weight.
- Theme: light only (deliberate).
- Type: Syncopate 700 uppercase for display (name, section titles, project titles, email). Geist 300-600 body. Geist Mono only for tech stacks and cert dates. All via `next/font/google`.
- Radius: images and skill groups 14px, cert logo boxes 8px, all interactive elements full pill.
- Motion: ease `cubic-bezier(0.16,1,0.3,1)`; beat step `60000/174/4 = 86ms`; reveals 600ms with 86ms stagger.

## Sections
| Section | Rest state | Motion | Mobile | Reduced motion |
|---|---|---|---|---|
| Navbar (`components/header.tsx`) | Glass pill, active item filled | Active pill slides between items; hides on scroll down, shows on scroll up (IntersectionObserver, no scroll listener) | Same pill, wraps if needed | No slide, instant swap |
| Hero | h1 name (Syncopate + Geist light second line), 17-word subtext, CTAs Download CV + Contact; crack loop beside the text | Canvas "crack loop" (6 s, see "Hero motion" below): lead-grey dot crack accented, sealed by particles with a light sweep, torn open again in orange/teal | Zone above the text, particles capped at 2500 | Frame 0 (the crack) static |
| Projects | Two options in preview. A "posters": Auzangate full width 16:7, then 2-column cards, caption below image (title, stack, desc, links). B "index": numbered-free list of project names in Syncopate, hover/focus/click opens the row (desc + links) and swaps a sticky preview image on the right | A: reveal on enter. B: preview crossfade + scale 1.03 to 1 on change | A: one column. B: list only, image inside the open row | No crossfade |
| Skills | No marquee. 4 groups (label + grid of tiles). Each tile: monochrome brand icon (Simple Icons, ink color) + name. Hairline 1px grid, radius 14 on the group | Global spotlight (React Bits "Magic Bento" idea): graphite radial follows the pointer and lights the grid lines and tile interiors; tiles reveal with 86ms stagger | 2 tiles per row, label above, no spotlight (no pointer) | Visible, spotlight only on hover |
| Certifications | Compact index: 2 columns of 60px rows (36px logo box, name, issuer, date in mono), hairline between rows, smaller section title. Sort by Relevance / Date (segmented pill). All 11 visible, no pagination | Reorder with FLIP on sort | 1 column | Instant reorder |
| Contact | Question line + email in display type + LinkedIn/GitHub pills on a light grey band | None (still) | Email at 15-16px, no wrap break | Same |

Replaces `app/projects/DepthCarousel.*` and the framer-motion modal (gallery modal becomes native `<dialog>`).

## Hero motion: crack loop
Storyboard (frames): https://claude.ai/artifact/1Ciqq7QQLkviPGGHNkf2Rs. Working reference: the crack block at the end of `site.html` in the preview (port it 1:1, it is deterministic by frame).

- Idea: the site repairing itself. The crack is the only thing drawn; everything around it stays the ground color.
- Loop: 360 frames at 60 fps = 6 s, `f = (elapsed * 60) % 360`. Frame 350–359 equals frame 0, so the loop has no cut.

| Frames | Phase | What happens | Curve |
|---|---|---|---|
| 0–120 | Dot matrix | A wave from the crack's middle accents its dots: light greys turn dark greys, a bit larger, and stay accented | front `easeOutQuart(f/100)`, gaussian highlight band |
| 120–250 | Particle morph | Tiny graphite particles (0.6–1.4 px, 4 per dot) flutter in and land on the accented dots, leaving a subtle grey; a small blurred glow marks where they landed; the crack fades out; a light sweep crosses the whole zone | landing stagger 0.15–0.5 of the phase, glow at 0.45–0.72, fade 0.62–0.78, sweep 0.78–0.98 |
| 250–350 | Rift | From the middle, a front runs up and down the crack; dots light up orange `#f97316` / teal `#0d9488`, orange/teal particles drift a little along it, dots settle back to lead grey (= frame 0) | `easeInOutCubic(t/0.75)`, particle life 0.2 |

- Geometry: dot pitch 7 px, radius 0.34 × pitch. Crack = jagged vertical spine (22 px segments, offset ±4.5% of zone width) with tapered width (~7% of zone width) plus 4 short tapered branches. Ragged edge: per-dot random threshold.
- Colors: base greys `#d4d4d8 #c4c4c8 #b4b4b8 #a1a1aa #8a8d92`, accented `#71717a #5b5e64 #52525b #3f3f46 #26282c`, particles `#26282c`, rift `#f97316` + `#0d9488`. Nothing else.
- Zone (computed from the DOM on resize and after fonts load):
  - Desktop (canvas ≥ 760 px and room ≥ 180 px): x from the right edge of the name text + 40 px to the content edge (`.wrap` minus padding); y = top and bottom of `.hero-txt`.
  - Otherwise: content width, from y 96 to 32 px above `.hero-txt`.
  - Under 120 px on either side: draw nothing.
- Canvas stays full-hero behind the text, transparent (`clearRect`), `aria-hidden`.
- Particle cap: 5000 on desktop, 2500 under 760 px.
- The glow is a sprite blurred once per resize (`ctx.filter = 'blur()'`), drawn with `drawImage` per frame; skipped where `filter` is not supported. Never blur per frame.
- Canvas covers only the zone + 64px padding (not the whole hero). Dots and particles are batched into one path per colour/alpha bucket. The sweep fills only its band.
- Budget: 60 fps with no frame over 33 ms at 4× CPU throttle (measured 2026-12-09; before the optimisation the morph/glow window fell to 14 fps with 150 ms frames).
- Reduced motion: draw frame 0 once.
- No pointer interaction. The 174 BPM beat no longer drives the hero; the loop has its own timing.

## Motion and SEO rules
- Sections stay server components with all text in the HTML. Client leaves only: `components/motion/CrackLoop.tsx` (hero canvas), `components/motion/MotionRoot.tsx` (GSAP reveals via `data-motion`), header.
- Initial hidden states apply only under `html.js`; without JS everything shows.
- `gsap.matchMedia()`: pin/scrub only at `(min-width:768px) and (prefers-reduced-motion:no-preference)`.
- Canvas: `aria-hidden`, DPR capped at 2, paused when off screen (IntersectionObserver) and on `visibilitychange`, ResizeObserver, full cleanup.
- Animate only `transform`/`opacity`. One exception to "no scroll listener": the navbar reads scroll direction with a passive, rAF-throttled listener (IntersectionObserver cannot give direction).
- Drop `framer-motion` and `lucide-react` (if unused after rebuild): one motion library (GSAP).

## SEO (keep + update)
Already done in the SEO session (keep intact): title, description, canonical, OG/Twitter, Person JSON-LD, `app/sitemap.ts`, `app/robots.ts`, Google verification file, `SITE_URL` in `lib/data.ts`.

Updates in this redesign:
1. `app/opengraph-image.tsx` with `next/og`: white card, name in Syncopate graphite, the lead-grey dot crack (frame 0). Switch twitter card to `summary_large_image`.
2. Title separator: replace the em dash with `|` (`Andre Renzo Añazco Huamanquispe | Full-stack Developer`).
3. Person JSON-LD: add `address` (Arequipa, PE), `alumniOf` (UNSA), `knowsAbout` (from `skills`).
4. Only one `<h1>` (hero). Section titles `<h2>`, project titles `<h3>`.
5. Project images through `next/image` with real `alt`; hero has no LCP image (LCP is the h1 text).
6. `lib/data.ts` `experience` holds placeholder entries ("Tech Company", "Startup Inc"): not rendered today; delete or replace before any experience section ships.

## Phases
| # | Scope | Status |
|---|---|---|
| 0 | Spec + preview | in preview |
| 1 | Tokens, fonts (Syncopate), globals, lenis smooth scroll | done (MotionRoot/GSAP reveals deferred: the preview has none) |
| 2 | Navbar | done |
| 3 | Hero + `CrackLoop` canvas | done |
| 4 | Projects option A posters + native `<dialog>` details (DepthCarousel, framer-motion, lucide-react removed) | done |
| 5 | Skills, Certifications, Contact, footer | done |
| 6 | SEO updates above (OG image uses `assets/Syncopate-Bold.ttf`, Apache 2.0) | done |

## Verification
- `npm run lint`, `npm run build` (all static).
- Playwright 1440x900 and 390x844 screenshots vs preview; `emulate_media` reduced-motion shows all content.
- View source: all project and skill text present.
- Lighthouse mobile: Performance >= 90, CLS < 0.05.

## Changelog
- 2026-12-09: Lens cut to 8vh and mouse devices only (`pointer: fine`): at 2x DPR the 16vh band dropped scrolling to 27-30 fps; 8vh holds 60 at 1x and 2x. Lenis lerp 0.08 -> 0.1 (more responsive).
- 2026-12-09: Lens is now an always-on glass bubble: SVG filter #lens on a 16vh bottom band, vertical t^3 displacement from an feImage gradient (0 at the top edge, so no seam and no mask), two dispersion passes (R+G 1.04, B 0.93) for the fringe. Filter sized in px (`userSpaceOnUse`; % regions misplace the map in Chromium) and re-attached after sizing. Not animated per frame (attribute changes rebuild the filter: 25-30 fps). Hidden where SVG backdrop filters are unsupported. 60 fps at 1x and 4x throttle.
- 2026-12-09: Scroll motion: `[data-reveal]` fade-up (opacity, `translate`, blur) on project cards and certification rows, staggered 80ms per batch, once; hidden only under `(scripting: enabled) and (prefers-reduced-motion: no-preference)`. Lens: fixed `.lens` band at the bottom edge (backdrop blur + saturate + orange/teal fringe), z-index under the nav, opacity driven by lenis velocity (`--lv`), 0 at rest. Measured: no fps cost at 4x throttle.
- 2026-12-09: Smooth scroll with lenis (`components/motion/SmoothScroll.tsx`, lerp 0.08, wheel only, anchors honour scroll-padding, off under reduced motion; project dialog has `data-lenis-prevent`). CrackLoop optimised (see Hero motion budget).
- 2026-12-09: Phase 6 SEO done: `app/opengraph-image.tsx` (name + crack frame 0), title with `|`, sharper description, `summary_large_image`, Person JSON-LD with address, alumniOf, knowsAbout, email. `experience` placeholders deleted.
- 2026-12-09: Phases 1–5 implemented. Sections moved from `app/sections/*/page.tsx` (they were public routes `/sections/*`, duplicate content) to `components/sections/`. Only client leaves: header, `CrackLoop`, project dialog, skills spotlight, certifications sort.
- 2026-12-09: Hero particle disk replaced by the crack loop (storyboard approved). Preview `site.html` updated; canvas id `crack`. Client leaf renamed `SignalField.tsx` → `CrackLoop.tsx`.
- 2026-12-09: Theme switched to white with graphite and lead text, purple removed everywhere (particle snare hits are now larger graphite dots). Certifications shrunk to a compact 2-column index. Projects option B (index + sticky preview) added next to option A (posters).
- 2026-12-09: Skills marquee replaced by icon + name tiles with global spotlight. Certifications rebuilt after gionatannese.com/projects (tight square grid, velocity skew) keeping Sort by. Icons: `react-icons/si` already installed covers them in the build (preview uses Simple Icons SVGs). Smooth scroll: add `lenis` in phase 1 (only new dependency).
- 2026-12-09: direction "Signal field" chosen from DAO + Artstock + geometric-art + DnB brief. Accent changed from the plan's volt `#d4ff3a` to violet `#8f84ff` to match the Artstock reference. Display font Syncopate (Panchang is not on Google Fonts).
