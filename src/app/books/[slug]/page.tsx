import Image from "next/image";
import Link from "next/link";
import { BOOKS } from "@/data/books";
import BookReader from "@/components/BookReader";
import BookFlipReader from "@/components/BookFlipReader";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = BOOKS.find((b) => b.slug === slug) ?? null;
  const bookDetails = book
    ? [book.author, book.ageRange ? `Ages ${book.ageRange}` : null, `${book.pageCount} pages`]
        .filter((detail): detail is string => Boolean(detail))
        .join(" · ")
    : "";

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-[1180px] px-5 py-14">
        {book ? (
          <>
            <h1 className="font-display text-[clamp(32px,4vw,48px)] font-extrabold">{book.title}</h1>
            <p className="mt-2 text-lg text-nightSoft">
              {bookDetails}
            </p>
            <div className="mt-8">
              {book.pageImages?.length ? (
                <BookFlipReader book={book} />
              ) : book.pages.length > 0 ? (
                <BookReader book={book} />
              ) : (
                <div className="grid items-center gap-8 rounded-3xl border border-night/10 bg-white p-6 shadow-xl shadow-night/10 sm:grid-cols-[minmax(190px,260px)_1fr] sm:p-8">
                  <div className="relative mx-auto aspect-[0.76] w-full max-w-[260px] overflow-hidden rounded-[4px_12px_12px_4px] shadow-[0_18px_30px_rgba(20,38,77,.2)]">
                    <Image
                      src={book.cover}
                      alt={`Cover of ${book.title}`}
                      fill
                      sizes="(max-width: 640px) 70vw, 260px"
                      className="object-contain"
                    />
                  </div>
                  <div className="max-w-xl">
                    <h2 className="font-display text-2xl font-extrabold">Ready for storytime?</h2>
                    <p className="mt-3 leading-relaxed text-nightSoft">
                      This {book.pageCount}-page story is ready to read on the website.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <h1 className="font-display text-[clamp(32px,4vw,48px)] font-extrabold">That story hasn’t found its shelf yet.</h1>
            <p className="mt-3 max-w-xl text-lg text-nightSoft">
              Let’s head back to the bookshelf and look for another adventure.
            </p>
            <Link href="/bookshelf" className="mt-6 inline-block rounded-full bg-night px-6 py-3 font-bold text-white">
              Back to the bookshelf
            </Link>
          </>
        )}
      </section>
      <Footer />
    </main>
  );
}
