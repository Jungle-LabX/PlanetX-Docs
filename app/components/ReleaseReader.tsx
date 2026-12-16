"use client";

import { useEffect } from "react";
import { getDoc, type DocLanguage, type DocRecord } from "@/content/docs";
import { MarkdownContent } from "./MarkdownContent";
import { ReleaseBenchmark } from "./ReleaseBenchmark";

const chapters = [
  { id: "upgrade", en: "Update", ko: "업데이트" },
  { id: "bake", en: "Bake", ko: "베이크" },
  { id: "terrain", en: "Terrain", ko: "지형" },
  { id: "editor", en: "Editor", ko: "편집" },
  { id: "flight", en: "Flight", ko: "착륙" },
  { id: "performance", en: "Stats", ko: "성능" },
] as const;

// Shared links to the first edition used translated heading text as fragments.
const previousAnchors = new Map([
  ["should-i-bake-again", "upgrade"], ["다시-베이크해야-하나요", "upgrade"],
  ["first-bake-of-an-external-level", "bake"], ["external-level의-첫-베이크", "bake"],
  ["source-selection-geometry-and-storage", "terrain"], ["소스-선택과-형상-저장-공간", "terrain"],
  ["planet-asset-editor-and-planetx-mode", "editor"], ["planet-asset-에디터와-planetx-mode", "editor"],
  ["orbit-transition-and-ground", "flight"], ["궤도에서-지표까지-왕복", "flight"],
  ["engine-versions-and-packaging", "support"], ["엔진-버전과-패키징", "support"],
]);

const previousUpgradeHeadings = new Map([
  ["keep-a-working-copy", 0], ["정상-작동하는-사본-보관", 0],
  ["which-action-fits-the-symptom", 1], ["증상에-맞는-작업-선택", 1],
  ["validate-before-replacing-the-original", 3], ["원본-교체-전-확인", 3],
]);

export function ReleaseAnchors({ doc }: { doc: DocRecord }) {
  useEffect(() => {
    const reveal = () => {
      let fragment: string;
      try {
        fragment = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      if (!fragment || fragment === "main-content") return;
      let id = fragment;
      if (doc.slug === "upgrade-1-1") {
        const index = previousUpgradeHeadings.get(fragment);
        if (index === undefined) return;
        id = doc.headings.filter(h => h.level === 2)[index]?.id;
      } else {
        const alternate = getDoc(doc.lang === "ko" ? "en" : "ko", doc.slug);
        const index = alternate?.headings.filter(h => h.level === 2).findIndex(h => h.id === fragment);
        id = previousAnchors.get(fragment) ?? chapters[index ?? -1]?.id ?? fragment;
      }
      const target = document.getElementById(id);
      if (!target?.closest(".release-reader, .docs-main")) return;
      const details = target.closest("details");
      if (details) details.open = true;
      target.scrollIntoView({ block: "start" });
    };
    // Wait until any stored language preference has replaced the static English page.
    const frame = window.requestAnimationFrame(reveal);
    window.addEventListener("hashchange", reveal);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", reveal);
    };
  }, [doc]);

  return null;
}

// Both translations use the same chapter order. Preserve the original Markdown
// headings for the guide's table of contents and use stable URLs across languages.
function sections(content: string) {
  return content.split(/(?=^## )/m).filter(part => part.startsWith("## "));
}

function InlineGuide({ slug, title, content, id }: { slug: string; title: string; content: string; id?: string }) {
  if (!content?.trim()) return null;
  return (
    <details className="release-extra" data-doc={slug} id={id}>
      <summary>{title}</summary>
      <MarkdownContent content={content} idPrefix={slug + "-"} />
    </details>
  );
}

function guideParts(language: DocLanguage, slug: string) {
  // The final row of related links belongs to the standalone guide.
  const content = getDoc(language, slug)?.content ?? "";
  return sections(content.replace(/\n\n\[[^\n]+\]\([^\n]+\)\s*$/, ""));
}

export function ReleaseReader({ doc, standalone = false }: { doc: DocRecord; standalone?: boolean }) {
  const lang = doc.lang;
  const ko = lang === "ko";
  const body = sections(doc.content);
  const upgrade = guideParts(lang, "upgrade-1-1");
  const errors = guideParts(lang, "proxy-bake-troubleshooting").slice(0, 4);
  const support = guideParts(lang, "compatibility-limitations")[0];
  // The interactive comparison already contains the Forest photo and credit.
  const results = guideParts(lang, "benchmarks-1-1").join("")
    .replace(/^!\[.*?\]\(.*?ed-forest\.png\)\n\n[^\n]+\n\n/m, "");
  const history = getDoc(lang, "version-1-0");

  return (
    <div className="release-reader" lang={lang}>
      <ReleaseAnchors doc={doc} />
      {standalone && (
        <nav className="release-index" aria-label={ko ? "이번 버전에서" : "In this release"}>
          {chapters.map(chapter => <a key={chapter.id} href={`#${chapter.id}`}>{chapter[lang]}</a>)}
        </nav>
      )}
      {body.map((content, index) => {
        const id = chapters[index]?.id;
        return (
          <section key={id ?? index} className="release-chapter" id={id}>
            <MarkdownContent content={content} />
            {id === "upgrade" && (
              <InlineGuide slug="upgrade-1-1" title={ko ? "1.0.1에서 업데이트하는 세 단계" : "Three steps to update from 1.0.1"}
                content={[upgrade[0], upgrade[3]].join("\n\n")} />
            )}
            {id === "bake" && (
              <InlineGuide slug="proxy-bake-troubleshooting" title={ko ? "오류별 대처법과 테스트 결과" : "Error messages, fixes and test results"}
                content={errors.join("")} />
            )}
            {id === "terrain" && (
              <InlineGuide slug="upgrade-1-1" title={ko ? "재질 경계가 어긋나거나 파일이 없을 때" : "Fix a seam or recover a missing file"}
                content={upgrade[1]} />
            )}
            {id === "editor" && (
              <InlineGuide slug="upgrade-1-1" title={ko ? "경계 블렌딩, 프리뷰와 첫 프레임 설정" : "Tips for edge blending, previews and the first frame"}
                content={upgrade[2]} />
            )}
            {id === "flight" && (
              <InlineGuide slug="compatibility-limitations" id="support" title={ko ? "지원 엔진과 패키징 테스트" : "Engine support and packaging checks"}
                content={support} />
            )}
            {id === "performance" && (
              <>
                <ReleaseBenchmark language={lang} />
                <InlineGuide slug="benchmarks-1-1" title={ko ? "테스트 PC와 첫 하강을 포함한 전체 측정값" : "Test PC, measurements and first descent"}
                  content={results} />
              </>
            )}
          </section>
        );
      })}
      {history && (
        <div className="release-history">
          <InlineGuide id="history" slug={history.slug} title={ko ? "이전 버전 · PlanetX 1.0.1" : "Previous release · PlanetX 1.0.1"}
            content={history.content.replace(/^\[.*\]\(.*\).*$/m, "")} />
        </div>
      )}
    </div>
  );
}
