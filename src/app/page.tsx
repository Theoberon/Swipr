"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import FilmSection from "@/components/FilmSection";
import HeroCards from "@/components/HeroCards";
import BooksSection from "@/components/BooksSection";
import CharacterLab from "@/components/CharacterLab";
import ProcessStrip from "@/components/ProcessStrip";
import Services from "@/components/Services";
import HireForm from "@/components/HireForm";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Home() {
  const [prefill, setPrefill] = useState("");
  const [prefillKey, setPrefillKey] = useState(0);

  const onStory = (story: string) => {
    setPrefill(story);
    setPrefillKey((k) => k + 1);
    document.getElementById("hire")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <Nav />
      <FilmSection />
      <HeroCards onStory={onStory} />
      <BooksSection />
      <CharacterLab />
      <ProcessStrip />
      <Services />
      <section id="hire" className="mx-auto max-w-[1180px] scroll-mt-28 px-5 py-20">
        <Reveal>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-skyDeep">Hire me</p>
          <h2 className="mt-3 text-[clamp(32px,4vw,48px)] font-extrabold">Tell me about your story.</h2>
          <p className="mt-3 max-w-2xl text-lg text-nightSoft">
            A short brief, not a long questionnaire. Fill it in, prepare it, and send it through my portfolio.
            I reply within 24 hours.
          </p>
        </Reveal>
        <div className="mt-10">
          <HireForm prefill={prefill} prefillKey={prefillKey} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
