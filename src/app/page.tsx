import { BookOpen } from "lucide-react";
import Nav from "@/components/Nav";
import LibraryHero from "@/components/LibraryHero";
import BooksSection from "@/components/BooksSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top">
      <Nav />
      <LibraryHero />
      <BooksSection />
      <section id="about" className="scroll-mt-28 bg-[#fff8ec] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] rounded-[2.25rem] bg-white/75 p-2.5 shadow-[0_16px_48px_rgba(20,38,77,0.08)] sm:p-4">
          <div className="grid overflow-hidden rounded-[1.75rem] md:grid-cols-[0.92fr_1.08fr]">
            <div
              aria-hidden="true"
              className="relative grid min-h-[250px] place-items-center overflow-hidden bg-[#24385d] sm:min-h-[340px]"
            >
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 480 340"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id="room-wall" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#2b426a" />
                    <stop offset="1" stopColor="#1c2b49" />
                  </linearGradient>
                  <radialGradient id="lamp-glow">
                    <stop stopColor="#ffd780" stopOpacity=".42" />
                    <stop offset="1" stopColor="#ffd780" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="chair-fabric" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#627da3" />
                    <stop offset="1" stopColor="#3c5277" />
                  </linearGradient>
                  <linearGradient id="throw-fabric" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#f4d899" />
                    <stop offset="1" stopColor="#dba968" />
                  </linearGradient>
                </defs>
                <rect width="480" height="340" fill="url(#room-wall)" />
                <circle cx="92" cy="142" r="118" fill="url(#lamp-glow)" />
                <circle cx="64" cy="68" r="2" fill="#dbe8ff" opacity=".8" />
                <circle cx="190" cy="52" r="2" fill="#dbe8ff" opacity=".7" />
                <circle cx="224" cy="104" r="1.5" fill="#dbe8ff" opacity=".6" />
                <path d="m209 77 3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#f6d58a" />
                <path d="M270 35h164v171H270z" fill="#172845" />
                <rect x="281" y="46" width="142" height="151" rx="18" fill="#304b73" />
                <path d="M352 48v147M283 121h138" stroke="#192c4b" strokeWidth="7" />
                <path d="M393 68c-3 12 3 22 15 26-10 8-25 5-31-5-7-11-3-25 8-32 1 4 4 8 8 11Z" fill="#f6d58a" />
                <circle cx="314" cy="84" r="2" fill="#fff1c8" />
                <path d="m380 145 2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#fff1c8" />
                <path d="M260 34c16 23 12 71 8 145l-20 13c4-77-4-126-15-145z" fill="#526b91" />
                <path d="M435 34c-15 28-10 86-4 145l20 13c-7-76 2-124 13-145z" fill="#526b91" />
                <path d="M0 281h480v59H0z" fill="#1a2945" />
                <ellipse cx="259" cy="310" rx="178" ry="25" fill="#617798" opacity=".3" />
                <rect x="39" y="229" width="112" height="12" rx="6" fill="#a87b58" />
                <path d="M50 241h8v45h-8zM132 241h8v45h-8z" fill="#79563f" />
                <path d="M73 157h47l12 52H61z" fill="#f2c568" />
                <path d="M94 209v19" stroke="#e9bc63" strokeWidth="6" />
                <ellipse cx="94" cy="229" rx="18" ry="4" fill="#edc574" />
                <path d="M103 214h39v7h-39z" fill="#9d6680" />
                <path d="M108 205h32v8h-32z" fill="#e88e73" />
                <path d="M151 197c0-43 28-70 67-70h45c40 0 68 27 68 70v67H151z" fill="url(#chair-fabric)" stroke="#8299b9" strokeWidth="4" />
                <rect x="171" y="146" width="140" height="112" rx="38" fill="#7790b1" />
                <path d="M145 218c-16 0-25 11-25 28v22c0 13 10 23 23 23h39v-28h-20v-45z" fill="#455e82" />
                <path d="M338 218c16 0 25 11 25 28v22c0 13-10 23-23 23h-39v-28h20v-45z" fill="#455e82" />
                <path d="M153 236c8-12 21-18 38-18h119c18 0 31 7 39 19v27H153z" fill="#617b9f" />
                <path d="M276 157c27 8 39 30 40 56l-4 65c-15 15-37 18-56 8l-1-63c-1-26 3-47 21-66Z" fill="url(#throw-fabric)" />
                <path d="M265 174c16 9 28 12 43 12M263 188c17 10 30 13 44 14M262 202c17 10 30 13 44 14" stroke="#fff0c7" strokeWidth="3" opacity=".7" />
                <path d="M169 288l-5 24M324 288l6 24" stroke="#293b5c" strokeWidth="10" strokeLinecap="round" />
                <path d="M166 312h-12M329 312h12" stroke="#293b5c" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex flex-col items-start justify-center px-6 py-8 sm:px-10 sm:py-12 lg:px-16">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#e7f2ff] px-4 py-2 text-sm font-extrabold text-[#315f9b]">
                <BookOpen size={16} aria-hidden />
                About Swipr
              </p>
              <h2 className="mt-5 max-w-xl text-[clamp(34px,4.2vw,52px)] font-extrabold leading-[1.04]">
                Stories are better together.
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-nightSoft">
                Swipr brings kids and their grown-ups together to discover stories, read side by side, and imagine what comes next.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
