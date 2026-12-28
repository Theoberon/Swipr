"use client";

import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, Search } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import type { Book } from "@/data/books";

type Props = {
  books: Book[];
  initialLayout?: "orbit" | "grid";
  showLayoutToggle?: boolean;
};

type DragState = {
  pointerId: number;
  startX: number;
  startRotation: number;
  moved: boolean;
};

const BLANK_COVERS = [
  { cover: "#f6df9f", spine: "#d9bd77" },
  { cover: "#bfe0f5", spine: "#8fb9d8" },
  { cover: "#f4c8d7", spine: "#dca0b5" },
  { cover: "#cce5c8", spine: "#9dbd99" },
  { cover: "#d7cef0", spine: "#b1a3d4" },
  { cover: "#f5d2b7", spine: "#d7ac8e" },
  { cover: "#f1e8c9", spine: "#d2c49c" },
  { cover: "#c5e7e1", spine: "#96c7bd" },
  { cover: "#f4d0a8", spine: "#d8ae80" },
  { cover: "#cdddf5", spine: "#a8bad7" },
  { cover: "#e9cde8", spine: "#c6a5c4" },
  { cover: "#d8e6ae", spine: "#b0c184" },
] as const;

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
}

export default function InteractiveBookshelf({
  books,
  initialLayout = "orbit",
  showLayoutToggle = true,
}: Props) {
  const [query, setQuery] = useState("");
  const [layout, setLayout] = useState<"orbit" | "grid">(initialLayout);
  const [rotation, setRotation] = useState(0);
  const [radii, setRadii] = useState({ x: 280, y: 120, depth: 100 });
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const orbitBookRefs = useRef<Array<HTMLElement | null>>([]);
  const rotationRef = useRef(rotation);
  const orbitAngleRef = useRef(0);

  rotationRef.current = rotation;

  const bookStyle = useCallback((index: number, count: number, rotationDegrees = rotation): CSSProperties => {
    const angle = ((index / count) * Math.PI * 2) + (rotationDegrees * Math.PI) / 180;
    const x = count === 1 ? 0 : Math.sin(angle) * radii.x;
    const y = count === 1 ? 0 : -Math.cos(angle) * radii.y;
    const z = count === 1 ? radii.depth * 0.45 : Math.cos(angle) * radii.depth;
    const depth = z / radii.depth;
    const scale = 0.78 + ((depth + 1) / 2) * 0.22;

    return {
      transform: `translate(-50%, -50%) translate3d(${x.toFixed(3)}px, ${y.toFixed(3)}px, ${z.toFixed(3)}px) rotateZ(${(Math.cos(angle) * 8).toFixed(3)}deg) rotateY(${(-Math.sin(angle) * 24).toFixed(3)}deg) scale(${scale.toFixed(3)})`,
      zIndex: Math.round(900 + z),
      opacity: Number((0.7 + ((depth + 1) / 2) * 0.3).toFixed(3)),
    };
  }, [radii, rotation]);

  const normalizedQuery = normalizeSearch(query.trim());
  const visibleBooks = books.filter((book) =>
    normalizeSearch(`${book.title} ${book.author ?? ""}`).includes(normalizedQuery)
  );
  const orbitCount = books.length === 0 ? BLANK_COVERS.length : visibleBooks.length;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const resizeObserver = new ResizeObserver(([entry]) => {
      setRadii({
        x: Math.min(620, entry.contentRect.width * 0.48),
        y: Math.min(250, entry.contentRect.height * 0.32),
        depth: Math.min(140, entry.contentRect.width * 0.12),
      });
    });
    resizeObserver.observe(stage);
    return () => resizeObserver.disconnect();
  }, [layout]);

  useEffect(() => {
    if (layout !== "orbit" || orbitCount === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let previousTime = 0;

    const animate = (time: number) => {
      if (previousTime) {
        orbitAngleRef.current += Math.min((time - previousTime) / 1000, 0.05) * 0.12;
      }
      previousTime = time;

      const degrees = (orbitAngleRef.current * 180) / Math.PI;
      orbitBookRefs.current.forEach((element, index) => {
        if (!element) return;
        Object.assign(
          element.style,
          bookStyle(index, orbitCount, rotationRef.current + degrees)
        );
      });

      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [bookStyle, layout, orbitCount, radii]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (
      event.button !== 0 ||
      (event.target instanceof Element && event.target.closest("a, button"))
    ) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startRotation: rotation,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 5) drag.moved = true;
    if (drag.moved) setRotation(drag.startRotation + distance * 0.32);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    window.setTimeout(() => {
      dragRef.current = null;
    }, 0);
  }

  function stopNavigationAfterDrag(event: MouseEvent<HTMLAnchorElement>) {
    if (dragRef.current?.moved) event.preventDefault();
  }

  if (books.length === 0) {
    return (
      <div className="relative isolate -mx-5">
        {layout === "orbit" ? (
          <div
            ref={stageRef}
            className="relative h-[420px] touch-pan-y cursor-grab select-none overflow-hidden active:cursor-grabbing sm:h-[620px]"
            style={{ perspective: "1600px" }}
            tabIndex={0}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") setRotation((value) => value - 24);
              if (event.key === "ArrowRight") setRotation((value) => value + 24);
            }}
            onWheel={(event) => {
              if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
                setRotation((value) => value + event.deltaX * 0.08);
              }
            }}
            role="group"
            aria-label="Orbiting blank book covers. Drag, use the arrow keys, or scroll sideways to rotate."
          >
            <div aria-hidden className="pointer-events-none absolute bottom-12 left-1/2 h-12 w-[min(70%,720px)] -translate-x-1/2 rounded-[50%] bg-skyDeep/10 blur-2xl" />
            {BLANK_COVERS.map((cover, index) => (
              <div
                key={cover.cover}
                ref={(element) => {
                  orbitBookRefs.current[index] = element;
                }}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 w-[clamp(104px,16vw,164px)]"
                style={bookStyle(index, BLANK_COVERS.length)}
              >
                <BlankBook cover={cover} />
              </div>
            ))}
            <div className="pointer-events-none absolute inset-0 z-[1200] grid place-items-center px-6 text-center">
              <div className="max-w-[min(620px,72%)]">
                <h3 className="font-display text-[clamp(32px,5vw,58px)] font-extrabold leading-[1.05]">
                  What shall we read today?
                </h3>
                <p className="mt-4 text-base font-semibold leading-relaxed text-nightSoft sm:text-lg">
                  This shelf is ready for its first adventure!
                </p>
              </div>
            </div>
            {showLayoutToggle && (
              <LayoutToggle layout={layout} onChange={setLayout} className="absolute bottom-3 right-3" />
            )}
          </div>
        ) : (
          <div className="mt-4">
            <div className="py-8 text-center">
              <h3 className="font-display text-3xl font-extrabold">What shall we read today?</h3>
              <p className="mt-2 text-nightSoft">This shelf is ready for its first adventure!</p>
            </div>
            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-6 px-3 pb-3 sm:grid-cols-4">
              {BLANK_COVERS.map((cover) => (
                <div key={cover.cover} aria-hidden="true">
                  <BlankBook cover={cover} />
                </div>
              ))}
            </div>
            {showLayoutToggle && (
              <div className="flex justify-center">
                <LayoutToggle layout={layout} onChange={setLayout} />
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative isolate -mx-5">
      <div className="relative z-10 mx-5 flex items-center gap-3">
        <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-full bg-white/85 px-4 py-2.5 text-nightSoft shadow-sm sm:max-w-sm">
          <Search size={18} aria-hidden />
          <span className="sr-only">Search books by title or author</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a story"
            className="min-w-0 flex-1 bg-transparent text-sm font-bold text-night outline-none placeholder:font-semibold placeholder:text-nightSoft/70"
          />
        </label>
      </div>

      {visibleBooks.length === 0 ? (
        <div className="mx-5 py-20 text-center">
          <p className="font-bold text-nightSoft" role="status">
            No stories found. Try a different title or author.
          </p>
          {showLayoutToggle && (
            <div className="mt-5 flex justify-center">
              <LayoutToggle layout={layout} onChange={setLayout} />
            </div>
          )}
        </div>
      ) : layout === "orbit" ? (
        <div
          ref={stageRef}
          className="relative h-[420px] touch-pan-y cursor-grab select-none overflow-hidden active:cursor-grabbing sm:h-[620px]"
          style={{ perspective: "1600px" }}
          tabIndex={0}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") setRotation((value) => value - 24);
            if (event.key === "ArrowRight") setRotation((value) => value + 24);
          }}
          onWheel={(event) => {
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
              setRotation((value) => value + event.deltaX * 0.08);
            }
          }}
          role="group"
          aria-label="Interactive bookshelf. Select a book to open it. Drag, use the arrow keys, or scroll sideways to rotate."
        >
          <div className="pointer-events-none absolute bottom-12 left-1/2 h-12 w-[min(70%,720px)] -translate-x-1/2 rounded-[50%] bg-skyDeep/10 blur-2xl" />
          {visibleBooks.map((book, index) => {
            const style = bookStyle(index, visibleBooks.length);
            return (
              <Link
                key={book.slug}
                ref={(element) => {
                  orbitBookRefs.current[index] = element;
                }}
                href={`/books/${book.slug}`}
                onClick={stopNavigationAfterDrag}
                className="group absolute left-1/2 top-1/2 w-[clamp(132px,18vw,190px)] cursor-pointer outline-none transition-[transform,opacity,filter] duration-300 hover:!z-[1000] hover:brightness-105 focus-visible:!z-[1000] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-8 focus-visible:outline-accent"
                style={style}
              >
                <BookCover book={book} />
              </Link>
            );
          })}
          <div className="pointer-events-none absolute inset-0 z-[1200] grid place-items-center px-6 text-center">
            <div className="max-w-[min(620px,72%)]">
              <h3 className="font-display text-[clamp(32px,5vw,58px)] font-extrabold leading-[1.05]">
                What shall we read today?
              </h3>
              <p className="mt-4 text-base font-semibold leading-relaxed text-nightSoft sm:text-lg">
                Pick a cover and let’s go on an adventure!
              </p>
            </div>
          </div>
          {showLayoutToggle && (
            <LayoutToggle layout={layout} onChange={setLayout} className="absolute bottom-3 right-3" />
          )}
        </div>
      ) : (
        <div className="mx-5">
          <div className="mx-auto mt-8 grid max-w-[1180px] grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {visibleBooks.map((book) => (
              <Link
                key={book.slug}
                href={`/books/${book.slug}`}
                className="group rounded-3xl p-3 transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <BookCover book={book} />
              </Link>
            ))}
          </div>
          {showLayoutToggle && (
            <div className="mt-5 flex justify-end">
              <LayoutToggle layout={layout} onChange={setLayout} />
            </div>
          )}
        </div>
      )}

      <div aria-live="polite" className="sr-only">
        {visibleBooks.length} {visibleBooks.length === 1 ? "story" : "stories"} on the shelf
      </div>
    </div>
  );
}

