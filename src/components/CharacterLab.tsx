import { Palette, RefreshCw, Shapes } from "lucide-react";
import Reveal from "./Reveal";

export default function CharacterLab() {
  return (
    <section id="consistency" className="scroll-mt-28 bg-skyPale/60 py-20">
      <div className="mx-auto max-w-[1180px] px-5">
        <Reveal>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-skyDeep">Character design</p>
          <h2 className="mt-3 text-[clamp(32px,4vw,48px)] font-extrabold">A character readers know by heart.</h2>
          <p className="mt-3 max-w-2xl text-lg text-nightSoft">
            Consistent features, colour and details help readers recognize your character in every scene.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: RefreshCw, title: "Character turnaround", text: "A clear set of views to keep your character recognizable from every angle." },
            { icon: Palette, title: "Colour palette", text: "A considered palette that keeps colours consistent throughout the book." },
            { icon: Shapes, title: "Signature details", text: "Distinctive props and features carried through every scene." },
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
