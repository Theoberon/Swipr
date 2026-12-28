import InteractiveBookshelf from "@/components/InteractiveBookshelf";
import { BOOKS } from "@/data/books";
import Reveal from "./Reveal";

export default function BooksSection() {
  return (
    <section
      id="books"
      className="relative scroll-mt-28 bg-gradient-to-b from-[#a7c7e1] via-[#e9f4fb] to-[#fff8ec] px-5 py-12 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 z-10 h-44 overflow-visible sm:-top-36 sm:h-52 md:-top-44 md:h-60"
      >
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="xMidYMin slice"
          className="h-full w-full"
          focusable="false"
          overflow="visible"
        >
          <defs>
            <linearGradient id="cloud-seam-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#f8fcff" stopOpacity="0.48" />
              <stop offset="42%" stopColor="#ffffff" stopOpacity="0.72" />
              <stop offset="72%" stopColor="#f6fbff" stopOpacity="0.94" />
              <stop offset="90%" stopColor="#e9f4fb" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#e9f4fb" stopOpacity="0" />
            </linearGradient>
            <filter id="cloud-seam-soften" x="-10%" y="-30%" width="120%" height="160%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id="cloud-seam-fluff" x="-5%" y="-15%" width="110%" height="130%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.03 0.12"
                numOctaves="3"
                seed="7"
                result="cloud-noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="cloud-noise"
                scale="12"
                xChannelSelector="R"
                yChannelSelector="G"
                result="soft-edge"
              />
              <feGaussianBlur in="soft-edge" stdDeviation="2.6" />
            </filter>
            <radialGradient id="cloud-seam-highlight">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.76" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <path
              id="cloud-seam-shape"
              d={`
                M0 145
                C45 144 75 132 110 134
                C140 136 153 112 176 110
                C198 80 235 72 262 100
                C285 76 326 78 349 107
                C374 91 405 96 428 122
                C468 134 508 117 548 105
                C566 65 607 47 646 72
                C677 30 737 28 772 68
                C804 38 866 39 895 74
                C928 35 990 35 1023 74
                C1055 48 1095 45 1125 72
                C1150 52 1188 54 1210 82
                C1235 48 1275 50 1300 78
                C1330 56 1370 63 1440 88
                L1440 232
                L0 232
                Z
              `}
            />
            <clipPath id="cloud-seam-clip">
              <use href="#cloud-seam-shape" />
            </clipPath>
          </defs>
          <use
            href="#cloud-seam-shape"
            fill="#eaf6ff"
            opacity="0.2"
            filter="url(#cloud-seam-soften)"
            transform="translate(0 1)"
          />
          <use
            href="#cloud-seam-shape"
            fill="url(#cloud-seam-fill)"
            filter="url(#cloud-seam-fluff)"
          />
          <g clipPath="url(#cloud-seam-clip)" opacity="0.64">
            <ellipse cx="176" cy="82" rx="150" ry="42" fill="url(#cloud-seam-highlight)" />
            <ellipse cx="515" cy="89" rx="165" ry="38" fill="url(#cloud-seam-highlight)" />
            <ellipse cx="855" cy="86" rx="172" ry="44" fill="url(#cloud-seam-highlight)" />
            <ellipse cx="1208" cy="86" rx="185" ry="43" fill="url(#cloud-seam-highlight)" />
          </g>
        </svg>
      </div>
      <Reveal>
        <InteractiveBookshelf books={BOOKS} />
      </Reveal>
    </section>
  );
}
