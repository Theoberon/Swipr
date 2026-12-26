export default function Footer() {
  return (
    <footer className="bg-night py-14 text-white">
      <div className="mx-auto max-w-[1180px] px-5">
        <p className="font-display text-[clamp(48px,10vw,120px)] font-extrabold leading-none tracking-tight text-white/15" aria-hidden>
          OBERON
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <div>
            <p className="font-display text-xl font-bold">Oberon Illustrates</p>
            <p className="text-white/70">Children&rsquo;s book illustration, Lagos, Nigeria.</p>
          </div>
          <a href="https://oberon-dev.vercel.app/" target="_blank" rel="noreferrer" className="rounded-full bg-white px-5 py-2.5 font-bold text-night">
            oberon-dev.vercel.app
          </a>
        </div>
        <p className="mt-6 text-sm text-white/50">Children&rsquo;s book illustration only. No shop, no payment, no login on this site.</p>
      </div>
    </footer>
  );
}
