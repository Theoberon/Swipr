import { BookOpen, Image as ImageIcon, Palette, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

const SERVICES = [
  {
    icon: BookOpen,
    title: "Full picture book",
    text: "A whole book, from character lock to finished pages, print-ready for KDP and IngramSpark.",
    includes: "Character design, full pages, cover, title page, and a credit / hire page at the back.",
  },
  {
    icon: ImageIcon,
    title: "Cover only",
    text: "One cover that sells the story, with the character drawn true to the book inside.",
    includes: "Front cover, spine and back, in print and ebook sizes.",
  },
  {
    icon: Palette,
    title: "Character design",
    text: "The character itself: turnaround sheet, palette lock and prop sheet, ready for any illustrator to follow.",
    includes: "Turnaround, palette, props, and one finished portrait.",
  },
  {
    icon: Sparkles,
    title: "Sample spread",
    text: "One finished spread from your story, paid, so you can see the style on your own words before committing to a full book.",
    includes: "One spread, two revision rounds, print-ready file.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-28 bg-paperSoft py-20">
      <div className="mx-auto max-w-[1180px] px-5">
        <Reveal>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-skyDeep">What you get</p>
          <h2 className="mt-3 text-[clamp(32px,4vw,48px)] font-extrabold">Clear services, no surprises.</h2>
          <p className="mt-3 max-w-2xl text-lg text-nightSoft">
            Every service is quote-only. Message me for a quote, I reply within 24 hours, and the paid sample spread
            is the low-risk way to start.
          </p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-3xl border border-night/10 bg-white p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-skyPale text-skyDeep">
                <s.icon size={22} aria-hidden />
              </span>
              <h3 className="mt-4 text-2xl font-bold">{s.title}</h3>
              <p className="mt-2 text-nightSoft">{s.text}</p>
              <p className="mt-3 text-sm font-bold">Included: <span className="font-normal text-nightSoft">{s.includes}</span></p>
            </div>
          ))}
        </div>
        <Reveal className="mt-8">
          <div className="rounded-3xl bg-night p-7 text-white">
            <h3 className="text-2xl font-bold">Files, timeline, and how we start</h3>
            <p className="mt-2 max-w-2xl text-white/80">
              Files are KDP and IngramSpark-ready. Timelines depend on page count and are confirmed in the quote.
              Most authors start with a paid sample spread, see it on their own words, then decide on the full book.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
