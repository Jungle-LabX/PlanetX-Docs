import type { Metadata } from "next";
import { releaseTitle } from "@/content/release";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/app/components/MarkdownContent";
import { PrintControls } from "@/app/components/PrintControls";
import { SiteHeader } from "@/app/components/SiteHeader";
import { docsLastReviewed, getCategoryGroups, getDocHref, getDocsForLanguage, type DocLanguage } from "@/content/docs";

type PrintPageProps = { params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ko" }];
}

export async function generateMetadata({ params }: PrintPageProps): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "ko" ? "PlanetX 공식 문서" : "PlanetX Official Documentation" };
}

export default async function DocumentationPrintPage({ params }: PrintPageProps) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "ko") notFound();
  const language = lang as DocLanguage;
  const documents = getDocsForLanguage(language);
  const isKorean = language === "ko";
  const localChapters = new Map(documents.map(doc => [getDocHref(language, doc.slug), doc.id]));

  return (
    <div className="docs-print">
      <SiteHeader
        language={language}
        persistLanguage
        alternateHref={`/docs/${language === "ko" ? "en" : "ko"}/print`}
      />
      <PrintControls language={language} />
      <main id="main-content">
        <header className="docs-print__cover">
          <span>PlanetX · LabX</span>
          <h1>{isKorean ? "PlanetX 공식 문서" : "PlanetX Official Documentation"}</h1>
          <p>{isKorean ? "현재 한국어 세션의 전체 공개 문서" : "Complete public documentation for the current English session"}</p>
          <small>{releaseTitle(language)} · {(isKorean ? "원문 검토일 " : "Last reviewed ") + docsLastReviewed}</small>
        </header>
        <nav id="guide-index" className="guide-directory print-index" aria-label={isKorean ? "전체 문서 목차" : "Guide index"}>
          <h2>{isKorean ? "목차" : "Contents"}</h2>
          {getCategoryGroups(language).map(([category, guides]) => (
            <details key={category}>
              <summary>{guides[0].categoryTitle}</summary>
              <ul>
                {guides.map(guide => <li key={guide.id}><a href={`#${guide.id}`}>{guide.navigationTitle}</a></li>)}
              </ul>
            </details>
          ))}
        </nav>
        {documents.map((doc) => (
          <article className="docs-print__document" id={doc.id} key={doc.id}>
            <header>
              <span>{doc.categoryTitle}</span>
              <h1>{doc.title}</h1>
            </header>
            <MarkdownContent content={doc.content} idPrefix={doc.id + "--"} localChapters={localChapters} />
            <a className="print-index-return" href="#guide-index">↑ {isKorean ? "목차로 돌아가기" : "Back to contents"}</a>
          </article>
        ))}
      </main>
    </div>
  );
}
