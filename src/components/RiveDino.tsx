"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Alignment,
  Fit,
  Layout,
  useRive,
  useStateMachineInput,
} from "@rive-app/react-canvas";
import InteractiveMascot from "@/components/InteractiveMascot";
import {
  DINO_INPUT_LOOK_X,
  DINO_INPUT_LOOK_Y,
  DINO_INPUT_TAP,
  DINO_INPUT_WAVE,
  DINO_RIVE_SRC,
  DINO_STATE_MACHINE,
} from "@/components/dinoRig";

/*
 * RiveDino — Dino as a real rigged Rive animation.
 *
 * Loads /dino.riv (the rig authored in rive-dino/scene.rml) and
 * drives its "Dino" state machine: lookX / lookY numbers follow
 * the pointer, tap fires the happy state, scrolling into view
 * fires the wave state. If the .riv is missing or fails to load,
 * or reduced motion is on, the layered 2D Dino
 * (InteractiveMascot) is used instead — the page never shows a
 * broken canvas. No-JS: this component never mounts, the static
 * image in InteractiveMascot renders instead.
 *
 * Until public/dino.riv exists, this component always falls back.
 * That is deliberate: a rigged-style state machine in code is
 * honest, a fake .riv is not. See dinoRig.ts for how to publish
 * the real file.
 */

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export default function RiveDino({ variant = "hero" }: { variant?: "hero" | "poster" }) {
  const [failed, setFailed] = useState(false);
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const areaRef = useRef<HTMLDivElement>(null);
  const wavedRef = useRef(false);

  const { rive, RiveComponent } = useRive({
    src: DINO_RIVE_SRC,
    stateMachines: DINO_STATE_MACHINE,
    autoplay: true,
    layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
    onLoadError: () => setFailed(true),
  });

  const lookX = useStateMachineInput(rive, DINO_STATE_MACHINE, DINO_INPUT_LOOK_X);
  const lookY = useStateMachineInput(rive, DINO_STATE_MACHINE, DINO_INPUT_LOOK_Y);
  const tap = useStateMachineInput(rive, DINO_STATE_MACHINE, DINO_INPUT_TAP);
  const wave = useStateMachineInput(rive, DINO_STATE_MACHINE, DINO_INPUT_WAVE);

  // Wave once when Dino scrolls into view.
  useEffect(() => {
    const area = areaRef.current;
    if (!area || failed || reducedMotion) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !wavedRef.current) {
          wavedRef.current = true;
          wave?.fire();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(area);
    return () => observer.disconnect();
  }, [failed, reducedMotion, wave]);

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (reducedMotion) return;
      const area = areaRef.current;
      if (!area) return;
      const rect = area.getBoundingClientRect();
      const nx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      if (lookX) lookX.value = nx * 100;
      if (lookY) lookY.value = ny * 100;
    },
    [lookX, lookY, reducedMotion]
  );

  if (failed || reducedMotion) {
    return <InteractiveMascot variant={variant} />;
  }

  const isPoster = variant === "poster";

  return (
    <div
      ref={areaRef}
      className={`mascot-area${isPoster ? " mascot-area-poster" : ""} mascot-area-rive`}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        if (lookX) lookX.value = 0;
        if (lookY) lookY.value = 0;
      }}
    >
      <button
        type="button"
        className="mascot-button mascot-button-rive"
        onClick={() => tap?.fire()}
        aria-label="Dino, the site mascot. Tap for a happy bounce."
      >
        <RiveComponent
          style={{ width: "100%", height: "100%", display: "block" }}
          aria-label="Dino, a friendly fluffy blue baby dragon, the site mascot"
        />
      </button>
      {!isPoster && (
        <p className="mascot-hint">Move your mouse — Dino follows it. Tap him for a bounce.</p>
      )}
    </div>
  );
}
