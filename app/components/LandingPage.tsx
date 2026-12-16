"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { DocLanguage } from "@/content/docs";
import { assetRoot, inReview, links, release, releaseTitle } from "@/content/release";
import { SiteHeader } from "./SiteHeader";
import { ReleaseAnnouncement } from "./ReleaseAnnouncement";
import { FlightMesh } from "./FlightMesh";
import { ImageLightbox } from "./ImageLightbox";

const intro = {
  ko: {
    eyebrow: "Unreal Engine용 PlanetX",
    title: ["하나의 레벨로", "궤도에서 지표까지"],
    body: ["기존 레벨을 베이크해 우주에서 보이는 행성을 만드세요.", "착륙하면 원래 레벨의 지형과 게임플레이가 이어집니다."],
    start: "첫 베이크 가이드", fab: "Fab에서 보기", watch: "데모 영상",
    views: ["궤도", "접근", "지표"],
    captions: [
      "멀리서는 베이크한 프록시가 행성의 윤곽을 보여 줍니다.",
      "행성에 다가가면 구면 위의 산맥이 착륙할 지형으로 이어집니다.",
      "착륙하면 직접 제작한 레벨에서 플레이합니다.",
    ],
    scenes: ["우주에서 본 푸른 행성의 수평선", "행성의 곡면을 따라 펼쳐진 설산", "지표 높이에서 바라본 산봉우리와 계곡"],
    bakeTitle: "레벨을 행성에 담는 과정",
    bakeLink: "Proxy Bake 가이드",
    steps: [
      ["소스 검토", "Scan Sources로 레벨을 읽고 Source Review에서 수동 검토가 필요한 항목을 확인하세요. Output Plan에서 출력 구역을 검토한 뒤 베이크합니다."],
      ["행성 미리 보기", "Planet Asset의 Preview에서 지표 재질과 프록시의 위치를 확인하세요. Apply & Build로 런타임에 사용할 비주얼을 생성하고 저장합니다."],
      ["왕복 테스트", "에디터에서 플레이를 시작해 행성에 접근하고 지표로 내려가세요. 다시 궤도로 올라갈 때도 같은 구역이 이어지는지 확인합니다."],
    ],
    stepAlt: ["검색한 소스와 수동 검토 결과가 표시된 Proxy Bake 창", "행성 재질을 설정하고 Apply & Build를 실행하는 Preview 탭", "Unreal Editor에서 플레이 중인 행성"],
    docsTitle: "프로젝트에 맞는 시작점",
    docsLinks: ["전체 문서", "English docs", "설치", "런타임 통합", "베이크 문제 해결"],
    paths: [
      ["한 월드 안에서 이동", "궤도와 지표를 하나의 월드에 두고 표현을 전환합니다. 처음 왕복을 만들어 볼 때 권장합니다.", "Same World 시작하기"],
      ["두 레벨을 연결", "궤도와 지표 레벨을 따로 관리할 때 위치와 방향, 이동 정보를 프로젝트의 레벨 로딩 코드로 넘깁니다.", "Level Handoff 시작하기"],
    ],
    current: inReview ? "현재 공개 버전" : "이전 버전", compatibility: "설치 전 확인할 사항",
    requirements: ["대상 환경", "필수 플러그인", "World Partition"],
    partition: "에디터에서 소스를 검색하고 구역을 나눠 베이크할 수 있습니다. 런타임에 World Partition 지표로 진입하는 기능은 지원하지 않습니다.",
    limits: "지원 범위와 제한 사항", notes: "릴리스 노트",
    included: "기본 행성 메시, 재질, 텍스처는 플러그인과 함께 제공됩니다. 데모 영상에 등장하는 추가 환경, 탈것, 캐릭터와 효과는 별도입니다.",
    demo: "Windows 데모 다운로드",
  },
  en: {
    eyebrow: "PlanetX for Unreal Engine",
    title: ["Your level,", "from orbit."],
    body: ["Bake your existing level into a planet you can see from space.", "Land in the world you built, with its terrain and gameplay intact."],
    start: "First bake guide", fab: "View on Fab", watch: "Watch demo",
    views: ["Orbit", "Transition", "Ground"],
    captions: [
      "A baked proxy gives your planet its silhouette from space.",
      "As you approach, the mountain range leads you to the landing site.",
      "On the ground, play in the original level you built.",
    ],
    scenes: ["The blue horizon of a planet seen from space", "Snowy mountains following the curve of the planet", "Mountains and valleys seen near the surface"],
    bakeTitle: "From a level to a planet",
    bakeLink: "Proxy Bake guide",
    steps: [
      ["Review the sources", "Run Scan Sources. Check any items flagged for manual review in Source Review, then inspect the partitions in Output Plan before baking."],
      ["Preview the planet", "Check the surface material and the placement of your proxy in Planet Asset Preview. Run Apply & Build and save the visuals for runtime."],
      ["Fly down and back", "Play in the editor. Approach the planet, land and return to orbit. Check that the same section lines up in both directions."],
    ],
    stepAlt: ["Proxy Bake showing the sources found and manual review results", "Planet Asset Preview with the surface material and Apply & Build", "Playing the completed planet in Unreal Editor"],
    docsTitle: "Choose how your levels connect",
    docsLinks: ["All guides", "한국어 문서", "Installation", "Runtime integration", "Bake troubleshooting"],
    paths: [
      ["Travel within one world", "Keep the planet and ground in one world and switch between representations. Start here for your first round trip.", "Start with Same World"],
      ["Connect two levels", "Keep orbit and ground in separate levels. Pass position, orientation and movement to your project’s level loader.", "Start with Level Handoff"],
    ],
    current: inReview ? "Current release" : "Previous release", compatibility: "Before you install",
    requirements: ["Platform", "Required plugins", "World Partition"],
    partition: "Scan sources and bake partitions in the editor. Runtime entry into a World Partition ground level is not supported.",
    limits: "Compatibility and limitations", notes: "Release notes",
    included: "The plugin includes a planet mesh, materials and textures. Extra environments, vehicles, characters and effects shown in the demo are not included.",
    demo: "Download the Windows demo",
  },
};

