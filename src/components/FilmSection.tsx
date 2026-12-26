"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { ArrowDown, ArrowRight, BookOpen } from "lucide-react";
import InteractiveMascot from "@/components/InteractiveMascot";

gsap.registerPlugin(ScrollTrigger);

/*
 * FilmSection — the cinematic scroll hero.
 *
 * Scrolling the 400vh track scrubs the video (scroll position ->
 * video.currentTime) while the stage stays pinned, with snap points
 * at [0, 0.25, 0.5, 0.75, 1] so the page settles at cinematic cuts.
 * Captions are real DOM text, one beat at a time, over a scrim.
 *
 * The video is NOT a test pattern. It is a slow Ken Burns pan
 * generated from the site's real mascot art (public/mascot.webp),
 * encoded all-intra. The mascot is a site mascot stand-in, NOT a
 * book illustration — see the note under beat 1.
 *
 * Fallbacks: reduced-motion or a failed video -> static mode
 * (poster + normal scrolling content, no scrub, no snap).
 * No-JS -> the first beat and the poster show by CSS default,
 * and every section below is visible by default.
 *
 * Deviation from the DeepSeek spec, on purpose: the spec pins the
 * stage with ScrollTrigger pin, but this site already pins with
 * CSS position: sticky (spec §4), so pinning twice would double
 * the track. The scrub tween and snap use the same track and the
 * same start/end, so the feel is identical.
 */

const BEATS = [
  {
    eyebrow: "Children's book illustrator",
    title: "Stories that stay with you, page after page.",
    text: "I illustrate children's books where one character stays the same, page after page.",
    note: "Site mascot, not a book page. The books below are illustrated from his real art, supplied separately.",
  },
  {
    eyebrow: "Character",
    title: "One character, every page.",
    text: "Same face, same outfit, same hair, from page one to the last page.",
  },
  {
    eyebrow: "Read it first",
    title: "Read it first.",
    text: "Open a whole book and read it here, before you ask me to illustrate yours.",
    link: { href: "#books", label: "See the books" },
  },
  {
    eyebrow: "Made for publishers",
    title: "Made for publishers.",
    text: "Print-ready files for KDP and IngramSpark, with a clear, kind process.",
    link: { href: "#process", label: "How it works" },
  },
  {
    eyebrow: "Hire",
    title: "Start your book.",
    text: "Tell me about your story, and I will reply within 24 hours.",
    link: { href: "#hire", label: "Tell me about your story" },
  },
];

