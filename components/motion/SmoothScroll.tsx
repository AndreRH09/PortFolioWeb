"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/*
 * Page motion, client side:
 * - Inertial scroll with a slight lag (reference: gionatannese.com). Wheel only; touch keeps native scrolling.
 *   Anchors respect html scroll-padding-top (88px).
 * - Reveal: [data-reveal] elements fade up once when they enter; each batch is staggered by 80ms.
 * - Lens: .lens is a fixed band at the viewport's bottom edge that blurs and fringes what passes under it
 *   (everything but the nav, which sits above it). Its strength rises with scroll velocity via --lv.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      let k = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.transitionDelay = `${k++ * 80}ms`;
        el.classList.add("in");
        el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
        io.unobserve(el);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    const root = document.documentElement;
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.9, anchors: true, autoRaf: true });
    lenis.on("scroll", (l: Lenis) => root.style.setProperty("--lv", Math.min(Math.abs(l.velocity) / 40, 1).toFixed(2)));
    return () => { io.disconnect(); lenis.destroy(); };
  }, []);
  return <div className="lens" aria-hidden="true" />;
}
