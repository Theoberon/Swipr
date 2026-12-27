/*
 * dinoRig — the rig spec for Dino, shared by the Rive file and by
 * the code fallback. One source of truth, so the two versions agree
 * on names, inputs and timings.
 *
 * RIVE FILE (the real rig):
 *   source:  rive-dino/scene.rml in this repo, authored in Rive
 *            Markup Language and verified with the official Rive
 *            CLI 1.16.0 (verify 0 errors, rendered screenshots).
 *   publish: rive login (in a browser, a Rive account), then
 *            `rive . --publish` inside rive-dino/, then copy the
 *            signed file to public/dino.riv. The CLI will NOT save
 *            a .riv without a login — that is the only step left,
 *            and it needs Aurelius, not a script.
 *   runtime: @rive-app/react-canvas, src "/dino.riv"
 *   state machine: "Dino"
 *   inputs: lookX (number, -100..100, mouse x), lookY (number,
 *           -100..100, mouse y), tap (trigger), wave (trigger)
 *   states: Idle (loop: bob, breathe, blink), LookLeft /
 *           LookRight / LookUp / LookDown / LookCentre (1D blends
 *           driven by lookX / lookY), Happy (one-shot: hop, squash
 *           and stretch, mouth opens, happy blink), Wave (loop:
 *           right arm waves, head tilts).
 *
 * CODE FALLBACK (this file): a rigged-style state machine, NOT a
 * .riv file. It drives the existing layered 2D Dino
 * (InteractiveMascot.tsx) with the same states, inputs and
 * transitions, so the behaviour matches the Rive rig even while
 * public/dino.riv does not exist yet. When the .riv lands, the
 * RiveDino component takes over and this fallback only runs when
 * the .riv fails to load or reduced motion is on.
 *
 * States and transitions (same in both versions):
 *   idle  -- tap -->  happy -- 1.2s --> idle
 *   idle  -- wave ->  wave  -- 2.0s --> idle
 *   look is continuous, not a state: while idle, the pointer
 *   position drives head, pupils and arms directly.
 * A tap while happy or waving is ignored until the state settles,
 * so the bounce and the wave never fight each other.
 */

export type DinoRigState = "idle" | "happy" | "wave";

export const DINO_RIVE_SRC = "/dino.riv";
export const DINO_STATE_MACHINE = "Dino";
export const DINO_INPUT_LOOK_X = "lookX";
export const DINO_INPUT_LOOK_Y = "lookY";
export const DINO_INPUT_TAP = "tap";
export const DINO_INPUT_WAVE = "wave";

/** How long the one-shot states last before returning to idle. */
export const DINO_HAPPY_MS = 1200;
export const DINO_WAVE_MS = 2000;

/** Pure transition: which state follows a given event. */
export function dinoNextState(
  current: DinoRigState,
  event: "tap" | "wave" | "settle"
): DinoRigState {
  if (current !== "idle") return event === "settle" ? "idle" : current;
  if (event === "tap") return "happy";
  if (event === "wave") return "wave";
  return current;
}

import { useCallback, useEffect, useRef, useState } from "react";

/*
 * useDinoRig — the code fallback's state machine. Fires the
 * callbacks for the happy and wave animations and returns to idle
 * after the state's duration. Pointer position is not a state
 * here: it drives the look continuously while idle.
 */
export function useDinoRig(callbacks: {
  onHappy: () => void;
  onWave: () => void;
  disabled?: boolean;
}) {
  const { onHappy, onWave, disabled } = callbacks;
  const [state, setState] = useState<DinoRigState>("idle");
  const stateRef = useRef<DinoRigState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const go = useCallback(
    (event: "tap" | "wave") => {
      if (disabled) return;
      const next = dinoNextState(stateRef.current, event);
      if (next === stateRef.current) return;
      stateRef.current = next;
      setState(next);
      if (next === "happy") onHappy();
      if (next === "wave") onWave();
      const duration = next === "happy" ? DINO_HAPPY_MS : DINO_WAVE_MS;
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        stateRef.current = "idle";
        setState("idle");
      }, duration);
    },
    [disabled, onHappy, onWave]
  );

  const fireTap = useCallback(() => go("tap"), [go]);
  const fireWave = useCallback(() => go("wave"), [go]);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  return { state, fireTap, fireWave };
}
