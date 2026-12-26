import Link from "next/link";
import { BOOKS } from "@/data/books";
import BookReader from "@/components/BookReader";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = BOOKS.find((b) => b.slug === slug) ?? null;

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-[1180px] px-5 py-14">
        {book ? (
          <>
            <h1 className="font-display text-[clamp(32px,4vw,48px)] font-extrabold">{book.title}</h1>
            <p className="mt-2 text-lg text-nightSoft">
              {book.author} · Ages {book.ageRange} · {book.pageCount} pages
            </p>
            <div className="mt-8">
              <BookReader book={book} />
            </div>
          </>
        ) : (
          <>
            <h1 className="font-display text-[clamp(32px,4vw,48px)] font-extrabold">This book is not here yet.</h1>
            <p className="mt-3 max-w-xl text-lg text-nightSoft">
              There is no book with the address “{slug}” yet. Book slots stay empty until a real book is supplied,
              with its cover, pages in order, text and PDF. Nothing fake is shown in its place.
            </p>
            <Link href="/#books" className="mt-6 inline-block rounded-full bg-night px-6 py-3 font-bold text-white">
              Back to the books
            </Link>
          </>
        )}
      </section>
      <Footer />
    </main>
  );
}
