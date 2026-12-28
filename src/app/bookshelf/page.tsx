import type { Metadata } from "next";
import Footer from "@/components/Footer";
import InteractiveBookshelf from "@/components/InteractiveBookshelf";
import Nav from "@/components/Nav";
import { BOOKS } from "@/data/books";

export const metadata: Metadata = {
  title: "Bookshelf — Swipr Kiddies Library",
  description: "A cozy shelf for stories to read together.",
};

export default function BookshelfPage() {
  return (
    <main id="top" className="min-h-screen">
      <Nav />
      <section className="min-h-[calc(100svh-88px)] bg-gradient-to-b from-[#a7c7e1] via-[#e9f4fb] to-[#fff8ec] px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px]">
          <h1 className="text-[clamp(38px,5vw,60px)] font-extrabold leading-tight">
            Bookshelf
          </h1>
        </div>
        <div className="mx-auto mt-6 max-w-[1180px]">
          <InteractiveBookshelf
            books={BOOKS}
            initialLayout="grid"
            showLayoutToggle={false}
          />
        </div>
      </section>
      <Footer />
    </main>
  );
}
