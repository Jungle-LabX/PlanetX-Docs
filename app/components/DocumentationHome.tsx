"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { DocLanguage } from "@/content/docs";
import manifest from "@/source-docs/docs-manifest.json";
import { releaseTitle, assetRoot } from "@/content/release";
import { DocumentationDownloads } from "./DocumentationDownloads";
import { SiteHeader } from "./SiteHeader";

const guides = {
  en: [
    ["First bake", "Connect a level, bake a proxy and test your first landing in one world.", "quick-start-same-world"],
    ["Two separate levels", "Carry the player’s position and motion from orbit into a different level.", "quick-start-level-handoff"],
    ["Runtime integration", "Connect planet actors, coordinates, movement and travel.", "runtime-integration"],
    ["Troubleshooting", "Find the first failed step and check its inputs before trying again.", "proxy-bake-troubleshooting"],
  ],
  ko: [
    ["첫 베이크", "한 월드에서 레벨을 연결하고 프록시를 베이크한 뒤 착륙을 테스트합니다.", "quick-start-same-world"],
    ["분리된 레벨 연결", "궤도와 지표가 서로 다른 레벨일 때 위치와 이동 정보를 전달합니다.", "quick-start-level-handoff"],
    ["런타임 통합", "행성 액터와 좌표, 이동, 레벨 전환 기능을 연결합니다.", "runtime-integration"],
    ["베이크 문제 해결", "처음 실패한 단계를 찾고 입력 상태를 확인한 뒤 다시 시도합니다.", "proxy-bake-troubleshooting"],
  ],
};
const count = manifest.categories.reduce((sum, section) => sum + section.documents.length, 0);

export function DocumentationHome() {
  const [language, setLanguage] = useState<DocLanguage>("en");
  useEffect(() => {
    const stored = window.sessionStorage.getItem("planetx-language");
    if (stored !== "en" && stored !== "ko") return;
    const frame = requestAnimationFrame(() => setLanguage(stored));
    return () => cancelAnimationFrame(frame);
  }, []);
  const ko = language === "ko";

  return (
    <div className="docs-home">
      <SiteHeader language={language} onLanguageChange={setLanguage} />
      <main id="main-content" tabIndex={-1}>
        <header className="docs-cover" style={{ backgroundImage: `url("${assetRoot}/images/docs/overview-introduction-0.png")` }}>
          <div>
            <p className="kicker">{releaseTitle(language)}</p>
            <h1>{ko ? "기술 문서" : "Documentation"}</h1>
            <p>{ko ? `설치부터 첫 착륙까지, ${count}개 가이드를 한국어와 영어로 제공합니다.` : `${count} documentation guides in English and Korean, from installation to your first landing.`}</p>
            <button type="button" className="docs-search" onClick={() => window.dispatchEvent(new CustomEvent("planetx:open-search"))}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
              {ko ? "문서와 용어 검색" : "Search guides and terms"}
            </button>
          </div>
        </header>
        <div className="editorial">
          <nav className="release-links" aria-label={ko ? "1.1.0 업데이트" : "1.1.0 update"}>
            <Link className="arrow" href={`/docs/${language}/version-1-1#main-content`}>{ko ? "1.1.0 변경 사항" : "What’s new in 1.1.0"}</Link>
            <Link className="arrow" href={`/docs/${language}/benchmarks-1-1#main-content`}>{ko ? "Electric Dreams 성능 측정" : "Electric Dreams benchmarks"}</Link>
            <Link className="arrow" href={`/docs/${language}/upgrade-1-1#main-content`}>{ko ? "업그레이드 가이드" : "Upgrade guide"}</Link>
          </nav>
          <section className="section-grid docs-start">
            <div>
              <h2>{ko ? "어디서 시작할까요?" : "Where to start"}</h2>
              <div className="row-links">{(["en","ko"] as const).map(lang => (
                <Link className="arrow" key={lang} lang={lang} href={`/docs/${lang}/${manifest.defaultSlug}#main-content`}>
                  {lang === "ko" ? "한국어 문서" : "English guides"}
                </Link>
              ))}</div>
              <DocumentationDownloads language={language} scope="collection" />
            </div>
            <nav className="guide-links" aria-label={ko ? "추천 가이드" : "Suggested guides"}>
              {guides[language].map(([title, body, slug]) =>
                <Link key={slug} className="arrow" href={`/docs/${language}/${slug}#main-content`}>
                  <span><strong>{title}</strong><small>{body}</small></span>
                </Link>)}
            </nav>
          </section>
          <section className="guide-directory">
            <h2>{ko ? "문서 찾아보기" : "Browse all guides"}</h2>
            {manifest.categories.map(category =>
              <details key={category.id}>
                <summary>{category.titles[language]}</summary>
                <ul>{category.documents.map(doc =>
                  <li key={doc.slug}><Link href={`/docs/${language}/${doc.slug}#main-content`}>{doc.titles[language]}</Link></li>)}</ul>
              </details>)}
          </section>
        </div>
      </main>
    </div>
  );
}
