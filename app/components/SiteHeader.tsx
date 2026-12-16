"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";
import { primaryNavigation } from "@/content/navigation";
import type { DocLanguage } from "@/content/docs";

type SiteHeaderProps = {
  language: DocLanguage;
  alternateHref?: string;
  onLanguageChange?: (language: DocLanguage) => void;
  persistLanguage?: boolean;
};

export function SiteHeader({ language, alternateHref, onLanguageChange, persistLanguage }: SiteHeaderProps) {
  const [expanded, setExpanded] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const ko = language === "ko";
  const next = ko ? "en" : "ko";
  const languageLabel = ko ? "Switch to English" : "한국어로 전환";

  useEffect(() => {
    document.documentElement.lang = language;
    if (persistLanguage) window.sessionStorage.setItem("planetx-language", language);
  }, [language, persistLanguage]);

  useEffect(() => {
    if (!expanded) return;
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        menu.current?.focus();
      }
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [expanded]);

  function changeLanguage() {
    window.sessionStorage.setItem("planetx-language", next);
    onLanguageChange?.(next);
  }

  const navigation = primaryNavigation.map((item) => (
    <Link key={item.id} href={item.href(language)} onClick={() => setExpanded(false)}>{item.label[language]}</Link>
  ));

  return (
    <header className="site-header" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
    }}>
      <div className="site-header__inner">
        <Link className="brand" href="/#site-top" onClick={() => setExpanded(false)} aria-label="PlanetX by LabX">
          <BrandMark /><span>PlanetX</span><small>LabX</small>
        </Link>
        <nav className="desktop-nav" aria-label={ko ? "주 메뉴" : "Main navigation"}>{navigation}</nav>
        <div className="site-header__actions">
          <button type="button" className="search-trigger" aria-label={ko ? "문서 검색" : "Search documentation"}
            aria-keyshortcuts="Control+k Meta+k" onClick={() => {
              setExpanded(false);
              window.dispatchEvent(new CustomEvent("planetx:open-search"));
            }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>
            </svg>
          </button>
          {onLanguageChange ? (
            <button type="button" className="language-link" onClick={changeLanguage} aria-label={languageLabel}>{language.toUpperCase()}</button>
          ) : (
            <Link href={alternateHref ?? "/docs"} className="language-link" hrefLang={next} onClick={changeLanguage}
              aria-label={languageLabel}>{language.toUpperCase()}</Link>
          )}
          <ThemeToggle korean={ko} />
          <button ref={menu} className="menu-trigger" type="button" aria-expanded={expanded}
            aria-label={ko ? "메뉴 열기 또는 닫기" : "Toggle navigation"} aria-controls="mobile-navigation"
            onClick={() => setExpanded(!expanded)}>
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d={expanded ? "M4 4 20 20M20 4 4 20" : "M2 8h20M2 16h20"} />
            </svg>
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label={ko ? "모바일 메뉴" : "Mobile navigation"} hidden={!expanded}>{navigation}</nav>
    </header>
  );
}
