"use client";

import type { ReactNode } from "react";

// Global spotlight: a graphite radial follows the pointer over every tile grid and tile (CSS vars --mx/--my).
export default function Spotlight({ children }: { children: ReactNode }) {
  const set = (root: HTMLElement, x: number | null, y: number | null) =>
    root.querySelectorAll<HTMLElement>(".tiles,.tile").forEach((t) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", x === null ? "-999px" : `${x - r.left}px`);
      t.style.setProperty("--my", y === null ? "-999px" : `${y - r.top}px`);
    });
  return (
    <div
      className="sk"
      onPointerMove={(e) => e.pointerType === "mouse" && set(e.currentTarget, e.clientX, e.clientY)}
      onPointerLeave={(e) => set(e.currentTarget, null, null)}
    >
      {children}
    </div>
  );
}
