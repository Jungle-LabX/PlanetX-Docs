"use client";

import { useEffect, useState } from "react";
import type { DocLanguage, DocRecord } from "@/content/docs";
import { getCanonicalDocDescription, getCanonicalDocTitle } from "@/content/navigation";
import { releaseTitle } from "@/content/release";
import { MarkdownContent } from "./MarkdownContent";
import { ReleaseReader } from "./ReleaseReader";
import { SiteHeader } from "./SiteHeader";

type StandaloneKind = "known-issues" | "faq" | "release-notes" | "about";

type StandalonePageProps = {
  kind: StandaloneKind;
  documents?: Partial<Record<DocLanguage, DocRecord>>;
  initialLanguage?: DocLanguage;
};

const pageCopy = {
  en: {
    "known-issues": { eyebrow: "Support", title: "Known Issues", intro: "Find your symptom and what to try next." },
    faq: { eyebrow: "Product guidance", title: "Frequently Asked Questions", intro: "Direct answers about PlanetX scope, runtime ownership, Bake, and integration." },
    "release-notes": { eyebrow: "PlanetX updates", title: "Release Notes", intro: "PlanetX updates and previous releases." },
    about: { eyebrow: "Independent product team", title: "About LabX", intro: "We’re the team behind PlanetX, a plugin for building planets from Unreal Engine levels." },
  },
  ko: {
    "known-issues": { eyebrow: "지원", title: "알려진 문제", intro: "발생한 증상에 따라 해결 방법을 확인하세요." },
    faq: { eyebrow: "제품 안내", title: "자주 묻는 질문", intro: "PlanetX의 범위, Runtime 책임, Bake, 통합 과정에 관한 핵심 답변을 확인하세요." },
    "release-notes": { eyebrow: "PlanetX 업데이트", title: "릴리스 노트", intro: "PlanetX 업데이트와 이전 버전 안내입니다." },
    about: { eyebrow: "독립 개발 팀", title: "LabX 소개", intro: "LabX는 언리얼 엔진에서 만든 레벨을 행성으로 연결하는 플러그인 PlanetX를 개발합니다." },
  },
} as const;

const team = [
  { name: "Hojun Kim" },
  { name: "HyunSeok Yang" },
  { name: "KiHoon Kim", role: "Project Manager" },
  { name: "MinJun Jang" },
];

const aboutCopy = {
  en: {
    productTitle: "What we are building",
    productBody: "Build a landscape in a flat level, then see it curve away beneath you as you climb into orbit. PlanetX uses a baked version of the level at a distance and keeps the original detail on the ground.",
    approachTitle: "How we work",
    approachBody: "Artists work in Unreal Editor and check each bake before integrating it. Game teams keep control of their level loading, player movement and network logic.",
    independentTitle: "Independent development",
    independentBody: "PlanetX was independently developed by LabX while participating in the Epic Project, a developer-support program of the KRAFTON JUNGLE GameTech Lab. All rights, title, and interest in the product are exclusively vested in LabX. KRAFTON was not involved in its development or distribution and assumes no responsibility or liability for consequences arising from its use.",
  },
  ko: {
    productTitle: "PlanetX가 하는 일",
    productBody: "평면 레벨로 만든 지형도 궤도에서 보면 행성의 곡면을 따라 이어집니다. 멀리서는 베이크한 지형을 보여 주고, 지표에 착륙하면 원본 레벨의 디테일을 그대로 살립니다.",
    approachTitle: "개발 원칙",
    approachBody: "아티스트는 언리얼 에디터에서 베이크 결과를 확인할 수 있습니다. 레벨 로딩, 플레이어 이동과 네트워크 구성은 프로젝트 팀이 직접 관리합니다.",
    independentTitle: "독립 개발 안내",
    independentBody: "PlanetX는 KRAFTON JUNGLE GameTech Lab의 개발자 지원 프로그램인 Epic Project 참여 기간에 LabX가 독립적으로 개발한 제품입니다. 제품에 관한 모든 권리와 소유권은 LabX에 있으며, KRAFTON은 개발 및 유통에 관여하지 않았고 제품 사용으로 발생하는 결과에 책임을 지지 않습니다.",
  },
} as const;

function standaloneBody(content: string) {
  const firstSection = content.indexOf("## ");
  return firstSection >= 0 ? content.slice(firstSection) : content;
}

export function StandalonePage({ kind, documents, initialLanguage = "en" }: StandalonePageProps) {
  const [language, setLanguage] = useState<DocLanguage>(initialLanguage);

  useEffect(() => {
    const stored = window.sessionStorage.getItem("planetx-language");
    if (stored !== "en" && stored !== "ko") return;
    const frame = window.requestAnimationFrame(() => setLanguage(stored));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const changeLanguage = (nextLanguage: DocLanguage) => {
    window.sessionStorage.setItem("planetx-language", nextLanguage);
    setLanguage(nextLanguage);
  };

  const copy = pageCopy[language][kind];
  const document = documents?.[language] ?? documents?.en ?? documents?.ko;
  const about = aboutCopy[language];
  // Release notes must expose their document title and status in the hero.
  // A static "PlanetX 1.0" hero made a pending update look already shipped.
  const title = document
    ? (kind === "release-notes"
      ? document.title
      : getCanonicalDocTitle(document.slug, language, copy.title))
    : copy.title;
  const intro = document
    ? getCanonicalDocDescription(document.slug, language, copy.intro)
    : copy.intro;

  return (
    <div className={`standalone-page standalone-page--${kind}`}>
      <SiteHeader language={language} onLanguageChange={changeLanguage} />
      <main id="main-content" tabIndex={-1}>
        <header className="standalone-hero">
          <span className="kicker">{kind === "known-issues" ? releaseTitle(language) : kind === "release-notes" ? copy.title : copy.eyebrow}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>

        {kind === "about" ? (
          <div className="about-sections">
            <article className="about-team">
              <h2>{language === "ko" ? "팀원" : "The team"}</h2>
              <ul lang="en">
                {team.map(member => (
                  <li key={member.name}>
                    <span>{member.name}</span>
                    {member.role && <span className="team-role">{member.role}</span>}
                  </li>
                ))}
              </ul>
            </article>
            <article><h2>{about.productTitle}</h2><p>{about.productBody}</p></article>
            <article><h2>{about.approachTitle}</h2><p>{about.approachBody}</p></article>
            <article className="about-sections__legal"><h2>{about.independentTitle}</h2><p>{about.independentBody}</p></article>
          </div>
        ) : kind === "release-notes" && document ? (
          <ReleaseReader doc={document} standalone />
        ) : document ? (
          <section className="standalone-content" aria-label={title}>
            <MarkdownContent content={standaloneBody(document.content)} />
          </section>
        ) : null}
      </main>
    </div>
  );
}
