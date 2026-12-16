"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCategoryGroups, getDoc, getDocHref, type DocLanguage } from "@/content/docs";

type Menu = "guides" | "headings";

export function DocsSidebar({ lang, activeSlug }: { lang: DocLanguage; activeSlug: string }) {
  const [open, setOpen] = useState<Menu | null>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const activeLinkRef = useRef<HTMLAnchorElement>(null);
  const labels = lang === "ko"
    ? { home: "문서 홈", pending: "번역 대기", guides: "전체 문서", headings: "이 페이지에서" }
    : { home: "Documentation home", pending: "Translation pending", guides: "All guides", headings: "On this page" };
  const headings = getDoc(lang, activeSlug)?.headings.filter(h => h.level === 2 || h.level === 3) ?? [];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const sidebar = sidebarRef.current;
      const activeLink = activeLinkRef.current;
      if (!sidebar || !activeLink || window.matchMedia("(max-width: 960px)").matches) return;
      const sidebarRect = sidebar.getBoundingClientRect();
      const activeRect = activeLink.getBoundingClientRect();
      if (activeRect.top >= sidebarRect.top && activeRect.bottom <= sidebarRect.bottom) return;
      const centeredTop = sidebar.scrollTop + activeRect.top - sidebarRect.top - (sidebar.clientHeight - activeRect.height) / 2;
      sidebar.scrollTo({ top: Math.max(0, centeredTop), behavior: "auto" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeSlug]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !sidebarRef.current?.contains(event.target)) setOpen(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      sidebarRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const toggle = (menu: Menu, id: string) => (
    <button type="button" className={`sidebar-toggle sidebar-toggle--${menu}`} aria-expanded={open === menu}
      aria-controls={id} onClick={() => setOpen(open === menu ? null : menu)}>
      {labels[menu]} <span aria-hidden="true">{open === menu ? "−" : "+"}</span>
    </button>
  );

  return (
    <aside ref={sidebarRef} className="docs-sidebar" aria-label={labels.guides}>
      <div className="sidebar-controls">
        {toggle("guides", "docs-navigation")}
        {headings.length > 0 && toggle("headings", "docs-headings")}
      </div>
      {headings.length > 0 && (
        <div id="docs-headings" className={open === "headings" ? "expanded" : ""}>
          <ul>
            {headings.map(h => (
              <li key={h.id} data-level={h.level}><a href={`#${h.id}`} onClick={() => setOpen(null)}>{h.title}</a></li>
            ))}
          </ul>
        </div>
      )}
      <div className={open === "guides" ? "expanded" : ""} id="docs-navigation">
        <Link href="/docs#main-content" className="docs-sidebar__home" onClick={() => setOpen(null)}>{labels.home}</Link>
        {getCategoryGroups(lang).map(([category, categoryDocs]) => (
          <details key={category} open={categoryDocs.some(item => item.slug === activeSlug)}>
            <summary>{categoryDocs[0]?.categoryTitle ?? category}</summary>
            <ul>
              {categoryDocs.map((doc) => (
                <li key={doc.id}>
                  <Link
                    onClick={() => setOpen(null)}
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
          </details>
        ))}
      </div>
    </aside>
  );
}
