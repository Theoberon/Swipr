import Reveal from "./Reveal";

const STEPS = [
  { n: "01", title: "Thumbnail", text: "Small roughs of the whole spread, so the story reads before any detail is drawn." },
  { n: "02", title: "Sketch", text: "The chosen thumbnail drawn properly, with the character locked to the turnaround sheet." },
  { n: "03", title: "Colour", text: "The palette lock goes on, page by page, so light and colour stay true to the story." },
  { n: "04", title: "Final", text: "Finished art, print-ready, checked at full size before it goes into the book." },
];

export default function ProcessStrip() {
  return (
    <section id="process" className="mx-auto max-w-[1180px] scroll-mt-28 px-5 py-20">
      <Reveal>
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-skyDeep">Process, shown not told</p>
        <h2 className="mt-3 text-[clamp(32px,4vw,48px)] font-extrabold">From thumbnail to final, in four steps.</h2>
        <p className="mt-3 max-w-2xl text-lg text-nightSoft">
          No spread is shown here yet, because the books are supplied separately. This is how one spread is worked,
          and how a revision looks at each step, so you always know where your book stands.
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
