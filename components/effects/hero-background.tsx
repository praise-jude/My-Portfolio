"use client";

import { useRef, type PointerEvent } from "react";
import { ParticleField } from "./particle-field";

const snippets = [
  {
    code: "const developer = {\n  name: 'Jude',\n  ships: true,\n};",
    className: "left-[4%] top-[14%] hidden text-cyan-300/35 md:block",
  },
  {
    code: "$ git push origin main\n✓ build passed\n✓ deployed",
    className: "right-[4%] top-[17%] hidden text-emerald-300/35 md:block",
  },
  {
    code: "async function solve(problem) {\n  return build(problem);\n}",
    className: "bottom-[14%] left-[5%] hidden text-violet-300/35 md:block",
  },
  {
    code: "<Product\n  secure\n  scalable\n/>",
    className: "bottom-[16%] right-[7%] hidden text-sky-300/35 md:block",
  },
];

export function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    ref.current.style.setProperty("--px", `${px}%`);
    ref.current.style.setProperty("--py", `${py}%`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{ ["--px" as string]: "50%", ["--py" as string]: "38%" }}
    >
      {/* base grid */}
      <div className="absolute inset-0 bg-grid mask-fade-radial opacity-60" />

      {/* mouse-reactive glow mask over the grid */}
      <div
        className="absolute inset-0 bg-grid opacity-90 transition-[background-position] duration-300"
        style={{
          maskImage:
            "radial-gradient(420px circle at var(--px) var(--py), black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(420px circle at var(--px) var(--py), black 0%, transparent 75%)",
        }}
      />

      {/* indigo, cyan and violet aurora */}
      <div className="absolute left-[-12%] top-[-6%] h-[32rem] w-[32rem] animate-pulse-slow rounded-full bg-indigo-600/35 blur-[120px]" />
      <div className="absolute right-[-10%] top-[18%] h-[28rem] w-[28rem] animate-float rounded-full bg-cyan-500/25 blur-[130px]" />
      <div className="absolute bottom-[-8%] left-1/4 h-[26rem] w-[26rem] rounded-full bg-violet-600/30 blur-[140px]" />

      {/* faint code around the edges */}
      {snippets.map((snippet) => (
        <pre
          key={snippet.code}
          className={`absolute animate-float font-mono text-[10px] leading-relaxed sm:text-xs ${snippet.className}`}
        >
          {snippet.code}
        </pre>
      ))}

      <ParticleField />

      {/* vignette to keep focus centered */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
