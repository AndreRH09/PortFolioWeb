"use client";

import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

// Liquid glass pill: the active item is a graphite pill that slides; the bar hides on scroll down and returns on scroll up.
export default function Header() {
  const [active, setActive] = useState("hero");
  const [hidden, setHidden] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });

    // ponytail: passive scroll listener, rAF-throttled; the only way to read scroll direction
    let lastY = window.scrollY, ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setHidden(y > lastY && y > 300);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    const place = () => { const a = links.current[active]; if (a) setPill({ left: a.offsetLeft, width: a.offsetWidth }); };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <header className={`hdr${hidden ? " hide" : ""}`}>
      <nav aria-label="Main">
        <span className="pill" aria-hidden="true" style={{ transform: `translateX(${pill.left}px)`, width: pill.width }} />
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            ref={(el) => { links.current[s.id] = el; }}
            className={active === s.id ? "on" : undefined}
            aria-current={active === s.id ? "true" : undefined}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
