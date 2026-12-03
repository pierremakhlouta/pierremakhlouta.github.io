"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// The scrollable frame around a diagram. The "Scroll sideways" hint shows
// whenever the frame actually overflows, at any width. Before JavaScript runs
// (and without it) the hint falls back to showing on narrow screens only.
export default function DiagramFrame({ label, children }: { label: string; children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState<boolean | null>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => setOverflows(el.scrollWidth > el.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hint = overflows === null ? "md:hidden" : overflows ? "" : "hidden";

  return (
    <>
      <p className={`mb-2 text-sm text-muted ${hint}`}>Scroll sideways to see the whole diagram.</p>
      <div
        ref={frame}
        className="dot-grid overflow-x-auto rounded-lg border border-rule bg-paper p-4 md:p-8 lg:p-10"
        tabIndex={0}
        role="group"
        aria-label={`${label}, scrollable`}
      >
        {children}
      </div>
    </>
  );
}
