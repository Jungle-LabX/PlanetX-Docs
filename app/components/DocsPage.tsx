import Link from "next/link";
import type { DocRecord } from "@/content/docs";
import { defaultDocSlug, getAdjacentDocs, getAlternateDoc, getDocHref } from "@/content/docs";
import { DocsSidebar } from "./DocsSidebar";
import { ReleaseAnchors, ReleaseReader } from "./ReleaseReader";
import { DocsToc } from "./DocsToc";
import { MarkdownContent } from "./MarkdownContent";
import { SiteHeader } from "./SiteHeader";
import { DocumentationDownloads } from "./DocumentationDownloads";
import { release, releaseTitle } from "@/content/release";

export function DocsPage({ doc }: { doc: DocRecord }) {
  const alternate = getAlternateDoc(doc);
  const adjacent = getAdjacentDocs(doc);
  const isKorean = doc.lang === "ko";
  const title = doc.title;
  const category = doc.categoryTitle;
  const inRelease = doc.slug === "version-1-1";
  const returnSection = {
    "benchmarks-1-1": "performance",
    "upgrade-1-1": "upgrade",
    "version-1-0": "history",
  }[doc.slug];

  return (
    <div className="docs-site">
      <SiteHeader
        language={doc.lang}
        persistLanguage
        alternateHref={alternate
          ? `${getDocHref(alternate.lang, alternate.slug)}#main-content`
          : `/docs/${doc.lang === "en" ? "ko" : "en"}/${defaultDocSlug}#main-content`}
      />

      <div className="docs-layout">
        <DocsSidebar lang={doc.lang} activeSlug={doc.slug} />

        <main className="docs-main" data-doc={doc.slug} id="main-content" tabIndex={-1}>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">PlanetX</Link><span>/</span>
            <Link href="/docs#main-content">{isKorean ? "문서" : "Docs"}</Link><span>/</span>
            <span aria-current="page">{category}</span>
          </nav>

          <header className="doc-header">
            <div className="doc-header__eyebrow">
              {returnSection ? (
                <Link href={`/release-notes#${returnSection}`}>
                  ← {isKorean ? "릴리스 노트" : "Release notes"} · {releaseTitle(doc.lang)}
                </Link>
              ) : (
                <Link href={release.href}>{inRelease ? doc.description : releaseTitle(doc.lang)}</Link>
              )}
              {doc.verificationStatus !== "verified" && <span>{isKorean ? "제품 검토 필요" : "Product review required"}</span>}
            </div>
            <h1>{title.split(/(Same World|Level Handoff|Proxy Bake|World Partition)/g).map((part,i) =>
              i % 2 ? <span key={i} className="term">{part}</span> : part)}</h1>
            <DocumentationDownloads language={doc.lang} slug={doc.slug} scope="page" />
            {doc.translation.status === "language-only" ? (
              <aside className="translation-note">
                <strong>{isKorean ? "영문 번역 대기 중" : "Translation pending"}</strong>
                <span>{isKorean ? "이 심화 문서는 현재 한국어 원문만 제공됩니다." : "This deep guide is currently available only in its source language."}</span>
              </aside>
            ) : null}
          </header>

          {doc.slug === "upgrade-1-1" && <ReleaseAnchors doc={doc} />}
          {inRelease ? <ReleaseReader doc={doc} /> : <MarkdownContent content={doc.content} />}

          <footer className="doc-footer">
            {!inRelease && <div className="doc-provenance">
              <span>{isKorean ? "원본" : "Source"} <code>{doc.sourceFile}</code></span>
              <span>{isKorean ? "원문 검토일" : "Source reviewed"} {doc.lastReviewed}</span>
            </div>}
            <nav className="doc-pagination" aria-label="Document pagination">
              {adjacent.previous ? (
                <Link href={`${getDocHref(adjacent.previous.lang, adjacent.previous.slug)}#main-content`}>
                  <small>← {isKorean ? "이전" : "Previous"}</small>
                  <strong>{adjacent.previous.navigationTitle}</strong>
                </Link>
              ) : <span />}
              {adjacent.next ? (
                <Link href={`${getDocHref(adjacent.next.lang, adjacent.next.slug)}#main-content`}>
                  <small>{isKorean ? "다음" : "Next"} →</small>
                  <strong>{adjacent.next.navigationTitle}</strong>
                </Link>
              ) : null}
            </nav>
          </footer>
        </main>

        <DocsToc headings={doc.headings} korean={isKorean} />
      </div>
    </div>
  );
}
