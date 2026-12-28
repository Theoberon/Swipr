"use client";

import { useEffect, useRef, useState } from "react";

const EYES = [
  { id: "l", cx: 277, cy: 202, rx: 26, ry: 28, tilt: 12 },
  { id: "r", cx: 411, cy: 241, rx: 27, ry: 26.5, tilt: 16 },
];
const NECK = "325 365";
const HEAD_ROTATION = 2.4;
const HEARTS = [-100, -60, -20, 22, 64, 104];

const clamp = (n: number, min = -1, max = 1) => Math.max(min, Math.min(max, n));

export default function Mascot() {
  const svg = useRef<SVGSVGElement>(null);
  const root = useRef<SVGGElement>(null);
  const head = useRef<SVGGElement>(null);
  const wingL = useRef<SVGGElement>(null);
  const wingR = useRef<SVGGElement>(null);
  const tail = useRef<SVGGElement>(null);
  const irises = useRef<(SVGGElement | null)[]>([]);
  const lids = useRef<(SVGRectElement | null)[]>([]);
  const lashes = useRef<(SVGPathElement | null)[]>([]);
  const brows = useRef<(SVGPathElement | null)[]>([]);
  const clickedAt = useRef(-Infinity);
  const [happy, setHappy] = useState(false);
  const [burst, setBurst] = useState(0);
  const happyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pointer: { x: number; y: number } | null = null;
    const eye = { x: 0, y: 0 };
    const neck = { x: 0, y: 0 };
    let nextBlink = performance.now() + 2000;
    let frame = 0;
    let last = performance.now();

    const move = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
    };
    const leave = () => {
      pointer = null;
    };
    const lift = (event: PointerEvent) => {
      if (event.pointerType === "touch") window.setTimeout(leave, 900);
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;

      let tx = 0;
      let ty = 0;
      if (pointer && svg.current) {
        const bounds = svg.current.getBoundingClientRect();
        const dx = pointer.x - (bounds.left + bounds.width * (344 / 564));
        const dy = pointer.y - (bounds.top + bounds.height * (222 / 581));
        const distance = Math.hypot(dx, dy);
        const reach = Math.max(distance, 220);
        tx = dx / reach;
        ty = dy / reach;
      }

      const fast = 1 - Math.exp(-dt / 60);
      const slow = 1 - Math.exp(-dt / 280);
      eye.x += (tx - eye.x) * fast;
      eye.y += (ty - eye.y) * fast;
      neck.x += (tx - neck.x) * slow;
      neck.y += (ty - neck.y) * slow;

      irises.current.forEach((element) =>
        element?.setAttribute("transform", `translate(${eye.x * 6.5} ${eye.y * 5.5})`),
      );

      const since = now - clickedAt.current;
      const excited = since < 900 ? 1 - since / 900 : 0;
      const bob = Math.sin(now / 550) * 1.3;
      const nod = excited ? Math.sin(since / 85) * 2.2 * excited : 0;
      head.current?.setAttribute(
        "transform",
        `translate(${neck.x * 3.5} ${neck.y * 2.5 + bob}) rotate(${neck.x * HEAD_ROTATION + nod} ${NECK})`,
      );

      const flap = excited ? Math.sin(since / 75) * 5 * excited : 0;
      const sway = Math.sin(now / 900) * 1.4;
      wingL.current?.setAttribute("transform", `rotate(${sway + flap} 215 318)`);
      wingR.current?.setAttribute("transform", `rotate(${-sway - flap} 425 358)`);

      const flick = Math.max(0, Math.sin(now / 420)) * (Math.sin(now / 1900) > 0 ? 9 : 2);
      const wag = excited ? Math.abs(Math.sin(since / 60)) * 16 * excited : 0;
      tail.current?.setAttribute("transform", `rotate(${-(flick + wag)} 152 532)`);

      const hop = since < 450 ? -Math.sin((since / 450) * Math.PI) * 22 : 0;
      root.current?.setAttribute("transform", `translate(0 ${hop})`);

      if (now > nextBlink + 180) nextBlink = now + 2200 + Math.random() * 3000;
      const blinkProgress = (now - nextBlink) / 180;
      const shut = blinkProgress > 0 && blinkProgress < 1 ? Math.sin(blinkProgress * Math.PI) : 0;
      EYES.forEach((eyeConfig, index) => {
        const drop = clamp(shut, 0, 1) * (eyeConfig.ry * 2 + 18);
        lids.current[index]?.setAttribute("height", `${drop}`);
        lashes.current[index]?.setAttribute(
          "transform",
          `translate(0 ${drop - eyeConfig.ry - 12})`,
        );
        lashes.current[index]?.setAttribute("opacity", shut > 0.3 ? "1" : "0");
        brows.current[index]?.setAttribute("visibility", shut > 0.3 ? "hidden" : "visible");
      });

      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("pointerup", lift);
    window.addEventListener("pointercancel", lift);
    window.addEventListener("blur", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", lift);
      window.removeEventListener("pointercancel", lift);
      window.removeEventListener("blur", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(
    () => () => {
      if (happyTimer.current) clearTimeout(happyTimer.current);
    },
    [],
  );

  const pet = () => {
    clickedAt.current = performance.now();
    setHappy(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBurst((current) => current + 1);
    }
    if (happyTimer.current) clearTimeout(happyTimer.current);
    happyTimer.current = setTimeout(() => setHappy(false), 900);
  };

  return (
    <button
      type="button"
      onClick={pet}
      aria-label="Pet the Swipr dragon"
      className="block h-full w-full cursor-pointer select-none rounded-3xl focus-visible:outline-2 focus-visible:outline-sky-500"
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      <svg
        ref={svg}
        viewBox="0 0 564 581"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {EYES.map((eye) => (
            <clipPath key={eye.id} id={`eye-${eye.id}`}>
              <ellipse
                cx={eye.cx}
                cy={eye.cy}
                rx={eye.rx}
                ry={eye.ry}
                transform={`rotate(${eye.tilt} ${eye.cx} ${eye.cy})`}
              />
            </clipPath>
          ))}
          <clipPath id="neck-underlay-clip">
            <path d="M178 314 Q250 337 325 350 Q410 340 500 310 L500 370 L178 370Z" />
          </clipPath>
          <filter id="head-soft-shadow" x="-25%" y="-25%" width="150%" height="165%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="blur" />
            <feOffset in="blur" dx="0" dy="4" result="offset" />
            <feComponentTransfer in="offset" result="shadow">
              <feFuncA type="linear" slope="0.16" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="iris" cx="50%" cy="65%" r="60%">
            <stop offset="0%" stopColor="#4a3550" />
            <stop offset="55%" stopColor="#1f1a30" />
            <stop offset="100%" stopColor="#0f0d1a" />
          </radialGradient>
          {EYES.map((eye, index) => (
            <clipPath key={eye.id} id={`lid-${eye.id}`}>
              <rect
                ref={(element) => {
                  lids.current[index] = element;
                }}
                x={eye.cx - 42}
                y={eye.cy - eye.ry - 12}
                width="84"
                height="0"
              />
            </clipPath>
          ))}
        </defs>

        <image href="/mascot/ground-shadow.webp" width="564" height="581" />

        <g ref={root}>
          <g ref={wingL}>
            <image href="/mascot/wing-left.webp" width="564" height="581" />
          </g>
          <g ref={wingR}>
            <image href="/mascot/wing-right.webp" width="564" height="581" />
          </g>
          <image
            href="/mascot/body.webp"
            width="564"
            height="581"
            style={{ filter: "brightness(1.04) contrast(0.9)" }}
          />
          <g ref={tail}>
            <image href="/mascot/tail.webp" width="564" height="581" />
          </g>
          <g clipPath="url(#neck-underlay-clip)" opacity="0.62">
            <image href="/mascot/head.webp" width="564" height="581" />
          </g>

          <g ref={head} filter="url(#head-soft-shadow)">
            <image href="/mascot/head.webp" width="564" height="581" />

            {EYES.map((eye, index) => (
              <g key={eye.id}>
                <g clipPath={`url(#eye-${eye.id})`}>
                  <rect
                    x={eye.cx - 36}
                    y={eye.cy - 36}
                    width="72"
                    height="72"
                    fill="#dce9f3"
                  />
                  <g ref={(element) => {
                    irises.current[index] = element;
                  }}>
                    <circle cx={eye.cx + 1} cy={eye.cy + 0.8} r="23" fill="url(#iris)" />
                    <circle cx={eye.cx + 9} cy={eye.cy - 10} r="5.4" fill="#fff" />
                    <circle
                      cx={eye.cx - 8}
                      cy={eye.cy + 12}
                      r="2.1"
                      fill="#fff"
                      opacity="0.7"
                    />
                  </g>
                </g>

                <g clipPath={`url(#lid-${eye.id})`}>
                  <image href="/mascot/lids.webp" width="564" height="581" />
                </g>
                <g transform={`rotate(${eye.tilt} ${eye.cx} ${eye.cy})`}>
                  <path
                    ref={(element) => {
                      lashes.current[index] = element;
                    }}
                    d={`M${eye.cx - 22} ${eye.cy} q22 13 44 0`}
                    stroke="#1c2440"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0"
                  />
                </g>
                <path
                  ref={(element) => {
                    brows.current[index] = element;
                  }}
                  d={`M${eye.cx - eye.rx} ${eye.cy - 4} C${eye.cx - eye.rx + 3} ${eye.cy - eye.ry - 8} ${eye.cx + eye.rx - 6} ${eye.cy - eye.ry - 8} ${eye.cx + eye.rx + 4} ${eye.cy - 3}`}
                  transform={`rotate(${eye.tilt} ${eye.cx} ${eye.cy})`}
                  stroke="#1c2440"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  fill="none"
                  opacity={happy ? 0 : 0.9}
                />
              </g>
            ))}

            {happy && (
              <g>
                <image href="/mascot/lids.webp" width="564" height="581" />
                {EYES.map((eye) => (
                  <path
                    key={eye.id}
                    d={`M${eye.cx - 20} ${eye.cy + 6} q20 -24 40 0`}
                    transform={`rotate(${eye.tilt} ${eye.cx} ${eye.cy})`}
                    stroke="#1c2440"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                  />
                ))}
              </g>
            )}

            {happy && (
              <g>
                <path d="M297 283 Q320 294 348 301 C342 338 303 328 297 283Z" fill="#5a2338" />
                <path d="M312 316 Q326 303 340 314 Q327 329 312 316Z" fill="#e87f8c" />
              </g>
            )}
          </g>
        </g>

        {burst > 0 && (
          <g key={burst} aria-hidden="true">
            {HEARTS.map((offset, index) => (
              <text
                key={offset}
                x="325"
                y="180"
                fontSize="34"
                fill="#f472b6"
                textAnchor="middle"
                opacity="0"
              >
                ♥
                <animate
                  attributeName="opacity"
                  begin="indefinite"
                  dur="0.9s"
                  values="1;0"
                  fill="freeze"
                  ref={(element: SVGAnimateElement | null) => element?.beginElement()}
                />
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  begin="indefinite"
                  dur="0.9s"
                  from="0 0"
                  to={`${offset} ${-80 - (index % 3) * 26}`}
                  fill="freeze"
                  ref={(element: SVGAnimateTransformElement | null) => element?.beginElement()}
                />
              </text>
            ))}
          </g>
        )}
      </svg>
    </button>
  );
}
