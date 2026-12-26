import { Palette, RefreshCw, Shapes } from "lucide-react";
import Reveal from "./Reveal";

const SLOTS = [
  { label: "Morning light", note: "Same character, same outfit, same hair." },
  { label: "Dusk", note: "Same character, same outfit, same hair." },
  { label: "Purple evening", note: "Same character, same outfit, same hair." },
  { label: "Full night", note: "Same character, same outfit, same hair." },
];

export default function CharacterLab() {
  return (
    <section id="consistency" className="scroll-mt-28 bg-skyPale/60 py-20">
      <div className="mx-auto max-w-[1180px] px-5">
        <Reveal>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-skyDeep">Character consistency lab</p>
          <h2 className="mt-3 text-[clamp(32px,4vw,48px)] font-extrabold">One character, four lights, four angles.</h2>
          <p className="mt-3 max-w-2xl text-lg text-nightSoft">
            This is what an author is afraid of losing: the same child, in the same dress, with the same hair,
            across dusk, purple evening and full night, in wide shots, close-ups, running, crouching, and in a crowd.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SLOTS.map((s) => (
              <div key={s.label} className="rounded-3xl border-2 border-dashed border-night/15 bg-white/60 p-6">
                <p className="font-display text-xl font-bold">{s.label}</p>
                <p className="mt-2 text-nightSoft">{s.note}</p>
                <p className="mt-4 text-sm font-bold text-nightSoft">From the flagship book, supplied separately.</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: RefreshCw, title: "Turnaround sheet", text: "Front, side and back of the character, drawn once, then kept for every page." },
            { icon: Palette, title: "Palette lock", text: "One set of colours for skin, hair, outfit and props, used the same way every time." },
            { icon: Shapes, title: "Prop sheet", text: "Every prop the character carries is drawn once, so it never changes shape mid-story." },
          ].map((c) => (
            <div key={c.title} className="rounded-3xl border border-night/10 bg-white p-6">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-paperSoft text-accentDeep">
                <c.icon size={22} aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-bold">{c.title}</h3>
              <p className="mt-1 text-nightSoft">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
