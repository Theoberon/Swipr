"use client";

import { useEffect, useState } from "react";
import InteractiveMascot from "@/components/InteractiveMascot";
import RiveDino from "@/components/RiveDino";
import { DINO_RIVE_SRC } from "@/components/dinoRig";

/*
 * DinoMascot — the one place the site renders Dino.
 *
 * Picks the rigged Rive Dino when public/dino.riv actually
 * exists, and the layered 2D Dino (InteractiveMascot, driven by
 * the rigged-style state machine in dinoRig.ts) when it does not.
 * The check is a HEAD request, so a missing file never reaches
 * the Rive runtime and never throws a console error on the page.
 *
 * Today, /dino.riv does not exist yet — the rig is authored in
 * rive-dino/scene.rml and verified with the official Rive CLI,
 * but saving a signed .riv needs a Rive account login
 * (see dinoRig.ts). So the layered Dino is what visitors see,
 * with the same idle / look / happy / wave behaviour, until the
 * .riv is published and dropped into public/.
 */
export default function DinoMascot({ variant = "hero" }: { variant?: "hero" | "poster" }) {
  const [rivAvailable, setRivAvailable] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(DINO_RIVE_SRC, { method: "HEAD" })
      .then((res) => {
        if (alive) setRivAvailable(res.ok);
      })
      .catch(() => {
        if (alive) setRivAvailable(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (rivAvailable) return <RiveDino variant={variant} />;
  return <InteractiveMascot variant={variant} />;
}
