# Oberon Illustrates — Children's Book Illustrator

Next.js 15, App Router, TypeScript, Tailwind 3.4. Run it with:

```bash
npm install
npm run dev
```

## The cinematic film hero

The home page opens with a scroll-driven film (`src/components/FilmSection.tsx`):
scrolling a 400vh track scrubs a short video (scroll position →
`video.currentTime`), the stage stays pinned with CSS `position: sticky`,
snap points settle the page at [0, 0.25, 0.5, 0.75, 1], and five caption
beats fade in and out as real DOM text over a scrim. GSAP 3 + ScrollTrigger
is the animation core, Lenis provides smooth scrolling synced to
ScrollTrigger (`@gsap/react` `useGSAP` wires it up in React).

Reduced-motion or a failed video falls back to a static poster + normal
scrolling content. With no JS, the first beat and the poster show by CSS
default and every section below is visible.

## The scrub video — how it was made

No test-pattern clip is used anywhere. The video is a slow Ken Burns pan
generated from the site's real mascot art (`public/mascot.webp`), encoded
all-intra (every frame a keyframe, `-g 1`) so seeking does not lag or smear:

```bash
# Desktop: 1920x1080, 4 s, 30 fps, CRF 24 (first try at CRF 18 was 16 MB, over budget)
ffmpeg -y -loop 1 -i public/mascot.webp \
  -vf "scale=1920:2400,zoompan=z='min(zoom+0.0022,1.4)':d=120:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=30,format=yuv420p" \
  -t 4 -c:v libx264 -crf 24 -g 1 -pix_fmt yuv420p public/scrub.mp4

# Mobile: 1280x720, 4 s, 30 fps, CRF 26
ffmpeg -y -loop 1 -i public/mascot.webp \
  -vf "scale=1280:1600,zoompan=z='min(zoom+0.0022,1.4)':d=120:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1280x720:fps=30,format=yuv420p" \
  -t 4 -c:v libx264 -crf 26 -g 1 -pix_fmt yuv420p public/scrub-mobile.mp4
```

Verified with ffprobe: both clips are 4.0 s, 120 frames, all 120 frames
keyframes. Sizes: `scrub.mp4` 5.4 MB (budget ≤ 8 MB), `scrub-mobile.mp4`
1.9 MB. The mobile clip is served via `<source media="(max-width: 768px)">`.

## How to swap in a real video

1. Drop the real clip in as `public/scrub.mp4` (and a 1280x720 version as
   `public/scrub-mobile.mp4`).
2. Re-encode all-intra so scrubbing stays smooth:
   `ffmpeg -i input.mp4 -vcodec libx264 -crf 18 -g 1 -pix_fmt yuv420p public/scrub.mp4`
   (raise the CRF or shorten the clip if it goes over 8 MB; keep it 3–6 s).
3. Update the video's `aria-label` in `src/components/FilmSection.tsx` to
   describe the new scene, and the poster (`poster="/mascot.webp"`) to a
   still from the new clip. Nothing else changes: the scrub tween reads
   `video.duration`, and the five beats are timed by scroll progress, not
   by clip length.

## Books

The site is built to hold 3 complete books. Book data lives in
`src/data/books.ts` — currently an empty array, on purpose. Do not invent
books, titles, authors, stories, characters, ages, page counts, reviews
or prices. Adding a book means adding a folder of page images under
`public/books/[slug]/` and one entry in `src/data/books.ts`.

## Rigged Dino — Rive

Dino is rigged, in two layers that share one spec
(`src/components/dinoRig.ts` — state machine name, inputs, states,
timings, so both layers behave the same).

**The real rig — authored, not yet a file.** `rive-dino/scene.rml`
is a vector redraw of Dino (fluffy blue baby dragon, big dark
eyes, cream horns, cream belly, white claws — same colours and
proportions as `public/mascot.webp`), authored in Rive Markup
Language with the official Rive CLI 1.16.0. It verifies clean
(0 errors, 0 warnings) and renders correctly headlessly — idle
frame checked by eye. State machine "Dino", inputs lookX / lookY
(numbers, -100..100, pointer position), tap / wave (triggers).
States: Idle (bob, breathe, blink), LookLeft / LookRight / LookUp /
LookDown / LookCentre (1D blends on lookX / lookY), Happy (hop,
squash and stretch, mouth opens, happy blink), Wave (right arm
waves, head tilts). A `data-dump` from the CLI confirmed the
runtime sees all four inputs.

**Why there is no `public/dino.riv` yet.** The official CLI can
author, verify and render RML without an account, but it will NOT
save a signed `.riv` without one: `rive . --verify` succeeds and
reports `"riv": null, "bytes": 0`, "not signed in, so no .riv file
is saved. To publish one for an app or a web page, run: rive
login". `rive . --publish` says "Not logged in. Run: rive login".
So the last step needs Aurelius in a browser: sign in to a Rive
account, then in this repo run `rive . --publish` inside
`rive-dino/` and copy the signed file to `public/dino.riv`. That
is the whole remaining manual step — nothing else in the site
changes, the wiring is already in place.

Two RML quirks found by testing, recorded in `scene.rml` too:
keyframes are ABSOLUTE values, not offsets (Idle keys Dino y as
380/374, not 0/-6), and the first child of a parent draws ON TOP
(proved with overlapping circles), so children are listed
front-to-back in the file. A Shape nested two Nodes deep did not
render in the CLI build, so the face is flat: every head part is
a Shape directly under the Head node.

**A second route to a .riv exists but was not run.** The
third-party tool `rive-rs-cli` (George-RD, MIT) writes real
`.riv` files from JSON, validates them and renders them with the
real Rive runtime — but building it from source was blocked in
this session by an execution-risk check on the cloned code, so
it was not built, run or used. If Aurelius approves running it,
the scene would need re-authoring as its JSON SceneSpec (a second
authoring of the same rig), then `generate` + `validate` + `render`
before anything ships. The official CLI publish above is the
simpler route. The `@stevysmith/rive-generator` package cannot
do this rig at all: it writes shapes and linear animations only,
no state machines.

**What ships today — the rigged-style state machine.** Until
`public/dino.riv` exists, `src/components/DinoMascot.tsx` checks
for it with a HEAD request and, finding none, renders the layered
2D Dino (`src/components/InteractiveMascot.tsx`), now driven by
the state machine in `src/components/dinoRig.ts`: idle (bob,
breathe, blink), look (pointer drives head, pupils, arms while
idle), happy (tap: squash, hop, happy blink, arms lift),
wave (scroll into view: right arm waves). `RiveDino.tsx`
(`@rive-app/react-canvas`) is the component that takes over once
the file lands — same state machine name, same inputs, mouse
position as lookX/lookY, tap as a trigger, wave on scroll into
view, layered Dino as fallback on load failure or reduced motion.
Labelled honestly in code: "rigged-style state machine, not a
.riv file".
