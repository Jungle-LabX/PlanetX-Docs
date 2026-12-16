import Link from "next/link";
import { release } from "@/content/release";
import type { DocLanguage } from "@/content/docs";

const highlights = {
  ko: [
    ["첫 베이크와 저장", "임시 Chaos 디버그 액터가 첫 저장을 막던 문제와 분할 경계의 면적 오차를 수정했습니다. 실패 보고서 작성 전에 에셋을 다시 확인합니다."],
    ["식생과 지형", "파티션 경계에서 빠지던 인스턴스를 보존하고 회색으로 저장되던 지형 색을 복원합니다. 이전 출력에 문제가 있다면 해당 섹션을 다시 베이크하세요."],
    ["첫 하강", "기본 설정에서 프리뷰 준비를 앞당기고 지표가 준비되는 동안 먼저 로드된 나무와 바위부터 표시합니다."],
  ],
  en: [
    ["First bake and save", "Temporary Chaos debug actors no longer block the first save. Clipping preserves boundary heights and failure reporting checks the asset again after rollback."],
    ["Foliage and terrain", "Regenerate affected sections to recover missing instances along partition edges and restore color to landscapes that baked gray."],
    ["First descent", "Previews start earlier by default. Trees and rocks can appear as their data arrives while the rest of the ground loads."],
  ],
};

export function ReleaseAnnouncement({ language }: { language: DocLanguage }) {
  const ko = language === "ko";
  return (
    <section id="upcoming" className="upcoming" aria-labelledby="upcoming-title">
      <div>
        <p className="kicker">{release.status[language]}</p>
        <h2 id="upcoming-title">PlanetX {release.version}</h2>
        <p>{ko ? "기존 베이크가 정상이라면 그대로 시작하세요. 업데이트 전에 달라진 점과 다시 베이크하면 좋은 경우를 확인할 수 있습니다." : "Start with the bake you already have. See what changed and when rebuilding a section can help."}</p>
        <nav className="update-actions" aria-label={ko ? "업데이트 안내" : "Update details"}>
          <Link className="arrow" href={release.href}>{ko ? "릴리스 노트" : "Release notes"}</Link>
          <Link className="arrow" href={`/docs/${language}/benchmarks-1-1#main-content`}>{ko ? "Electric Dreams 성능 측정" : "Electric Dreams benchmarks"}</Link>
          <Link className="arrow" href={`/docs/${language}/upgrade-1-1#main-content`}>{ko ? "1.0.1에서 업그레이드" : "Upgrading from 1.0.1"}</Link>
        </nav>
      </div>
      <dl className="lined-list">
        {highlights[language].map(([title, description]) => (
          <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
        ))}
      </dl>
    </section>
  );
}