const pictures = ["overview-introduction-0", "overview-key-features-0", "overview-key-features-3"];
const editor = ["qs-07-scan-success", "qs-10-preview-settings", "qs-15-pie-result"];
const imagePath = (name: string) => `${assetRoot}/images/docs/${name}.png`;
const firstGuide = "quick-start-same-world";

export function LandingPage() {
  const [language, setLanguage] = useState<DocLanguage>("en");
  const [position, setPosition] = useState({ travel: 0, dragging: false });
  const stage = Math.round(position.travel / 50);
  const setStage = (index: number) => setPosition({ travel: index * 50, dragging: false });
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState(0);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const text = intro[language];
  const ko = language === "ko";
  const other = ko ? "en" : "ko";
  const guide = (slug: string) => `/docs/${language}/${slug}#main-content`;

  useEffect(() => {
    const stored = window.sessionStorage.getItem("planetx-language");
    if (stored !== "ko" && stored !== "en") return;
    const frame = requestAnimationFrame(() => setLanguage(stored));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="landing" id="site-top" tabIndex={-1}>
      <SiteHeader language={language} onLanguageChange={setLanguage} />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="intro-title">
          <div className="hero-copy">
            <p className="kicker">{text.eyebrow}</p>
            <h1 id="intro-title">{text.title.map(line => <span key={line}>{line}</span>)}</h1>
            <p className="lead">{text.body.map(line => <span key={line}>{line} </span>)}</p>
            <div className="hero-links">
              <Link className="button button--primary" href={guide(firstGuide)}>{text.start}</Link>
              <a className="outbound" href={links.fab} target="_blank" rel="noreferrer">{text.fab}</a>
              <a className="watch" title={text.watch} href={links.video} target="_blank" rel="noreferrer" aria-label={`${text.watch} · YouTube`}>
                <svg viewBox="0 0 22 22" width="20" height="20" fill="none" aria-hidden="true">
                  <circle cx="11" cy="11" r="9.75" stroke="currentColor" strokeWidth="1.3"/><path d="m9 7 6 4-6 4z" fill="currentColor"/>
                </svg><span>{text.watch}</span>
              </a>
            </div>
          </div>
          <div className="field" onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            swipe.current = { x: e.clientX, y: e.clientY };
          }} onPointerUp={e => {
            if (!swipe.current || !e.isPrimary) return;
            const dx = e.clientX - swipe.current.x;
            if (Math.abs(dx) > Math.max(32, Math.abs(e.clientY - swipe.current.y))) {
              setStage((stage + (dx < 0 ? 1 : 2)) % 3);
            }
            swipe.current = null;
          }} onPointerCancel={() => { swipe.current = null; }}>
            {pictures.map((name,index) => (
              <div key={name} className={`shot scene-${index}${stage === index ? " selected" : ""}`} aria-hidden={stage !== index}>
                <Image src={imagePath(name)} alt={text.scenes[index]} fill draggable={false}
                  loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "low"} />
              </div>
            ))}
          </div>
          <div className="hero-controls">
            <div role="tablist" ref={tabs} aria-label={ko ? "행성 시점" : "Planet views"}>
              {text.views.map((view, i) => (
                <button key={i} type="button" role="tab" id={`scene-${i}`} aria-controls="view-description"
                  aria-selected={stage === i} tabIndex={stage === i ? 0 : -1}
                  onClick={() => setStage(i)} onKeyDown={e => {
                    const index = ({ ArrowLeft:(i+2)%3, ArrowRight:(i+1)%3, Home:0, End:2 } as Record<string,number>)[e.key];
                    if (index === undefined) return;
                    e.preventDefault(); setStage(index);
                    tabs.current?.querySelectorAll("button")[index].focus();
                  }}>{view}</button>
              ))}
            </div>
            <p id="view-description" role="tabpanel" aria-labelledby={`scene-${stage}`} aria-live="polite">{text.captions[stage]}</p>
          </div>
        </section>
        <div className="editorial">
          <div className="version-row">
            <Link href={guide("version-1-0")}>{text.current} <strong>PlanetX {release.previous}</strong></Link>
            <a href="#upcoming">PlanetX {release.version} <span>{release.status[language]}</span><span aria-hidden="true">↓</span></a>
          </div>
          <FlightMesh language={language} {...position} onChange={setPosition} />
          <section className="workflow section-grid" aria-labelledby="workflow-title">
            <div>
              <p className="kicker">Proxy Bake</p>
              <h2 id="workflow-title">{text.bakeTitle}</h2>
              <div className="steps">
                {text.steps.map(([label, detail], i) => (
                  <div key={i}>
                    <h3><button type="button" aria-pressed={i===step} aria-controls="workflow-photo" onClick={() => setStep(i)}>
                      {label}<span aria-hidden="true">{i===step ? "−" : "+"}</span>
                    </button></h3>
                    {i===step && <p>{detail}</p>}
                  </div>
                ))}
              </div>
              <Link className="arrow" href={guide("proxy-bake-editor")}>{text.bakeLink}</Link>
            </div>
            <figure id="workflow-photo">
              <ImageLightbox key={step} src={imagePath(editor[step])} alt={text.stepAlt[step]} />
            </figure>
          </section>
          <section className="integration section-grid" aria-labelledby="start-title">
            <div>
              <p className="kicker">{ko ? "문서" : "Documentation"}</p>
              <h2 id="start-title">{text.docsTitle}</h2>
              <div className="switches">
                {["Same World", "Level Handoff"].map((path,i) =>
                  <button type="button" key={path} aria-pressed={i===mode} onClick={() => setMode(i)}>{path}</button>)}
              </div>
              <div className="mode-guide" aria-live="polite">
                <h3>{text.paths[mode][0]}</h3><p>{text.paths[mode][1]}</p>
                <Link className="arrow" href={guide(mode ? "quick-start-level-handoff" : firstGuide)}>{text.paths[mode][2]}</Link>
              </div>
            </div>
            <nav aria-label={text.docsLinks[0]} className="guide-links">
              {["installation", "runtime-integration", "proxy-bake-troubleshooting"].map((slug,i) =>
                <Link className="arrow" key={slug} href={guide(slug)}>{text.docsLinks[i+2]}</Link>)}
              <Link className="arrow" href="/docs#main-content">{text.docsLinks[0]}</Link>
              <Link className="arrow" lang={other} href={`/docs/${other}/${firstGuide}#main-content`}>{text.docsLinks[1]}</Link>
            </nav>
          </section>
          <section className="requirements section-grid" aria-labelledby="requirements-title">
            <div>
              <p className="kicker">{releaseTitle(language)}</p>
              <h2 id="requirements-title">{text.compatibility}</h2>
              <p>{text.included}</p>
              <a className="outbound" href={links.demo} target="_blank" rel="noreferrer">{text.demo}</a>
            </div>
            <div>
              <dl className="lined-list">
                {[`${release.engine} · ${release.platform}`, "GeometryProcessing, PCG", text.partition].map((desc,i) =>
                  <div key={i}><dt>{text.requirements[i]}</dt><dd>{desc}</dd></div>)}
              </dl>
              <div className="row-links"><Link className="arrow" href={guide("compatibility-limitations")}>{text.limits}</Link>
                <Link className="arrow" href={release.href}>{text.notes}</Link></div>
            </div>
          </section>
          <ReleaseAnnouncement language={language} />
          <section id="feedback" className="feedback section-grid" aria-labelledby="feedback-title">
            <div>
              <h2 id="feedback-title">{ko ? "PlanetX는 어떠셨나요?" : "How’s PlanetX working for you?"}</h2>
              <a className="feedback-email" href={`mailto:${links.support}`}>{links.support}</a>
            </div>
            <div>
              <p>{ko
                ? "어떤 장면을 만들고 계신지, 어디에서 작업이 막혔는지 알려 주세요. 작은 불편도, 다음 버전에서 만나고 싶은 기능도 환영합니다."
                : "Tell us what you’re building, where you got stuck, or what you’d like to see in the next version. Even small frustrations are worth sharing."}</p>
              <p>{ko
                ? "오류를 겪으셨다면 PlanetX와 언리얼 엔진 버전, 문제가 발생하기 직전에 하신 작업을 함께 적어 주세요."
                : "If you ran into a bug, include your PlanetX and Unreal Engine versions and what you did just before it happened."}</p>
              <Link className="arrow" href="/known-issues#main-content">{ko ? "알려진 문제와 해결 방법" : "Known issues and workarounds"}</Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
