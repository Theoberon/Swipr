"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Eye, Heart, Sparkles } from "lucide-react";

export default function Hero({ onStory }: { onStory: (story: string) => void }) {
  const [story, setStory] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onStory(story.trim());
  };

  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-skySoft via-sky to-skyPale">
      {/* soft bubbles, decorative only */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="absolute left-[8%] top-[18%] h-5 w-5 rounded-full bg-white/50" />
        <span className="absolute right-[12%] top-[12%] h-10 w-10 rounded-full border-2 border-white/50" />
        <span className="absolute right-[28%] top-[62%] h-4 w-4 rounded-full bg-accent" />
        <span className="absolute left-[42%] top-[8%] h-3 w-3 rounded-full bg-white/60" />
      </div>

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-8 px-5 pb-16 pt-10 md:grid-cols-2 md:pt-16">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-nightSoft">kiddie&rsquo;s book library</p>
          <h1 className="mt-4 text-[clamp(42px,6vw,68px)] font-extrabold leading-[1.02]">
            Stories that stay with you, page after page.
          </h1>
          <p className="mt-5 max-w-md text-lg text-nightSoft">
            I illustrate children&rsquo;s books where one character stays the same, page after page.
          </p>

          <form onSubmit={submit} className="mt-7 flex max-w-md items-center gap-2 rounded-full border border-night/10 bg-white p-2 pl-5 shadow-lg shadow-night/10">
            <Sparkles size={18} className="shrink-0 text-skyDeep" aria-hidden />
            <label htmlFor="story-pill" className="sr-only">Tell me about your story</label>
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
          <p className="mt-3 text-sm text-nightSoft">Type a line about your story, and it lands in the brief form below.</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#books" className="rounded-full bg-night px-6 py-3 font-bold text-white">Read the books</a>
            <a href="#hire" className="rounded-full border border-night/20 bg-white/60 px-6 py-3 font-bold">Hire me</a>
          </div>
        </div>

        <div className="relative">
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            {/*
              Site mascot stand-in, NOT a book illustration. A friendly
              dragon made for this site's hero, to be replaced with
              Oberon's real art before pitching to authors.
            */}
            <Image
              src="/mascot.webp"
              alt="A friendly fluffy blue baby dragon, the site mascot"
              width={700}
              height={880}
              priority
              className="mx-auto w-full max-w-[520px] rounded-[2rem] shadow-2xl shadow-night/20"
            />
          </motion.div>
          <p className="mt-3 text-center text-xs text-nightSoft">
            Site mascot, not a book page. The books below are illustrated from his real art, supplied separately.
          </p>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 gap-4 px-5 pb-12 sm:grid-cols-3">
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
    </section>
  );
}