function BookCover({ book }: { book: Book }) {
  const aspectRatio = book.pageAspectRatio ?? 0.76;

  return (
    <div className="transition-transform duration-300 group-hover:-translate-y-1">
      <div className="relative w-full" style={{ aspectRatio }}>
        <div aria-hidden className="absolute inset-y-1 -right-2 w-3 rounded-r-md bg-[#eee6d5] shadow-sm" />
        <div className="absolute inset-0 overflow-hidden rounded-[4px_12px_12px_4px] bg-white shadow-[0_18px_30px_rgba(20,38,77,.2)]">
          <Image
            src={book.cover}
            alt={`Cover of ${book.title}`}
            fill
            sizes="(max-width: 640px) 42vw, 190px"
            className="object-contain"
          />
          <span aria-hidden className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/20 to-transparent" />
        </div>
      </div>
    </div>
  );
}

function BlankBook({ cover }: { cover: (typeof BLANK_COVERS)[number] }) {
  return (
    <div className="relative aspect-[0.76] transition-transform duration-300 hover:-translate-y-1">
      <div
        aria-hidden
        className="absolute inset-y-1 -right-2 w-3 rounded-r-md shadow-sm"
        style={{ backgroundColor: cover.spine }}
      />
      <div
        className="absolute inset-0 overflow-hidden rounded-[4px_12px_12px_4px] border-l-[7px] border-white/40 shadow-[0_18px_30px_rgba(20,38,77,.2)]"
        style={{
          backgroundColor: cover.cover,
          backgroundImage: "linear-gradient(135deg, rgba(255,255,255,.28), transparent 62%)",
          borderLeftColor: cover.spine,
        }}
      >
        <span aria-hidden className="absolute inset-3 rounded-[3px_8px_8px_3px] border border-white/45" />
      </div>
    </div>
  );
}

function LayoutToggle({
  layout,
  onChange,
  className = "",
}: {
  layout: "orbit" | "grid";
  onChange: (layout: "orbit" | "grid") => void;
  className?: string;
}) {
  return (
    <div className={`z-[1300] flex items-center gap-1 rounded-full bg-white/80 p-1 shadow-sm ${className}`} aria-label="Preview layout">
      <button
        type="button"
        onClick={() => onChange("orbit")}
        aria-pressed={layout === "orbit"}
        className={`rounded-full px-4 py-2 text-sm font-extrabold transition-colors ${layout === "orbit" ? "bg-night text-white" : "text-nightSoft hover:bg-white"}`}
      >
        Orbit
      </button>
      <button
        type="button"
        onClick={() => onChange("grid")}
        aria-pressed={layout === "grid"}
        className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold transition-colors ${layout === "grid" ? "bg-night text-white" : "text-nightSoft hover:bg-white"}`}
      >
        <LayoutGrid size={15} aria-hidden />
        Shelf
      </button>
    </div>
  );
}
