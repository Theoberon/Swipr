import Link from "next/link";
import { BookOpen } from "lucide-react";
import { BOOKS } from "@/data/books";
import BookReader from "./BookReader";
import Reveal from "./Reveal";

export default function BooksSection() {
  const first = BOOKS[0] ?? null;
  return (
    <section id="books" className="mx-auto max-w-[1180px] scroll-mt-28 px-5 py-20">
      <Reveal>
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-skyDeep">The library</p>
        <h2 className="mt-3 text-[clamp(32px,4vw,48px)] font-extrabold">Read a whole book, right here.</h2>
        <p className="mt-3 max-w-2xl text-lg text-nightSoft">
          Most illustrator portfolios are a grid of pretty pictures. This one is a library you can actually read.
          The first three books are being illustrated now, and the reader, downloads and character lab below are built and ready for them.
        </p>
      </Reveal>

      <Reveal className="mt-10">
        <BookReader book={first} />
      </Reveal>

      {BOOKS.length === 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((slot) => (
            <div key={slot} className="rounded-3xl border-2 border-dashed border-night/15 bg-white/50 p-6">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-skyPale text-skyDeep">
                <BookOpen size={22} aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-bold">Book {slot} — slot open</h3>
              <p className="mt-1 text-nightSoft">
                No cover, title or pages yet. This slot stays empty until a real book is supplied, with its cover,
                pages in order, text and PDF. Nothing fake is shown in its place.
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {BOOKS.map((b) => (
            <Link key={b.slug} href={`/books/${b.slug}`} className="rounded-3xl border border-night/10 bg-white p-6 shadow-sm hover:shadow-lg">
              <h3 className="text-xl font-bold">{b.title}</h3>
              <p className="mt-1 text-nightSoft">{b.author} · Ages {b.ageRange} · {b.pageCount} pages</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
