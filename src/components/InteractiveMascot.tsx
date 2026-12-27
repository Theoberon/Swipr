"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useDinoRig } from "@/components/dinoRig";

/*
 * InteractiveMascot — Dino, the site mascot, reacting to the pointer,
 * now in true layers, all cut from the SAME original image
 * (public/mascot.webp), so the face, colours and proportions match
 * exactly — there is no second dragon in the stack.
 *
 * Why not generated layers: one generated head layer was tried and
 * checked back against the original. It was close in colour but it
 * was NOT the same dragon — upright and front-facing where the
 * original head is tilted with asymmetric eyes, and it came back as
 * RGB with a white background, no alpha at all, so it could not be
 * a layer. It was deleted, not shipped. Pixel segmentation of the
 * original was tried next and also failed: the light fur on top of
 * the head and the snout is the same colour as the sky background,
 * so any cut left holes in the snout and a halo above the head.
 *
 * The layers that ship, all from the original image:
 *   base — the full original image, unchanged.
 *   head — the same full image again, under a feathered elliptical
 *          mask around the head, transform-origin at the neck. At
 *          rest it is pixel-identical to the base, so there is no
 *          seam; in motion it turns a few degrees more than the
 *          body, and the soft mask edge reads as fur, not a cut.
 *   eyes — SVG eyes drawn to the original's exact measured eye
 *          boxes (left eye centre 647,739, 115x128; right eye centre
 *          925,837, 136x113, in the 1408x1760 image). They sit inside
 *          the head layer, so they move with the head, and they cover
 *          the original eyes completely. The pupils inside them
 *          follow the pointer further, and the eyes blink on their
 *          own every few seconds.
 *   arms — the same full image again, under two feathered masks
 *          around the left and right arms, transform-origin at the
 *          shoulders. They lift and wave on a tap, and lean slightly
 *          with the pointer.
 *
 * Whole-mascot motion (kept from before), on separate layers so no
 * two animations fight over the same transform:
 *   outer  — pointer parallax: x/y translate, rotate, scale (GSAP
 *            quickTo, smoothed, never a raw style set)
 *   middle — idle float: a slow sine bob while the mouse is still
 *   inner  — click bounce: squash-and-stretch, elastic back
 * Bubbles behind the mascot parallax in the opposite direction, at
 * different depths, so the scene has depth.
 *
 * States: this is now driven by the rigged-style state machine
 * in dinoRig.ts — idle (bob, breathe, blink), look (pointer
 * drives head, pupils and arms while idle), happy (tap: squash,
 * hop, happy blink, arms lift), wave (scroll into view: right
 * arm waves). Same states, inputs and timings as the Rive rig
 * in rive-dino/scene.rml, so swapping in the real .riv later
 * changes nothing about the behaviour.
 *
 * Pointer tracking is scoped to this component's own area only — it
 * never listens on the whole page and never hijacks scrolling.
 * Touch: dragging the mascot moves it; vertical scrolling still
 * works (touch-action: pan-y). No fine pointer? Device orientation
 * tilts it instead, when the device sends events.
 *
 * Reduced motion: no mouse-follow, no idle float, no bounce, no
 * blink — the mascot renders static. No-JS: the image and the SVG
 * eyes render static too, at rest, which is the original face.
 *
 * Dino is a site mascot stand-in, NOT a book illustration.
 */

const BUBBLES: {
  size: number;
  top: string;
  left?: string;
  right?: string;
  depth: number;
  delay: number;
}[] = [
  { size: 92, top: "6%", left: "4%", depth: 0.9, delay: 0 },
  { size: 56, top: "18%", right: "6%", depth: 1.4, delay: 0.6 },
  { size: 34, top: "62%", left: "10%", depth: 0.6, delay: 1.1 },
  { size: 44, top: "70%", right: "12%", depth: 1.1, delay: 0.3 },
  { size: 24, top: "38%", left: "16%", depth: 1.8, delay: 1.5 },
  { size: 20, top: "8%", right: "26%", depth: 1.6, delay: 0.9 },
];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/* Eye boxes, measured from the original image (1408x1760). */
const EYES = [
  { cx: 647, cy: 739, rx: 66, ry: 74, ix: 54, iy: 62, hl: { x: 668, y: 706 } },
  { cx: 925, cy: 837, rx: 76, ry: 66, ix: 62, iy: 54, hl: { x: 948, y: 810 } },
] as const;

