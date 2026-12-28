import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[2rem] bg-night py-12 text-white sm:py-14">
      <Star
        aria-hidden
        className="absolute right-[9%] top-8 rotate-12 text-accent"
        size={22}
        fill="currentColor"
      />
      <div className="relative mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6 px-5">
        <div>
          <Link
            href="/#top"
            className="inline-flex items-center gap-2 rounded-full font-display text-xl font-extrabold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
              <Image src="/icon.svg" alt="" width={28} height={28} aria-hidden />
            </span>
            <span className="font-logo">Swipr</span> Kiddies Library
          </Link>
          <p className="mt-1 text-white/70">Little readers. Big adventures.</p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70">
            Curated by Oberon.{" "}
            <a
              href="https://oberon-dev.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-accent underline underline-offset-4 hover:text-[#ffc64a]"
            >
              See my other work.
            </a>
          </p>
        </div>
        <Link
          href="/bookshelf"
          className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-5 py-3 font-extrabold text-night transition-colors hover:bg-[#ffc64a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Explore the bookshelf
          <ArrowRight
            size={18}
            aria-hidden
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
      <p className="relative mx-auto mt-10 max-w-[1180px] border-t border-white/10 px-5 pt-5 text-center text-xs font-semibold text-white/50">
        © {new Date().getFullYear()} Oberon. All rights reserved.
      </p>
    </footer>
  );
}
