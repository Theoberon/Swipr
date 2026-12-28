"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react";
import type { Book } from "@/data/books";

export default function BookFlipReader({ book }: { book: Book }) {
  const pages = book.pageImages ?? [];
  const [page, setPage] = useState(0);
  const [full, setFull] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [releaseTarget, setReleaseTarget] = useState<"next" | "previous" | null>(null);
  const dragStart = useRef<number | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const aspectRatio = book.pageAspectRatio ?? 0.76;

  const finishTurn = useCallback((by: number) => {
    setPage((current) => Math.min(Math.max(current + by, 0), pages.length - 1));
    setReleaseTarget(null);
    setDragOffset(0);
  }, [pages.length]);

  const turn = useCallback((by: number) => {
    if (releaseTarget) return;
    if (by > 0 && page >= pages.length - 1) return;
    if (by < 0 && page <= 0) return;

    setReleaseTarget(by > 0 ? "next" : "previous");
  }, [page, pages.length, releaseTarget]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") turn(1);
      if (event.key === "ArrowLeft") turn(-1);
      if (event.key === "Escape") setFull(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [turn]);

  useEffect(() => {
    setPage(0);
  }, [book.slug]);

  const dragDirection = dragOffset < 0 ? "next" : dragOffset > 0 ? "previous" : null;
  const activeTurn = releaseTarget ?? dragDirection;
  const underlyingPage =
    activeTurn === "next"
      ? Math.min(page + 1, pages.length - 1)
      : activeTurn === "previous"
        ? Math.max(page - 1, 0)
        : page;
  const dragWidth = pageRef.current?.clientWidth ?? 1;
  const dragProgress = Math.min(Math.abs(dragOffset) / Math.max(dragWidth * 0.42, 1), 1);
  const dragAngle =
    releaseTarget === "next" || (releaseTarget === null && dragDirection === "next")
      ? -dragProgress * 170
      : releaseTarget === "previous" || (releaseTarget === null && dragDirection === "previous")
        ? dragProgress * 170
        : 0;
  const releaseAngle =
    releaseTarget === "next" ? -170 : releaseTarget === "previous" ? 170 : dragAngle;
  const sheetAngle = releaseTarget ? releaseAngle : dragAngle;
  const dragStartAngle = dragAngle;

  if (pages.length === 0) {
    return (
      <p className="rounded-3xl bg-white p-8 text-center font-semibold text-nightSoft">
        This story is not ready to read yet.
      </p>
    );
  }

  const reader = (
    <div className={`mx-auto w-full max-w-[1080px] rounded-[30px] border border-night/10 bg-white/80 p-4 shadow-[0_24px_70px_rgba(20,38,77,.16)] backdrop-blur-sm sm:p-7 ${full ? "min-h-screen" : ""}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/bookshelf"
          className="rounded-full px-3 py-2 text-sm font-bold text-nightSoft transition-colors hover:bg-skyPale hover:text-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ChevronLeft size={17} className="mr-1 inline" aria-hidden />
          Bookshelf
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFull((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-night/10 bg-white text-night transition-colors hover:bg-skyPale focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            aria-label={full ? "Exit full-screen reader" : "Expand reader"}
            title={full ? "Exit full-screen reader" : "Expand reader"}
          >
            {full ? <Minimize size={18} aria-hidden /> : <Maximize size={18} aria-hidden />}
          </button>
        </div>
      </div>

      <div
        className="relative mx-auto w-full touch-pan-y rounded-[20px] bg-[#e8dfcb] p-3 shadow-[inset_0_2px_8px_rgba(74,57,34,.16)] sm:p-5"
        style={{ perspective: "1800px", touchAction: "pan-y" }}
        onPointerDown={(event) => {
          if (releaseTarget) return;
          dragStart.current = event.clientX;
          setDragOffset(0);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (dragStart.current === null || releaseTarget) return;
          const offset = event.clientX - dragStart.current;
          if ((offset < 0 && page >= pages.length - 1) || (offset > 0 && page <= 0)) {
            setDragOffset(0);
            return;
          }
          setDragOffset(Math.max(-pageRef.current!.clientWidth, Math.min(pageRef.current!.clientWidth, offset)));
        }}
        onPointerUp={(event) => {
          if (dragStart.current === null) return;
          const distance = dragOffset || event.clientX - dragStart.current;
          const threshold = Math.max(48, (pageRef.current?.clientWidth ?? 300) * 0.18);
          if (distance < -threshold && page < pages.length - 1) {
            setReleaseTarget("next");
          } else if (distance > threshold && page > 0) {
            setReleaseTarget("previous");
          } else {
            setDragOffset(0);
          }
          dragStart.current = null;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        }}
        onPointerCancel={() => {
          dragStart.current = null;
          setDragOffset(0);
        }}
      >
        <div
          ref={pageRef}
          className="relative mx-auto overflow-hidden rounded-[5px_13px_13px_5px] bg-[#fffdf7] shadow-[0_18px_38px_rgba(20,38,77,.2)]"
          style={{
            aspectRatio,
            maxWidth: `${Math.round(aspectRatio * 70)}svh`,
            transformStyle: "preserve-3d",
          }}
          role="group"
          aria-label={`Page ${page + 1} of ${pages.length}. Swipe or use the page buttons to turn.`}
        >
          <Image
            src={pages[activeTurn ? underlyingPage : page]}
            alt=""
            fill
            sizes="(max-width: 640px) 94vw, 900px"
            className="object-contain"
            unoptimized
          />
          {activeTurn && (
            <motion.div
              key={`${page}-${activeTurn}-${releaseTarget ? "release" : "drag"}`}
              className="absolute inset-0 rounded-[5px_13px_13px_5px] bg-[#fffdf7]"
              style={{
                transformOrigin: activeTurn === "next" ? "left center" : "right center",
                transformStyle: "preserve-3d",
              }}
              initial={{ rotateY: releaseTarget ? dragStartAngle : 0 }}
              animate={{ rotateY: releaseTarget ? releaseAngle : sheetAngle }}
              transition={
                releaseTarget
                  ? { duration: reduceMotion ? 0 : 1.5, ease: [0.22, 0.72, 0.18, 1] }
                  : { duration: 0 }
              }
              onAnimationComplete={() => {
                if (!releaseTarget) return;
                finishTurn(releaseTarget === "next" ? 1 : -1);
              }}
            >
              <div className="absolute inset-0 overflow-hidden rounded-[5px_13px_13px_5px] bg-[#fffdf7]" style={{ backfaceVisibility: "hidden" }}>
                <Image
                  src={pages[page]}
                  alt={`Page ${page + 1} of ${book.title}`}
                  fill
                  sizes="(max-width: 640px) 94vw, 900px"
                  className="object-contain"
                  priority
                  unoptimized
                />
              </div>
              <div
                className="absolute inset-0 overflow-hidden rounded-[5px_13px_13px_5px] bg-[#fffdf7]"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <Image
                  src={pages[underlyingPage]}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 94vw, 900px"
                  className="object-contain"
                  unoptimized
                />
              </div>
            </motion.div>
          )}
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2 bg-gradient-to-r from-black/15 to-transparent sm:w-3" />
        </div>
      </div>

      <div className="mx-auto mt-5 flex max-w-[840px] items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => turn(-1)}
          disabled={page === 0}
          className="inline-flex min-h-11 items-center gap-1 rounded-full border border-night/10 bg-white px-4 font-bold text-night transition-colors hover:bg-skyPale disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={18} aria-hidden />
          <span className="hidden sm:inline">Previous</span>
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="text-sm font-extrabold text-night">
            Page {page + 1} <span className="font-semibold text-nightSoft">of {pages.length}</span>
          </p>
          <div
            className="mx-auto mt-2 h-1.5 max-w-48 overflow-hidden rounded-full bg-skyPale"
            role="progressbar"
            aria-label="Reading progress"
            aria-valuemin={1}
            aria-valuemax={pages.length}
            aria-valuenow={page + 1}
          >
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${((page + 1) / pages.length) * 100}%` }}
            />
          </div>
        </div>
        {page < pages.length - 1 ? (
          <button
            type="button"
            onClick={() => turn(1)}
            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-night px-4 font-bold text-white transition-colors hover:bg-skyDeep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={18} aria-hidden />
          </button>
        ) : (
          <Link
            href="/bookshelf"
            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-accent px-4 font-bold text-night transition-colors hover:bg-accentDeep"
          >
            Bookshelf
            <ChevronRight size={18} aria-hidden />
          </Link>
        )}
      </div>
      <p className="mt-4 text-center text-xs font-semibold text-nightSoft">
        Swipe the page or use the arrow keys to turn it.
      </p>
    </div>
  );

  return full ? (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_#eaf6ff,_#d4e5f2_62%,_#c4d6e4)] p-3 sm:p-6">
      {reader}
    </div>
  ) : (
    reader
  );
}
