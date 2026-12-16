"use client";

import { useEffect, useState } from "react";
import type { DocHeading } from "@/content/docs";

export function DocsToc({ headings, korean }: { headings: DocHeading[]; korean: boolean }) {
  const visible = headings.filter(heading => heading.level === 2 || heading.level === 3);
  const [active, setActive] = useState("");
  useEffect(() => {
    const nodes = headings.filter(h => h.level === 2 || h.level === 3)
      .map(h => document.getElementById(h.id)).filter(n => n !== null);
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const current = nodes.filter(node => node.getBoundingClientRect().top < 146).pop();
        setActive(current?.id ?? "");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); };
  }, [headings]);
  if (!visible.length) return null;
  const label = korean ? "이 페이지에서" : "On this page";
  return (
    <aside className="docs-toc" aria-label={label}>
      <h2>{label}</h2>
      <ol>
        {visible.map(heading => (
          <li key={heading.id} data-level={heading.level}>
            <a href={`#${heading.id}`} aria-current={heading.id === active ? "location" : undefined}>{heading.title}</a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
