"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Books", href: "#books" },
  { label: "Consistency", href: "#consistency" },
  { label: "Process", href: "#process" },
  { label: "Services", href: "#services" },
  { label: "Hire", href: "#hire" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-3 z-40 mx-auto w-[min(1180px,calc(100%-24px))]">
      <nav className="flex items-center justify-between gap-4 rounded-full border border-night/10 bg-white/70 px-4 py-2.5 shadow-lg shadow-night/5 backdrop-blur-md">
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-sky text-lg text-white">O</span>
          Oberon <span className="hidden font-semibold text-nightSoft sm:inline">Illustrates</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-bold text-nightSoft hover:text-night">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href="#hire" className="hidden rounded-full bg-night px-5 py-2.5 text-sm font-bold text-white sm:inline-block">
            Hire me
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-night/10 bg-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mt-2 rounded-3xl border border-night/10 bg-white/95 p-4 shadow-xl backdrop-blur-md md:hidden">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-bold hover:bg-skyPale">
              {l.label}
            </a>
          ))}
          <a href="#hire" onClick={() => setOpen(false)} className="mt-2 block rounded-full bg-night px-5 py-3 text-center font-bold text-white">
            Hire me
          </a>
        </div>
      )}
    </header>
  );
}
