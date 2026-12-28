import Reveal from "./Reveal";

const STEPS = [
  { n: "01", title: "Plan", text: "Explore page layouts and find the moments that bring your story to life." },
  { n: "02", title: "Sketch", text: "Develop the chosen layouts and refine the characters and details." },
  { n: "03", title: "Colour", text: "Bring each scene to life with a consistent palette and atmosphere." },
  { n: "04", title: "Final artwork", text: "Review polished illustrations, prepared for your book and ready for print." },
];

export default function ProcessStrip() {
  return (
    <section id="process" className="mx-auto max-w-[1180px] scroll-mt-28 px-5 py-20">
      <Reveal>
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-skyDeep">How we’ll work together</p>
        <h2 className="mt-3 text-[clamp(32px,4vw,48px)] font-extrabold">Your story, from first sketch to final art.</h2>
        <p className="mt-3 max-w-2xl text-lg text-nightSoft">
          A clear, collaborative process brings your ideas to life and keeps every step moving forward.
        </p>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-night/10 bg-white p-6">
              <span className="font-display text-4xl font-extrabold text-sky">{s.n}</span>
              <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
              <p className="mt-1 text-nightSoft">{s.text}</p>
              {i < STEPS.length - 1 && <p className="mt-auto pt-4 text-sm font-bold text-accentDeep">Next: {STEPS[i + 1].title} →</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
