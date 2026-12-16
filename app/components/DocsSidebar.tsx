"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCategoryGroups, getDocHref, type DocLanguage } from "@/content/docs";

export function DocsSidebar({ lang, activeSlug }: { lang: DocLanguage; activeSlug: string }) {
  const [open, setOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const activeLinkRef = useRef<HTMLAnchorElement>(null);
  const labels = lang === "ko"
    ? { home: "문서 홈", pending: "번역 대기" }
    : { home: "Documentation home", pending: "Translation pending" };

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const sidebar = sidebarRef.current;
      const activeLink = activeLinkRef.current;
      if (!sidebar || !activeLink || window.matchMedia("(max-width: 960px)").matches) return;
      const sidebarRect = sidebar.getBoundingClientRect();
      const activeRect = activeLink.getBoundingClientRect();
      const centeredTop = sidebar.scrollTop + activeRect.top - sidebarRect.top - (sidebar.clientHeight - activeRect.height) / 2;
      sidebar.scrollTo({ top: Math.max(0, centeredTop), behavior: "auto" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeSlug]);

  return (
    <aside ref={sidebarRef} className="docs-sidebar" aria-label="Documentation navigation">
      <button type="button" className="sidebar-toggle" aria-expanded={open} aria-controls="docs-navigation" onClick={() => setOpen(!open)}>
        {lang === "ko" ? "전체 목차" : "All guides"} <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div className={open ? "expanded" : ""} id="docs-navigation" onKeyDown={event => {
        if (event.key === "Escape") {
          setOpen(false);
          sidebarRef.current?.querySelector("button")?.focus();
        }
      }}>
        <Link href="/docs#main-content" className="docs-sidebar__home">{labels.home}</Link>
        {getCategoryGroups(lang).map(([category, categoryDocs]) => (
          <section key={category}>
            <h2>{categoryDocs[0]?.categoryTitle ?? category}</h2>
            <ul>
              {categoryDocs.map((doc) => (
                <li key={doc.id}>
                  <Link
                    onClick={() => setOpen(false)}
                    ref={doc.slug === activeSlug ? activeLinkRef : undefined}
                    href={`${getDocHref(doc.lang, doc.slug)}#main-content`}
                    aria-current={doc.slug === activeSlug ? "page" : undefined}
                  >
                    <span>{doc.navigationTitle}</span>
                    {doc.translation.status === "language-only" ? <small>{labels.pending}</small> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </aside>
  );
}
