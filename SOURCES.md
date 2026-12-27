# Sources — what was really pulled vs re-implemented

## Rigged Dino, 27 Dec 2026 — Rive rig + rigged-style state machine

- **No real `.riv` file was authored or shipped.** The rig is
  authored as `rive-dino/scene.rml` (Rive Markup Language, official
  Rive CLI 1.16.0): a vector redraw of Dino, state machine "Dino"
  with inputs lookX / lookY (numbers -100..100) and tap / wave
  (triggers), states Idle / LookLeft / LookRight / LookUp /
  LookDown / LookCentre (1D blends) / Happy / Wave. Verified with
  `rive . --verify` (0 errors, 0 warnings) and rendered headlessly
  (`rive . --screenshot --advance=1`); the idle frame was read back
  visually and is a recognisable cute blue baby dragon with face,
  cream belly, horns, wings, tail and claws. A CLI `data-dump`
  confirmed the runtime sees all four inputs. The CLI will NOT
  save a signed `.riv` without a login ("not signed in, so no .riv
  file is saved", `"riv": null, "bytes": 0`), and `rive . --publish`
  needs `rive login` in a browser — that step is still open and
  needs Aurelius. `public/dino.riv` does not exist.
- **No other character's `.riv` was used.** No free community
  dragon `.riv` was found or downloaded, and none is shipped as
  Dino. `@stevysmith/rive-generator` 0.1.1 was inspected and
  cannot do this rig (shapes + linear animations only, no state
  machines). Third-party `rive-rs-cli` (George-RD, MIT) can write
  real `.riv` files from JSON and validate/render them, but it was
  NOT built or run in this session: the cloned code failed an
  execution-risk check, so building it needs Aurelius's go-ahead.
  It would also mean re-authoring the rig a second time as its
  JSON SceneSpec.
- **Real library pull: `@rive-app/react-canvas` 4.45.0**
  (pulls `@rive-app/canvas` 2.61.0) — `npm install
  @rive-app/react-canvas`, imported in
  `src/components/RiveDino.tsx` (`useRive`,
  `useStateMachineInput`, `Layout`/`Fit`/`Alignment`). It loads
  `/dino.riv` with state machine "Dino" when the file exists and
  falls back to the layered Dino on load error or reduced motion.
  Licence: MIT.
- **Rigged-style state machine (not a `.riv` file):**
  `src/components/dinoRig.ts` — the shared spec (file path,
  state machine name, input names/ranges, state durations) plus a
  pure transition function and the `useDinoRig` hook. It drives
  the existing layered 2D Dino in
  `src/components/InteractiveMascot.tsx` (happy on tap, wave on
  scroll into view, look continuous while idle), with the same
  states and timings as the Rive rig. `src/components/DinoMascot.tsx`
  picks RiveDino when `/dino.riv` exists (HEAD check) and the
  layered Dino otherwise. Wired in: `HeroCards.tsx` (hero) and
  `FilmSection.tsx` (poster, static mode only). Styles added in
  `src/app/globals.css` (`.mascot-area-rive`,
  `.mascot-button-rive`, explicit 4:5 canvas size — the Rive
  canvas collapses to 0x0 without one).
- RML quirks found by testing and recorded in `scene.rml`:
  keyframes are absolute values, not offsets; the first child of a
  parent draws on top (children listed front-to-back); a Shape
  nested two Nodes deep did not render in the CLI build, so the
  face is flat (every head part a Shape directly under Head).
- Skills consulted for this step: `website_handover_check` and
  `website_real_library_build` (both re-read 27 Dec). The Rive
  runtime is a real npm pull, imported in shipped code; the
  `.riv` absence is stated plainly, not faked; the layered
  fallback keeps every section working and the mascot labelled a
  stand-in, not a book illustration.

## Layered 2D Dino, 26 Dec 2026 — eyes, head and arms move separately

- Rebuilt `src/components/InteractiveMascot.tsx` (custom, re-implemented,
  not a library pull) and added `.mascot-stack` / `.mascot-layer` /
  `.mascot-head` / `.mascot-arm-l` / `.mascot-arm-r` / `.mascot-eyes`
  styles in `src/app/globals.css` (tokens only).
- Layers, all cut from the SAME original `public/mascot.webp`, so the
  face, colours and proportions match exactly: base (full image),
  head (same image under a feathered elliptical mask, origin at the
  neck, turns up to 7deg, more than the body's 5deg), SVG eyes drawn
  to the original's measured eye boxes (left centre 647,739, 115x128;
  right centre 925,837, 136x113, in the 1408x1760 image), pupils
  follow the pointer a further 12px/9px and blink every 2.8–5s,
  arms (same image under feathered masks, origin at the shoulders,
  wave ±10deg on a tap, lean 3deg with the pointer). Whole-body
  translate/tilt, idle bob, click bounce, bubble parallax, touch
  drag, device orientation and reduced-motion static all kept.
- Generated layer NOT shipped: one generated head layer was tried and
  checked back against the original (verify_generated_images). It was
  close in colour but not the same dragon — upright and front-facing
  where the original head is tilted with asymmetric eyes — and it came
  back RGB with a white background, no alpha, so it could not be a
  layer. It was deleted. Pixel segmentation of the original was tried
  next and also rejected: the light fur on top of the head and the
  snout is the same colour as the sky background, so any cut left
  holes in the snout and a halo above the head. The shipped layers
  use the original image under feathered masks instead, so at rest
  the composite is pixel-identical to the single image.

## Interactive mascot, 26 Dec 2026 — Dino follows the pointer

- New component `src/components/InteractiveMascot.tsx` — custom, re-implemented
  (not a library pull): pointer parallax via the already-installed gsap
  3.15.1 `quickTo` (no new install), idle float, click squash-and-stretch
  bounce, opposite-direction bubble parallax at six depths, touch-drag
  and device-orientation fallbacks, reduced-motion static mode. Uses the
  existing mascot art `public/mascot.webp` only.
- Wired in: `src/components/HeroCards.tsx` (hero variant, "Say hello to
  Dino", visible just below the film) and `src/components/FilmSection.tsx`
  (poster variant replaces the static poster image in static mode only;
  the scrub video is untouched). Styles in `src/app/globals.css`
  (`.mascot-*`, tokens only).
- One honest limit, recorded in the component: the mascot is a single
  flat image, so there are no separate eye/head layers — the whole body
  leans, slides and tilts toward the pointer instead.

## Rebuild 25 Dec 2026 — cinematic scroll film

New real library pulls (installed via npm, imported in shipped code):

4. **gsap 3.15.1** — `npm install gsap`
   - File: `src/components/FilmSection.tsx` (ScrollTrigger scrub tween,
     snap points, caption timeline, `ScrollTrigger.refresh()`).
   - Licence: standard GSAP licence (free for this use).
5. **lenis 1.3.32** — `npm install lenis`
   - File: `src/components/FilmSection.tsx` (smooth scrolling, synced to
     ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)` and the
     GSAP ticker; destroyed on unmount).
   - Licence: MIT.
6. **@gsap/react 2.1.2** — `npm install @gsap/react`
   - File: `src/components/FilmSection.tsx` (`useGSAP`, context-scoped
     setup + cleanup).
   - Licence: standard GSAP licence.

Scrub video — generated, not pulled (see README for the exact commands):
- `public/scrub.mp4` — 1920x1080, 4 s, 30 fps, libx264 CRF 24, `-g 1`
  all-intra, 5.4 MB. Ken Burns zoompan over the real mascot art
  (`public/mascot.webp`). ffprobe: 120 frames, all 120 keyframes.
- `public/scrub-mobile.mp4` — 1280x720, 4 s, 30 fps, CRF 26, `-g 1`,
  1.9 MB, same source.
- The spec's `testsrc2` test-pattern clip was deliberately NOT used:
  it would be placeholder/fake content on a client-facing site.
- One deviation from the DeepSeek spec, on purpose: the spec pins the
  stage with ScrollTrigger `pin`, but this site pins with CSS
  `position: sticky` (spec §4), so pinning twice would double the track.
  The scrub tween and snap use the same track and start/end, so the
  feel is identical. Noted in `FilmSection.tsx`.

Re-implemented in the rebuild (not library pulls): the film section
itself (`FilmSection.tsx`), the caption beats, the static/reduced-motion/
video-failure fallbacks, the anchor-scroll handler, and the pill + glass
cards strip (`HeroCards.tsx`, moved out of the deleted `Hero.tsx`).
The old `Hero.tsx` was deleted; `page.tsx` now renders `FilmSection`
then `HeroCards`, then the unchanged Books / Consistency Lab / Process /
Services / Hire sections.

Skills consulted in the rebuild (re-read in full):
- `website_handover_check` — changed: captions are real DOM text over a
  scrim; first beat + poster show by CSS default with no JS; sections
  below the film stay visible by default (JS-gated reveal as before);
  no invented copy added (beats reuse the site's existing honest lines).
  Its "real 3D" check does not apply: no 3D was promised for this site;
  the scroll moment is now the pinned film stage, which is real.
- `website_real_library_build` — changed: gsap, lenis and @gsap/react
  installed via npm and imported in shipped code (proof above); no
  library name cited as proof where only a name was used; no gated
  21st.dev copy attempted.

## Real library pulls (installed via npm, imported in shipped code)

1. **framer-motion 15.0.3** — `npm install framer-motion`
   - File: `src/components/BookReader.tsx` (AnimatePresence page-turn transitions),
     `src/components/Hero.tsx` (mascot gentle float animation).
   - Licence: MIT.
2. **lucide-react 1.96.0** — `npm install lucide-react`
   - File: all components, SVG icons (BookOpen, Eye, Heart, Sparkles, ChevronLeft/Right,
     ZoomIn/Out, Maximize/Minimize, Volume2/VolumeX, Menu, X, ArrowRight, CheckCircle2,
     ExternalLink, Palette, RefreshCw, Shapes, Image).
   - Licence: ISC.
3. **next/font (Baloo 2 + Nunito)** — built into Next.js, no install.
   - File: `src/app/layout.tsx`. Rounded display type + large readable text type.
4. **@rive-app/react-canvas 4.45.0** (pulls @rive-app/canvas 2.61.0) — `npm install @rive-app/react-canvas`
   - File: `src/components/RiveDino.tsx` (useRive, useStateMachineInput, Layout/Fit/Alignment).
     Loads `/dino.riv` when it exists; the file does not exist yet (see the Rigged Dino
     section above), so the layered Dino is what visitors see.
   - Licence: MIT.

## Re-implemented (not library pulls — built from the locked tokens)

- Section reveal on scroll: custom IntersectionObserver in `src/components/Reveal.tsx`
  (CSS `.js .reveal` gate so sections show by default without JS).
- BookReader page-turn / drag / keyboard / zoom / full-screen / read-aloud: custom,
  in `src/components/BookReader.tsx`, using the framer-motion pull above only for transitions.
- Nav, hero, glass cards, character lab, process strip, services, hire form, footer:
  custom, built to the plan and the locked tokens in `src/app/globals.css`.
- No shadcn / Magic UI / 21st.dev component was pulled. I did not attempt a gated
  21st.dev copy for this build: the page is driven by the plan's own reader and
  sections, and a signed-in browser copy was not available to me as a subagent.
  Nothing in the shipped page claims to be a library component.

## Skills consulted

- `website_handover_check` — read in full before building. Changed: sections visible
  by default with a JS-gated reveal (`.js .reveal`); every visible string re-read for
  invented facts (none — books empty, prices quote-only, no reviews/authors); every
  interactive named and wired (nav, pill bar, reader, form); mobile-first layout.
  Its "pinned stage" and "real 3D" checks do not apply here: the plan's scroll moment
  is the reader + reveals, and no 3D was promised for this site.
- `website_real_library_build` — read in full before building. Changed: framer-motion
  and lucide-react were installed via npm and imported in shipped files (proof above);
  no library name is cited as proof where only a name was used; no gated copy attempted.
- `verify_generated_images` — read before generating the mascot. Changed: mascot
  checked by reading the file back against the brief (fluffy blue baby dragon, big
  dark eyes, cream horns, tiny white claws, gentle smile, plain soft-blue background,
  no text) — all visible in the result; labelled in code as a site mascot stand-in,
  not a book illustration.

## Design skill search

- `muse.skill_search` for design/motion/handover found no other installed design
  skills beyond the two above (plus `verify_generated_images`). The Impeccable /
  MotionSites / Scrolltide skills named in the parent context were not present in
  this subagent's skill search results, so they were not consulted and are not claimed.
