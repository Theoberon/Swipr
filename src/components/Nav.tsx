"use client";

import Image from "next/image";
import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-3 z-40 mx-auto w-[min(1180px,calc(100%-24px))]">
      <nav className="flex items-center justify-between gap-4 rounded-full border border-night/10 bg-white/70 px-4 py-2.5 shadow-lg shadow-night/5 backdrop-blur-md">
        <Link href="/#top" className="flex items-center gap-2 font-display text-xl font-extrabold">
          <Image src="/icon.svg" alt="" width={36} height={36} className="shrink-0" />
          <span className="font-logo">Swipr</span>
          <span className="hidden font-semibold text-nightSoft sm:inline">Kiddies Library</span>
        </Link>
        <Link href="/bookshelf" className="rounded-full bg-accent px-5 py-2.5 text-sm font-extrabold text-night transition-colors hover:bg-accentDeep">
          Bookshelf
        </Link>
      </nav>
    </header>
  );
}
