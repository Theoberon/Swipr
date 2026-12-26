"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

/*
 * InteractiveMascot — Dino, the site mascot, reacting to the pointer.
 *
 * The mascot is a single flat image (public/mascot.webp), so there
 * are no separate eye/head layers to move on their own — the whole
 * body leans, slides and tilts toward the pointer instead, which is
 * the honest reaction a single image can give.
 *
 * Layers, so no two animations fight over the same transform:
 *   outer  — pointer parallax: x/y translate, rotate, scale (GSAP
 *            quickTo, so every move is smoothed, never a raw style set)
 *   middle — idle float: a slow sine bob while the mouse is still
 *   inner  — click bounce: squash-and-stretch, elastic back
 * Bubbles behind the mascot parallax in the opposite direction, at
 * different depths, so the scene has depth.
 *
 * Pointer tracking is scoped to this component's own area only — it
 * never listens on the whole page and never hijacks scrolling.
 * Touch: dragging the mascot moves it; vertical scrolling still
 * works (touch-action: pan-y). No fine pointer? Device orientation
 * tilts it instead, when the device sends events.
 *
 * Reduced motion: no mouse-follow, no idle float, no bounce — the
 * mascot renders static. No-JS: the image renders static too.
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

export default function InteractiveMascot({
  variant = "hero",
}: {
  variant?: "hero" | "poster";
}) {
  const areaRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const bounceRef = useRef<HTMLDivElement>(null);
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
      // Translate toward the pointer, max 28px across / 20px down,
      // tilt up to 5deg toward it, and grow slightly as it comes close.
      (outer as unknown as { __xTo?: gsap.QuickToFunc }).__xTo?.(x * 28);
      (outer as unknown as { __yTo?: gsap.QuickToFunc }).__yTo?.(y * 20);
      (outer as unknown as { __rTo?: gsap.QuickToFunc }).__rTo?.(x * 5);
      (outer as unknown as { __sTo?: gsap.QuickToFunc }).__sTo?.(1.06 - dist * 0.06);
      // Bubbles drift the other way, deeper bubbles further.
      bubbleRefs.current.forEach((b, i) => {
        if (!b) return;
        const depth = BUBBLES[i]?.depth ?? 1;
        const bx = (b as unknown as { __xTo?: gsap.QuickToFunc }).__xTo;
        const by = (b as unknown as { __yTo?: gsap.QuickToFunc }).__yTo;
        bx?.(-x * 14 * depth);
        by?.(-y * 10 * depth);
      });
    },
    [reducedMotion]
  );

  const resetPointer = useCallback(() => {
    const outer = outerRef.current;
    if (!outer || reducedMotion) return;
    (outer as unknown as { __xTo?: gsap.QuickToFunc }).__xTo?.(0);
    (outer as unknown as { __yTo?: gsap.QuickToFunc }).__yTo?.(0);
    (outer as unknown as { __rTo?: gsap.QuickToFunc }).__rTo?.(0);
    (outer as unknown as { __sTo?: gsap.QuickToFunc }).__sTo?.(1);
    bubbleRefs.current.forEach((b) => {
      (b as unknown as { __xTo?: gsap.QuickToFunc }).__xTo?.(0);
      (b as unknown as { __yTo?: gsap.QuickToFunc }).__yTo?.(0);
    });
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const outer = outerRef.current;
    const floatEl = floatRef.current;
    if (!outer || !floatEl) return;
    const bubbles = bubbleRefs.current;

    // One smoothed setter per property — GSAP lerps toward the
    // target over 0.6s (power3.out), so fast mouse moves glide
    // instead of snapping.
    const o = outer as unknown as Record<string, gsap.QuickToFunc>;
    o.__xTo = gsap.quickTo(outer, "x", { duration: 0.6, ease: "power3.out" });
    o.__yTo = gsap.quickTo(outer, "y", { duration: 0.6, ease: "power3.out" });
    o.__rTo = gsap.quickTo(outer, "rotation", { duration: 0.7, ease: "power3.out" });
    o.__sTo = gsap.quickTo(outer, "scale", { duration: 0.6, ease: "power3.out" });
    bubbles.forEach((b) => {
      if (!b) return;
      const bb = b as unknown as Record<string, gsap.QuickToFunc>;
      bb.__xTo = gsap.quickTo(b, "x", { duration: 0.9, ease: "power3.out" });
      bb.__yTo = gsap.quickTo(b, "y", { duration: 0.9, ease: "power3.out" });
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
      window.removeEventListener("deviceorientation", onOrientation);
      gsap.killTweensOf([outer, floatEl, ...bubbles]);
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

  const bounce = () => {
    const inner = bounceRef.current;
    if (!inner || reducedMotion) return;
    // Squash, stretch, hop — then settle elastically. The inner
    // layer only, so it never fights the pointer or idle layers.
    gsap
      .timeline()
      .to(inner, { scaleY: 0.82, scaleX: 1.12, y: 6, duration: 0.12, ease: "power2.in" })
      .to(inner, { scaleY: 1.06, scaleX: 0.96, y: -18, duration: 0.22, ease: "power2.out" })
      .to(inner, { scaleY: 1, scaleX: 1, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" });
  };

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
        onClick={bounce}
        aria-label="Dino, the site mascot. Tap for a happy bounce."
      >
        <div ref={outerRef} className="mascot-outer">
          <div ref={floatRef} className="mascot-float">
            <div ref={bounceRef} className="mascot-bounce">
              <Image
                src="/mascot.webp"
                alt="Dino, a friendly fluffy blue baby dragon, the site mascot"
                width={1408}
                height={1760}
                sizes="(max-width: 768px) 78vw, 420px"
                priority={variant === "hero"}
                className="mascot-img"
              />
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
