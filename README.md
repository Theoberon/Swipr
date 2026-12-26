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
