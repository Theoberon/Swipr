import { ArrowDown, Star } from "lucide-react";
import Image from "next/image";
import Mascot from "@/components/Mascot";

export default function LibraryHero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_73%_45%,_#c7e1f1_0%,_#b8d6ea_38%,_#a7c7e1_100%)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-20 top-28 h-56 w-56 rounded-full bg-white/30 blur-2xl" />
        <span className="absolute right-[8%] top-16 h-16 w-16 rounded-full border-[10px] border-white/40" />
        <span className="absolute bottom-16 left-[48%] h-5 w-5 rounded-full bg-white/50" />
        <Star size={24} className="absolute right-[35%] top-[35%] hidden rotate-12 fill-accent text-accent md:block" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-88px)] max-w-[1180px] grid-cols-1 items-center gap-6 px-5 py-6 sm:gap-10 sm:py-12 md:grid-cols-[0.92fr_1.08fr] md:gap-10 md:py-14">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-2 text-sm font-extrabold text-[#315f9b] shadow-sm">
            <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-[#dbeeff] ring-2 ring-white">
              <Image
                src="/mascot/head.webp"
                alt=""
                fill
                sizes="28px"
                className="object-contain"
                style={{ transform: "translate(-5px, 8px) scale(1.65)" }}
              />
            </span>
            Hello, little adventurer!
          </p>
          <h1 className="mt-6 text-[clamp(44px,6.5vw,76px)] font-extrabold leading-[0.98]">
            Open a book.
            <span className="mt-2 block text-[#315f9b]">Go on an adventure!</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-nightSoft sm:text-xl">
            Pick a story, snuggle up, and let your imagination take off.
          </p>
          <a
            href="#books"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-extrabold text-night shadow-lg shadow-accent/30 transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skyDeep active:translate-y-0 active:scale-[0.98]"
          >
            Let’s explore!
            <ArrowDown size={18} aria-hidden />
          </a>
          <p className="relative z-20 mt-4 text-sm font-bold text-nightSoft">
            For little readers and their favorite grown-ups.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[270px] sm:max-w-[380px] md:max-w-[560px]">
          <div className="absolute right-[1%] top-[3%] z-30 rotate-[-2deg] rounded-[22px] rounded-br-md border-2 border-accent bg-white px-4 py-3 text-sm font-extrabold text-night shadow-[0_8px_0_rgba(20,38,77,.10),0_16px_30px_rgba(20,38,77,.12)] sm:right-[4%] sm:top-[5%] sm:px-5 sm:text-base md:right-[2%] md:top-[6%]">
            <span aria-hidden className="mr-1.5 inline-block text-accentDeep">✦</span>
            hi, i’m swipr
            <span aria-hidden className="ml-1.5 inline-block text-accentDeep">✦</span>
            <span aria-hidden className="absolute bottom-[-9px] right-6 h-4 w-4 rotate-45 border-b-2 border-r-2 border-accent bg-white" />
          </div>
          <div className="relative aspect-square w-full">
            <Mascot />
          </div>
        </div>
      </div>
    </section>
  );
}
