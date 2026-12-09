"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/*
 * Page motion, client side:
 * - Inertial scroll with a slight lag (reference: gionatannese.com). Wheel only; touch keeps native scrolling.
 *   Anchors respect html scroll-padding-top (88px).
 * - Reveal: [data-reveal] elements fade up once when they enter; each batch is staggered by 80ms.
 * - Lens: .lens is a fixed band at the viewport's bottom edge, under the nav, always on. Its backdrop goes through
 *   the SVG filter #lens, a glass bubble: the displacement is 0 at the band's top edge and grows as t^3 toward the
 *   bottom, so content stretches and "drips" into the edge with no visible seam (no mask, so no ghosting).
 *   Red+green and blue are displaced with slightly different scales (dispersion): the iridescent fringe appears only where
 *   the glass bends. Content flows through it as you scroll.
 *   Browsers without SVG backdrop filters get no lens (globals.css).
 */

// Green = vertical sample offset: 128 (none) at the top, falling as t^3 to 0 (sample k px above) at the bottom.
const STOPS: [number, number][] = [[0, 128], [0.4, 120], [0.6, 100], [0.8, 63], [0.9, 35], [1, 0]];
const MAP = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="none"><linearGradient id="y" x2="0" y2="1">${STOPS.map(([o, g]) => `<stop offset="${o}" stop-color="rgb(128,${g},0)"/>`).join("")}</linearGradient><rect width="100" height="100" fill="url(#y)"/></svg>`,
)}`;
const DISPERSION = [1.04, 0.93]; // R+G, B scale factors. Two passes, not three: the third cost a steady 60 -> 30 fps.

export default function SmoothScroll() {
  const lens = useRef<HTMLDivElement>(null);
  const disp = useRef<(SVGFEDisplacementMapElement | null)[]>([]);
  const filter = useRef<SVGFilterElement>(null);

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

    // Chromium resolves backdrop filters in the band's own px space; % regions misplace the map, so size in px.
    // Strength is fixed (scale 0.55 x band height; max pull ~0.3H keeps the t^3 mapping monotonic). Changing filter
    // attributes per frame forces Chromium to rebuild the filter (measured: 25 fps), so the bubble does not animate.
    const size = () => {
      const l = lens.current, f = filter.current; if (!l || !f) return;
      const W = String(l.offsetWidth), H = String(l.offsetHeight);
      for (const el of [f, f.querySelector("feImage")]) { el?.setAttribute("width", W); el?.setAttribute("height", H); }
      disp.current.forEach((d, i) => d?.setAttribute("scale", (l.offsetHeight * 0.55 * DISPERSION[i]).toFixed(1)));
      // Re-attach the filter: otherwise Chromium keeps the first (pre-size) filter on a slow path (measured 30 vs 60 fps).
      l.style.display = "none"; void l.offsetWidth; l.style.display = "";
    };
    size();
    addEventListener("resize", size);

    const lenis = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? null
      : new Lenis({ lerp: 0.08, wheelMultiplier: 0.9, anchors: true, autoRaf: true });
    return () => { io.disconnect(); lenis?.destroy(); removeEventListener("resize", size); };
  }, []);

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter ref={filter} id="lens" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="0" height="0" colorInterpolationFilters="sRGB">
          <feImage href={MAP} x="0" y="0" width="0" height="0" preserveAspectRatio="none" result="map" />
          {["rg", "b"].map((c, i) => (
            <feDisplacementMap key={c} ref={(el) => { disp.current[i] = el; }} in="SourceGraphic" in2="map" scale="0" xChannelSelector="R" yChannelSelector="G" result={`d${c}`} />
          ))}
          <feColorMatrix in="drg" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="rg" />
          <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
          <feBlend in="rg" in2="b" mode="screen" />
        </filter>
      </svg>
      <div ref={lens} className="lens" aria-hidden="true" />
    </>
  );
}
