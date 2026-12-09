"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { certifications } from "@/lib/data";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export default function Certifications() {
  const [mode, setMode] = useState<"relevance" | "date">("relevance");
  const list = useRef<HTMLUListElement>(null);
  const before = useRef<Map<string, DOMRect>>(new Map());

  const sorted = [...certifications].sort((a, b) =>
    mode === "date" ? b.date.getTime() - a.date.getTime() : (b.relevance || 0) - (a.relevance || 0),
  );

  const sortBy = (m: "relevance" | "date") => {
    if (m === mode) return;
    before.current = new Map([...(list.current?.children ?? [])].map((li) => [(li as HTMLElement).dataset.k!, li.getBoundingClientRect()]));
    setMode(m);
  };

  // FLIP: animate each row from its old position to the new one.
  useLayoutEffect(() => {
    const prev = before.current;
    if (!prev.size || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [...(list.current?.children ?? [])].forEach((li, i) => {
      const a = prev.get((li as HTMLElement).dataset.k!), b = li.getBoundingClientRect();
      if (a) li.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: "none" }], { duration: 560, delay: i * 18, easing: "cubic-bezier(.16,1,.3,1)" });
    });
    before.current = new Map();
  }, [mode]);

  return (
    <section id="certifications" className="blk">
      <div className="wrap">
        <div className="chead">
          <h2 className="disp h2">Certifications</h2>
          <div className="sort" role="group" aria-label="Sort certifications">
            Sort by
            <div className="seg">
              <button type="button" aria-pressed={mode === "relevance"} onClick={() => sortBy("relevance")}>Relevance</button>
              <button type="button" aria-pressed={mode === "date"} onClick={() => sortBy("date")}>Date</button>
            </div>
          </div>
        </div>
        <ul className="certs" ref={list}>
          {sorted.map((c) => {
            const inner = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element -- 26px logos, next/image adds nothing here */}
                <span className="logo">{c.logo && <img src={c.logo} alt={`${c.issuer} logo`} width={26} height={26} loading="lazy" />}</span>
                <span className="ct"><b>{c.name}</b><span>{c.issuer}</span></span>
                <span className="dt">{fmt.format(c.date)}</span>
              </>
            );
            const ext = c.link?.startsWith("http");
            return (
              <li key={c.id} data-k={c.id} data-reveal>
                {c.link
                  ? <a href={c.link} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>{inner}</a>
                  : <span className="nolink">{inner}</span>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