export default function InteractiveMascot({
  variant = "hero",
}: {
  variant?: "hero" | "poster";
}) {
  const areaRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const bounceRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const armLRef = useRef<HTMLDivElement>(null);
  const armRRef = useRef<HTMLDivElement>(null);
  const pupilRefs = useRef<(SVGGElement | null)[]>([]);
  const eyeRefs = useRef<(SVGGElement | null)[]>([]);
  const bubbleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const draggingRef = useRef(false);
  const interactedRef = useRef(false);

  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Apply a normalised pointer position (-1..1 on each axis).
  // Kept in a ref-stable callback so listeners can share it.
  const applyPointer = useCallback(
    (nx: number, ny: number) => {
      const outer = outerRef.current;
      if (!outer || reducedMotion) return;
      const x = clamp(nx, -1, 1);
      const y = clamp(ny, -1, 1);
      const dist = clamp(Math.hypot(x, y) / Math.SQRT2, 0, 1);
      const o = outer as unknown as Record<string, gsap.QuickToFunc>;
      // Whole body: translate toward the pointer, max 28px across /
      // 20px down, tilt up to 5deg, grow slightly as it comes close.
      o.__xTo?.(x * 28);
      o.__yTo?.(y * 20);
      o.__rTo?.(x * 5);
      o.__sTo?.(1.06 - dist * 0.06);
      // Head: turns further than the body — up to 7deg, plus a
      // small slide of its own, so head and body separate.
      const h = headRef.current as unknown as Record<string, gsap.QuickToFunc> | null;
      h?.__rTo?.(x * 7);
      h?.__xTo?.(x * 10);
      h?.__yTo?.(y * 6);
      // Pupils: follow the pointer furthest, clamped inside the eye.
      pupilRefs.current.forEach((p) => {
        if (!p) return;
        const pp = p as unknown as Record<string, gsap.QuickToFunc>;
        pp.__xTo?.(x * 12);
        pp.__yTo?.(y * 9);
      });
      // Arms: lean a touch with the pointer.
      const al = armLRef.current as unknown as Record<string, gsap.QuickToFunc> | null;
      const ar = armRRef.current as unknown as Record<string, gsap.QuickToFunc> | null;
      al?.__rTo?.(x * 3);
      ar?.__rTo?.(x * 3);
      // Bubbles drift the other way, deeper bubbles further.
      bubbleRefs.current.forEach((b, i) => {
        if (!b) return;
        const depth = BUBBLES[i]?.depth ?? 1;
        const bb = b as unknown as Record<string, gsap.QuickToFunc>;
        bb.__xTo?.(-x * 14 * depth);
        bb.__yTo?.(-y * 10 * depth);
      });
    },
    [reducedMotion]
  );

  const resetPointer = useCallback(() => {
    if (reducedMotion) return;
    const set = (el: unknown, x = 0, y = 0, r = 0, s?: number) => {
      const e = el as unknown as Record<string, gsap.QuickToFunc> | null;
      e?.__xTo?.(x);
      e?.__yTo?.(y);
      e?.__rTo?.(r);
      if (s !== undefined) e?.__sTo?.(s);
    };
    set(outerRef.current, 0, 0, 0, 1);
    set(headRef.current);
    set(armLRef.current);
    set(armRRef.current);
    pupilRefs.current.forEach((p) => set(p));
    bubbleRefs.current.forEach((b) => set(b));
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const outer = outerRef.current;
    const floatEl = floatRef.current;
    const head = headRef.current;
    const armL = armLRef.current;
    const armR = armRRef.current;
    if (!outer || !floatEl || !head || !armL || !armR) return;
    const bubbles = bubbleRefs.current;

    // One smoothed setter per property — GSAP lerps toward the
    // target over 0.6s (power3.out), so fast mouse moves glide
    // instead of snapping.
    const quick = (el: HTMLElement | SVGGElement, props: string[], duration: number) => {
      const e = el as unknown as Record<string, gsap.QuickToFunc>;
      const key: Record<string, string> = { x: "__xTo", y: "__yTo", rotation: "__rTo", scale: "__sTo" };
      props.forEach((p) => {
        e[key[p] ?? `__${p}To`] = gsap.quickTo(el, p as never, { duration, ease: "power3.out" });
      });
    };
    quick(outer, ["x", "y", "rotation", "scale"], 0.6);
    quick(head, ["x", "y", "rotation"], 0.6);
    quick(armL, ["rotation"], 0.7);
    quick(armR, ["rotation"], 0.7);
    pupilRefs.current.forEach((p) => {
      if (p) quick(p, ["x", "y"], 0.35);
    });
    bubbles.forEach((b) => {
      if (b) quick(b, ["x", "y"], 0.9);
    });

    // Idle float: a soft bob on the middle layer only, so it never
    // fights the pointer transform on the outer layer. (Bubbles
    // drift on their own via a CSS animation on an inner span —
    // their parallax runs on the outer span, same split.)
    const idle = gsap.to(floatEl, {
      y: -10,
      duration: 2.4,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });

    // Blink on his own, every 2.8–5 seconds: eyes shut briefly.
    let blinkTimer: ReturnType<typeof setTimeout> | undefined;
    const scheduleBlink = () => {
      blinkTimer = setTimeout(
        () => {
          const eyes = eyeRefs.current.filter(Boolean);
          if (eyes.length) {
            gsap
              .timeline()
              .to(eyes, { scaleY: 0.08, duration: 0.07, ease: "power2.in" })
              .to(eyes, { scaleY: 1, duration: 0.14, ease: "power2.out" });
          }
          scheduleBlink();
        },
        2800 + Math.random() * 2200
      );
    };
    scheduleBlink();

    // Touch without a mouse: tilt the phone and Dino leans with it.
    // Only used until the visitor actually drags, and only if the
    // device sends orientation events (no permission prompt here).
    const finePointer =
      typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (finePointer || interactedRef.current || e.gamma == null || e.beta == null) return;
      applyPointer(clamp(e.gamma / 25, -1, 1), clamp((e.beta - 45) / 25, -1, 1));
    };
    window.addEventListener("deviceorientation", onOrientation);

    return () => {
      idle.kill();
      if (blinkTimer) clearTimeout(blinkTimer);
      window.removeEventListener("deviceorientation", onOrientation);
      gsap.killTweensOf([outer, floatEl, head, armL, armR, ...bubbles]);
    };
  }, [reducedMotion, applyPointer]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reducedMotion) return;
    interactedRef.current = true;
    // Touch: only follow while actually dragging the mascot, so a
    // normal vertical scroll is never hijacked.
    if (e.pointerType === "touch" && !draggingRef.current) return;
    const area = areaRef.current;
    if (!area) return;
    const rect = area.getBoundingClientRect();
    applyPointer(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      ((e.clientY - rect.top) / rect.height) * 2 - 1
    );
  };

  const waveArms = useCallback((leftAngle: number, rightAngle: number) => {
    const wave = (el: HTMLDivElement | null, angle: number) => {
      if (!el) return;
      gsap
        .timeline()
        .to(el, { rotation: angle, duration: 0.25, ease: "power2.out" })
        .to(el, { rotation: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
    };
    wave(armLRef.current, leftAngle);
    wave(armRRef.current, rightAngle);
  }, []);

  // Rigged-style state machine (dinoRig.ts): happy and wave are
  // states with a duration, not one-off effects. A tap while
  // happy or waving is ignored until the state settles, so the
  // bounce and the wave never fight each other. Same states,
  // inputs and timings as the Rive rig in rive-dino/scene.rml.
  const runHappy = useCallback(() => {
    const inner = bounceRef.current;
    if (!inner || reducedMotion) return;
    // Squash, stretch, hop — then settle elastically. The inner
    // layer only, so it never fights the pointer or idle layers.
    gsap
      .timeline()
      .to(inner, { scaleY: 0.82, scaleX: 1.12, y: 6, duration: 0.12, ease: "power2.in" })
      .to(inner, { scaleY: 1.06, scaleX: 0.96, y: -18, duration: 0.22, ease: "power2.out" })
      .to(inner, { scaleY: 1, scaleX: 1, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" });
    // Arms lift on a tap: left up, right up, then settle.
    waveArms(-10, 10);
    // A happy blink on a tap, too.
    const eyes = eyeRefs.current.filter(Boolean);
    if (eyes.length) {
      gsap
        .timeline()
        .to(eyes, { scaleY: 0.08, duration: 0.07, ease: "power2.in" })
        .to(eyes, { scaleY: 1, duration: 0.14, ease: "power2.out" });
    }
  }, [reducedMotion, waveArms]);

  const runWave = useCallback(() => {
    if (reducedMotion) return;
    // Right arm waves twice, left arm lifts once — the wave state.
    waveArms(-10, 10);
    setTimeout(() => waveArms(0, 10), 350);
  }, [reducedMotion, waveArms]);

  const rig = useDinoRig({
    onHappy: runHappy,
    onWave: runWave,
    disabled: reducedMotion,
  });
  // fireWave is stable (useCallback in the rig hook); the rig
  // object itself is new every render, so depend on the function.
  const { fireWave } = rig;

  // Wave once when Dino scrolls into view — the wave state's
  // second trigger, matching the Rive rig.
  useEffect(() => {
    if (reducedMotion) return;
    const area = areaRef.current;
    if (!area) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fireWave();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(area);
    return () => observer.disconnect();
    // fireWave is stable (useCallback in the rig hook); re-running
    // on every render would re-arm the wave while in view.
  }, [reducedMotion, fireWave]);

  const isPoster = variant === "poster";

  return (
    <div
      ref={areaRef}
      className={`mascot-area${isPoster ? " mascot-area-poster" : ""}`}
      onPointerMove={onPointerMove}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") draggingRef.current = true;
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
      onPointerLeave={() => {
        draggingRef.current = false;
        resetPointer();
      }}
    >
      {/* Bubbles: opposite-direction parallax, different depths. */}
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          ref={(el) => {
            bubbleRefs.current[i] = el;
          }}
          className={`mascot-bubble mascot-bubble-${i % 3}`}
          style={{
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            right: b.right,
          }}
          aria-hidden
        >
          <span
            className="mascot-bubble-inner"
            style={{ animationDelay: `${b.delay}s`, animationDuration: `${2.6 + i * 0.4}s` }}
          />
        </span>
      ))}

      {/* The mascot itself: a button, so tap/keyboard can bounce it. */}
      <button
        type="button"
        className="mascot-button"
        onClick={() => rig.fireTap()}
        aria-label="Dino, the site mascot. Tap for a happy bounce."
      >
        <div ref={outerRef} className="mascot-outer">
          <div ref={floatRef} className="mascot-float">
            <div ref={bounceRef} className="mascot-bounce">
              <div className="mascot-stack">
                {/* Base: the full original image, unchanged. */}
                <Image
                  src="/mascot.webp"
                  alt="Dino, a friendly fluffy blue baby dragon, the site mascot"
                  width={1408}
                  height={1760}
                  sizes="(max-width: 768px) 78vw, 420px"
                  priority={variant === "hero"}
                  className="mascot-img"
                />
                {/* Arms: same image, feathered masks around each arm. */}
                <div ref={armLRef} className="mascot-layer mascot-arm-l" aria-hidden>
                  <Image src="/mascot.webp" alt="" width={1408} height={1760} className="mascot-img" />
                </div>
                <div ref={armRRef} className="mascot-layer mascot-arm-r" aria-hidden>
                  <Image src="/mascot.webp" alt="" width={1408} height={1760} className="mascot-img" />
                </div>
                {/* Head: same image, feathered elliptical mask around
                    the head, origin at the neck. The SVG eyes live
                    inside it, so they move with the head. */}
                <div ref={headRef} className="mascot-layer mascot-head" aria-hidden>
                  <Image src="/mascot.webp" alt="" width={1408} height={1760} className="mascot-img" />
                  <svg
                    className="mascot-eyes"
                    viewBox="0 0 1408 1760"
                    aria-hidden
                    focusable="false"
                  >
                    <defs>
                      <radialGradient id="dino-iris" cx="42%" cy="38%" r="75%">
                        <stop offset="0%" stopColor="#241024" />
                        <stop offset="55%" stopColor="#1a0c1c" />
                        <stop offset="100%" stopColor="#4a2438" />
                      </radialGradient>
                    </defs>
                    {EYES.map((eye, i) => (
                      <g
                        key={i}
                        ref={(el) => {
                          eyeRefs.current[i] = el;
                        }}
                        className="mascot-eye"
                      >
                        <ellipse cx={eye.cx} cy={eye.cy} rx={eye.rx} ry={eye.ry} fill="#fdfbf7" />
                        <ellipse
                          cx={eye.cx}
                          cy={eye.cy}
                          rx={eye.rx}
                          ry={eye.ry}
                          fill="none"
                          stroke="rgba(20,38,77,0.18)"
                          strokeWidth="3"
                        />
                        <g
                          ref={(el) => {
                            pupilRefs.current[i] = el;
                          }}
                        >
                          <ellipse cx={eye.cx} cy={eye.cy} rx={eye.ix} ry={eye.iy} fill="url(#dino-iris)" />
                          <ellipse cx={eye.cx} cy={eye.cy} rx={eye.ix * 0.55} ry={eye.iy * 0.55} fill="#0d060f" />
                          <circle cx={eye.hl.x} cy={eye.hl.y} r={13} fill="#ffffff" opacity="0.95" />
                          <circle cx={eye.cx - 20} cy={eye.cy + 22} r={6} fill="#ffffff" opacity="0.45" />
                        </g>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>

      {!isPoster && (
        <p className="mascot-hint">
          Move your mouse — Dino follows it. Tap him for a bounce.
        </p>
      )}
    </div>
  );
}
