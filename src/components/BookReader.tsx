"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight, Maximize, Minimize, Sparkles, Volume2, VolumeX, ZoomIn, ZoomOut } from "lucide-react";
import type { Book } from "@/data/books";

/* Real book reader. Wired so adding a book is just adding page
   images + text to data/books.ts. Works with zero books (empty state)
   and with a full book: page-turn by tap, drag, or keyboard arrows,
   page numbers, progress bar, zoom, full-screen, and a read-aloud
   stub using speechSynthesis. No page sound (off by default, per plan). */
export default function BookReader({ book }: { book: Book | null }) {
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [full, setFull] = useState(false);
  const [reading, setReading] = useState(false);
  const [dragX, setDragX] = useState<number | null>(null);
  const shellRef = useRef<HTMLDivElement>(null);

  const total = book ? book.pages.length : 0;

  const go = useCallback(
    (next: number) => {
      if (!book) return;
      setPage(Math.min(Math.max(next, 0), book.pages.length - 1));
    },
    [book]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(page + 1);
      if (e.key === "ArrowLeft") go(page - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, go]);

  // Read aloud: stop speech when the page changes or reading stops.
  useEffect(() => {
    if (!reading || !book) {
      window.speechSynthesis?.cancel();
      return;
    }
    const utter = new SpeechSynthesisUtterance(book.pages[page].text);
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
    return () => window.speechSynthesis.cancel();
  }, [reading, page, book]);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  if (!book) {
    return (
      <div className="relative isolate overflow-hidden rounded-[2rem] border-2 border-dashed border-accent/50 bg-gradient-to-br from-white via-[#fff8e6] to-[#e8f4ff] p-8 text-center shadow-sm sm:p-12">
        <span aria-hidden className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-skyPale/70" />
        <span aria-hidden className="absolute -bottom-10 -left-6 h-32 w-32 rounded-full bg-[#f7e7ff]" />
        <Sparkles size={24} className="absolute right-8 top-8 text-accentDeep" aria-hidden />
        <span className="relative mx-auto grid h-16 w-16 rotate-[-6deg] place-items-center rounded-2xl bg-accent text-night shadow-md">
          <BookOpen size={30} aria-hidden />
        </span>
        <p className="relative mt-5 font-display text-2xl font-extrabold sm:text-3xl">This shelf is ready for its first adventure!</p>
        <p className="relative mx-auto mt-3 max-w-lg text-nightSoft">
          Come back soon to find a story you can share together.
        </p>
      </div>
    );
  }

  const current = book.pages[page];

  return (
    <div
      ref={shellRef}
      className={`overflow-hidden rounded-3xl border border-night/10 bg-white shadow-xl shadow-night/10 ${full ? "fixed inset-0 z-50 rounded-none" : ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night/10 px-5 py-3">
        <p className="font-display text-lg font-bold">{book.title}</p>
        <p className="text-sm font-bold text-nightSoft">
          You are on page {page + 1} of {total}
        </p>
        <div className="flex items-center gap-2">
          <button onClick={() => setReading(!reading)} aria-label={reading ? "Stop read-aloud" : "Read aloud"} className="grid h-10 w-10 place-items-center rounded-full border border-night/10 bg-paper">
            {reading ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button onClick={() => setZoom(!zoom)} aria-label={zoom ? "Zoom out" : "Zoom in"} className="grid h-10 w-10 place-items-center rounded-full border border-night/10 bg-paper">
            {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          </button>
          <button onClick={() => setFull(!full)} aria-label={full ? "Exit full-screen" : "Full-screen"} className="grid h-10 w-10 place-items-center rounded-full border border-night/10 bg-paper">
            {full ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>
        </div>
      </div>

      <div className="h-2 bg-skyPale">
        <div className="h-full bg-accent transition-all" style={{ width: `${((page + 1) / total) * 100}%` }} />
      </div>

      <div
        className="relative touch-pan-y select-none"
        onPointerDown={(e) => setDragX(e.clientX)}
        onPointerUp={(e) => {
          if (dragX === null) return;
          const dx = e.clientX - dragX;
          if (dx < -60) go(page + 1);
          if (dx > 60) go(page - 1);
          setDragX(null);
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-2"
          >
            <div className={`relative overflow-hidden rounded-2xl ${zoom ? "md:col-span-2" : ""}`}>
              <Image src={current.image} alt={`Page ${page + 1} of ${book.title}`} width={800} height={600} className="w-full rounded-2xl" />
            </div>
            <p className="text-xl leading-relaxed">{current.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-night/10 px-5 py-4">
        <button onClick={() => go(page - 1)} disabled={page === 0} className="flex items-center gap-1 rounded-full border border-night/10 bg-paper px-4 py-2 font-bold disabled:opacity-40">
          <ChevronLeft size={18} /> Back
        </button>
        <p className="text-sm font-bold text-nightSoft">Page {page + 1} of {total}</p>
        {page < total - 1 ? (
          <button onClick={() => go(page + 1)} className="flex items-center gap-1 rounded-full bg-night px-4 py-2 font-bold text-white">
            Next <ChevronRight size={18} />
          </button>
        ) : (
          <Link href="/bookshelf" className="rounded-full bg-accent px-4 py-2 font-bold text-night">Back to the bookshelf</Link>
        )}
      </div>
    </div>
  );
}
