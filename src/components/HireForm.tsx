"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";

type Brief = {
  storyTitle: string;
  ageRange: string;
  pages: string;
  timeline: string;
  budget: string;
  manuscript: string;
  storyLink: string;
};

const EMPTY: Brief = { storyTitle: "", ageRange: "", pages: "", timeline: "", budget: "", manuscript: "Manuscript ready", storyLink: "" };

export default function HireForm({ prefill, prefillKey }: { prefill: string; prefillKey: number }) {
  const [form, setForm] = useState<Brief>({ ...EMPTY, storyTitle: prefill });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  // When the hero pill sends a story line, pre-fill the brief title.
  useEffect(() => {
    if (prefillKey > 0) setForm((f) => ({ ...f, storyTitle: prefill }));
  }, [prefillKey, prefill]);

  const set = (k: keyof Brief, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.storyTitle.trim() || !form.ageRange) {
      setError("Please add your story title and an age range, so I can quote properly.");
      return;
    }
    setError("");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-teal/40 bg-white p-8 text-center">
        <CheckCircle2 size={40} className="mx-auto text-teal" aria-hidden />
        <h3 className="mt-4 font-display text-2xl font-bold">Your brief is ready.</h3>
        <p className="mx-auto mt-2 max-w-lg text-nightSoft">
          This form does not send anywhere on its own. Your brief is prepared below — copy it and send it through
          the portfolio link, and I reply within 24 hours.
        </p>
        <p className="mx-auto mt-4 max-w-lg whitespace-pre-line rounded-2xl bg-paperSoft p-4 text-left text-sm">
          {`Story: ${form.storyTitle}\nAge range: ${form.ageRange}\nPages: ${form.pages || "Not set"}\nTimeline: ${form.timeline || "Not set"}\nBudget range: ${form.budget || "Not set"}\nManuscript: ${form.manuscript}\nStory link: ${form.storyLink || "None"}`}
        </p>
        <a href="https://oberon-dev.vercel.app/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-night px-6 py-3 font-bold text-white">
          Contact via my portfolio <ExternalLink size={16} />
        </a>
      </div>
    );
  }

  const input = "w-full rounded-2xl border border-night/15 bg-white px-4 py-3 outline-none focus:border-skyDeep";
  return (
    <Reveal>
      <form onSubmit={submit} className="rounded-3xl border border-night/10 bg-white p-7 shadow-xl shadow-night/5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="font-bold">Story title *
            <input className={input} value={form.storyTitle} onChange={(e) => set("storyTitle", e.target.value)} placeholder="e.g. The Night the Moon Fell" />
          </label>
          <label className="font-bold">Age range *
            <select className={input} value={form.ageRange} onChange={(e) => set("ageRange", e.target.value)}>
              <option value="">Choose an age range</option>
              <option>0–3</option><option>3–5</option><option>5–8</option><option>8–12</option>
            </select>
          </label>
          <label className="font-bold">Pages
            <input className={input} value={form.pages} onChange={(e) => set("pages", e.target.value)} placeholder="e.g. 24" inputMode="numeric" />
          </label>
          <label className="font-bold">Timeline
            <input className={input} value={form.timeline} onChange={(e) => set("timeline", e.target.value)} placeholder="e.g. Ready by Easter" />
          </label>
          <label className="font-bold">Budget range
            <select className={input} value={form.budget} onChange={(e) => set("budget", e.target.value)}>
              <option value="">Choose a range</option>
              <option>Under $500</option><option>$500 – $1,500</option><option>$1,500 – $3,000</option><option>$3,000+</option><option>Not sure yet</option>
            </select>
          </label>
          <label className="font-bold">Manuscript
            <select className={input} value={form.manuscript} onChange={(e) => set("manuscript", e.target.value)}>
              <option>Manuscript ready</option><option>Manuscript in progress</option><option>Story idea only</option>
            </select>
          </label>
          <label className="font-bold sm:col-span-2">Link to your story (optional)
            <input className={input} value={form.storyLink} onChange={(e) => set("storyLink", e.target.value)} placeholder="Google Doc, Dropbox or Drive link" />
          </label>
        </div>
        {error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 font-bold text-red-700">{error}</p>}
        <button type="submit" className="mt-6 w-full rounded-full bg-night px-6 py-4 font-bold text-white">
          Prepare my brief
        </button>
        <p className="mt-3 text-center text-sm text-nightSoft">
          Quote-only, no payment here. Or reach me through my portfolio:{" "}
          <a href="https://oberon-dev.vercel.app/" target="_blank" rel="noreferrer" className="font-bold underline">oberon-dev.vercel.app</a>
        </p>
      </form>
    </Reveal>
  );
}
