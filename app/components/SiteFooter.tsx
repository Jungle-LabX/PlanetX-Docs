"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { DocLanguage } from "@/content/docs";
import { BrandMark } from "./BrandMark";
import { currentRelease, links } from "@/content/release";

const disclaimer = {
  en: "PlanetX was independently developed by LabX while participating in the Epic Project, a developer-support program of the KRAFTON JUNGLE GameTech Lab. All rights, title, and interest in the product are exclusively vested in LabX. KRAFTON was not involved in its development or distribution and assumes no responsibility or liability for consequences arising from its use.",
  ko: "PlanetX는 KRAFTON JUNGLE GameTech Lab의 개발자 지원 프로그램인 Epic Project 참여 과정에서 LabX가 독립적으로 개발한 제품입니다. 제품에 관한 모든 권리와 소유권은 LabX에 있으며, KRAFTON은 개발 및 유통에 관여하지 않았고 제품 사용으로 발생하는 결과에 대해 책임을 부담하지 않습니다.",
};

export function SiteFooter() {
  const [language, setLanguage] = useState<DocLanguage>("en");
  useEffect(() => {
    const update = () => setLanguage(document.documentElement.lang === "ko" ? "ko" : "en");
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    const frame = requestAnimationFrame(update);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  const ko = language === "ko";

  return (
    <footer className="site-footer">
      <div>
        <div className="footer-top">
          <div>
            <Link className="brand" href="/#site-top"><BrandMark /><span>PlanetX</span><small>by LabX</small></Link>
            <p>{ko ? "Unreal Engine용 행성 제작 플러그인" : "Planet authoring for Unreal Engine"}</p>
            <a href={`mailto:${links.support}`}>{links.support}</a>
          </div>
          <nav aria-label="PlanetX">
            <strong>{ko ? "제품" : "Product"}</strong>
            <a className="outbound" href={links.fab} target="_blank" rel="noreferrer">Fab</a>
            <a className="outbound" href={links.video} target="_blank" rel="noreferrer">YouTube</a>
            <Link href={currentRelease.href}>{ko ? "릴리스 노트" : "Release notes"}</Link>
          </nav>
          <nav aria-label={ko ? "지원" : "Support"}>
            <strong>{ko ? "지원" : "Support"}</strong>
            <Link href="/docs#main-content">{ko ? "문서" : "Documentation"}</Link>
            <Link href="/faq#main-content">FAQ</Link>
            <Link href="/known-issues#main-content">{ko ? "알려진 문제" : "Known issues"}</Link>
          </nav>
          <nav aria-label="LabX">
            <strong>LabX</strong>
            <Link href="/about#main-content">{ko ? "LabX 소개" : "About LabX"}</Link>
            <a className="outbound" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <Link href={`/docs/${language}/third-party-notices#main-content`}>{ko ? "저작권 고지" : "Third-party notices"}</Link>
          </nav>
        </div>
        <p className="legal">{disclaimer[language]}</p>
        <small>© 2026 LabX · PlanetX {currentRelease.version}</small>
      </div>
    </footer>
  );
}
