"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, BookOpen, Eye, Heart, Sparkles } from "lucide-react";
import InteractiveMascot from "@/components/InteractiveMascot";

/*
 * HeroCards — the Dino-style strip that used to sit under the old
 * hero: the "Tell me about your story" pill (a real interaction,
 * it pre-fills the Hire brief form below) and the three glass
 * cards. It now sits under the film section, in normal flow, so
 * it is readable with no JS, with reduced motion, and on mobile.
 */
export default function HeroCards({ onStory }: { onStory: (story: string) => void }) {
  const [story, setStory] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onStory(story.trim());
  };

  return (
    <section className="bg-gradient-to-b from-skyPale via-skySoft/60 to-paper">
      <div className="mx-auto max-w-[1180px] px-5 pb-16 pt-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(28px,3.5vw,40px)] font-extrabold">Say hello to Dino.</h2>
          <p className="mt-2 text-lg text-nightSoft">
            The site mascot, not a book page. He watches where your mouse goes.
          </p>
        </div>
        <div className="mx-auto mt-8 max-w-2xl">
          <InteractiveMascot variant="hero" />
        </div>
        <form
          onSubmit={submit}
          className="mx-auto flex max-w-md items-center gap-2 rounded-full border border-night/10 bg-white p-2 pl-5 shadow-lg shadow-night/10"
        >
          <Sparkles size={18} className="shrink-0 text-skyDeep" aria-hidden />
          <label htmlFor="story-pill" className="sr-only">
            Tell me about your story
          </label>
          <input
            id="story-pill"
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder="Tell me about your story..."
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-nightSoft/70"
          />
          <button type="submit" aria-label="Start your brief" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-skyDeep text-white">
            <ArrowRight size={20} />
          </button>
        </form>
        <p className="mt-3 text-center text-sm text-nightSoft">
          Type a line about your story, and it lands in the brief form below.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: BookOpen, title: "One character, every page", text: "Same face, same outfit, same hair, from page one to the last page." },
            { icon: Eye, title: "Read it first", text: "Open a whole book and read it here, before you ask me to illustrate yours." },
            { icon: Heart, title: "Made for publishers", text: "Print-ready files for KDP and IngramSpark, with a clear, kind process." },
          ].map((c) => (
            <div key={c.title} className="rounded-3xl border border-white/60 bg-white/45 p-6 shadow-lg shadow-night/5 backdrop-blur-md">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-skyDeep">
                <c.icon size={22} aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-bold">{c.title}</h3>
              <p className="mt-1 text-nightSoft">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