export default function FilmSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const staticMode = reducedMotion || videoFailed;

  useGSAP(
    () => {
      const track = trackRef.current;
      const video = videoRef.current;
      if (!track || !video) return;

      // In static mode there is nothing to animate: no Lenis, no
      // scrub, no snap. Content scrolls normally.
      if (staticMode) {
        ScrollTrigger.refresh();
        return;
      }

      // --- 1. Smooth scroll, synced to ScrollTrigger ---
      const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // Anchor links: let Lenis glide to them instead of jumping.
      const onAnchorClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
        if (!a) return;
        const target = document.querySelector(a.getAttribute("href") || "");
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target as HTMLElement, { offset: -70 });
        }
      };
      document.addEventListener("click", onAnchorClick);

      // --- 2. Video scrubbing (created once metadata is ready) ---
      video.pause();
      let scrub: gsap.core.Tween | null = null;
      const makeScrub = () => {
        if (!video.duration || !Number.isFinite(video.duration)) return;
        scrub = gsap.to(video, {
          currentTime: video.duration,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            anticipatePin: 1,
          },
        });
      };
      if (video.readyState >= 1) makeScrub();
      else video.addEventListener("loadedmetadata", makeScrub, { once: true });

      // --- 3. Scene snap points (the "cinematic cut" feel) ---
      const snap = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        snap: {
          snapTo: [0, 0.25, 0.5, 0.75, 1],
          duration: { min: 0.25, max: 0.6 },
          delay: 0.1,
          ease: "power2.inOut",
        },
      });

      // --- 4. Captions: one beat at a time, over the film ---
      const beats = gsap.utils.toArray<HTMLElement>(".film-beat", track);
      const progress = track.querySelector<HTMLElement>(".film-progress-bar");
      const hint = track.querySelector<HTMLElement>(".film-hint");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      // Beat 1 is visible at rest; it fades out as beat 2 arrives.
      tl.to(beats[0], { opacity: 0, y: -40, duration: 0.08, ease: "none" }, 0.12);
      for (let i = 1; i < beats.length; i++) {
        tl.fromTo(
          beats[i],
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.08, ease: "none" },
          i * 0.2
        );
        if (i < beats.length - 1) {
          tl.to(beats[i], { opacity: 0, y: -40, duration: 0.08, ease: "none" }, (i + 1) * 0.2 - 0.08);
        }
      }
      if (progress) tl.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, 0);
      if (hint) tl.to(hint, { opacity: 0, duration: 0.04, ease: "none" }, 0.02);

      // Keep measurements honest after fonts and images arrive.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);

      return () => {
        window.removeEventListener("load", refresh);
        document.removeEventListener("click", onAnchorClick);
        snap.kill();
        scrub?.scrollTrigger?.kill();
        scrub?.kill();
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    },
    { scope: sectionRef, dependencies: [staticMode] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`film${staticMode ? " film-static" : ""}`}
      aria-label="Introduction film: scroll to play"
    >
      <div className="scroll-track" ref={trackRef}>
        <div className="sticky-stage">
          <video
            ref={videoRef}
            className="scrub-video"
            muted
            playsInline
            preload="auto"
            poster="/mascot.webp"
            aria-label="A friendly fluffy blue baby dragon, the site mascot, slowly coming closer as you scroll"
            onError={() => setVideoFailed(true)}
          >
            <source media="(max-width: 768px)" src="/scrub-mobile.mp4" type="video/mp4" />
            <source src="/scrub.mp4" type="video/mp4" />
          </video>
          {/* Poster fallback: in static mode (reduced motion or a
             failed video) the interactive mascot stands in for the
             poster — same image, and it still follows the pointer.
             Otherwise the plain poster image stays, hidden by CSS
             until it is needed. */}
          {staticMode ? (
            <InteractiveMascot variant="poster" />
          ) : (
            <Image
              src="/mascot.webp"
              alt="A friendly fluffy blue baby dragon, the site mascot"
              fill
              priority
              className="film-poster"
            />
          )}
          <div className="film-scrim" aria-hidden />

          <div className="content-overlay">
            {BEATS.map((b, i) => (
              <div key={b.title} className="film-beat">
                <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-white/85">{b.eyebrow}</p>
                <h1 className="mt-4 max-w-3xl text-[clamp(40px,6vw,68px)] font-extrabold leading-[1.02] text-white">
                  {b.title}
                </h1>
                <p className="mt-5 max-w-xl text-lg text-white/90">{b.text}</p>
                {b.note && <p className="mt-4 max-w-xl text-sm text-white/70">{b.note}</p>}
                {b.link && (
                  <a
                    href={b.link.href}
                    className="pointer-events-auto mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-night"
                  >
                    {b.link.label} <ArrowRight size={18} aria-hidden />
                  </a>
                )}
                {i === BEATS.length - 1 && (
                  <a
                    href="#books"
                    className="pointer-events-auto ml-3 mt-7 inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-bold text-white"
                  >
                    <BookOpen size={18} aria-hidden /> Read the books
                  </a>
                )}
              </div>
            ))}
          </div>

          <p className="film-hint" aria-hidden>
            Scroll to play the film <ArrowDown size={16} />
          </p>
          <div className="film-progress" aria-hidden>
            <div className="film-progress-bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
