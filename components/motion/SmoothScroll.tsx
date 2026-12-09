"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Anchors respect html scroll-padding-top (88px).
// Inertial scroll with a slight lag (reference: gionatannese.com). Wheel only; touch keeps native scrolling.
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.9, anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
