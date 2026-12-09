"use client";

import { useRef, type ReactNode } from "react";

// Native <dialog>: focus trap, Esc and backdrop come from the browser. The content is server-rendered (in the HTML for crawlers).
export default function ProjectDialog({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="btn" onClick={() => ref.current?.showModal()}>Details</button>
      <dialog
        ref={ref}
        className="pd"
        data-lenis-prevent
        aria-label={`${title} details`}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        <div className="pd-in">
          <div className="pd-top">
            <h3 className="disp">{title}</h3>
            <button type="button" className="pd-x" aria-label="Close" onClick={() => ref.current?.close()}>✕</button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
