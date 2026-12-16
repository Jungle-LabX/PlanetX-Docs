import Link from "next/link";
import { release } from "@/content/release";
import type { DocLanguage } from "@/content/docs";

const highlights = {
  ko: [
    ["첫 베이크와 저장", "첫 저장에서 Chaos 오류가 났다면 폴더를 지우지 않고 다시 시도하세요. 분할 경계에서 면적 오차를 줄여 맵 배치도 그대로 유지할 수 있습니다."],
    ["식생과 지형", "파티션 경계에서 빠지던 인스턴스를 보존하고 회색으로 저장되던 지형 색을 복원합니다. 이전 출력에 문제가 있다면 해당 섹션을 다시 베이크하세요."],
    ["첫 하강", "기본 설정에서 프리뷰 준비를 앞당기고 지표가 준비되는 동안 먼저 로드된 나무와 바위부터 표시합니다."],
  ],
  en: [
    ["First bake and save", "If a Chaos error blocked the first save, retry with the same folder. More precise clipping lets you keep your original grid layout."],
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
        <p>{ko ? "1.0.1에서 잘 보이던 섹션은 그대로 쓰세요. 어떤 경우에 다시 베이크하면 좋은지 확인해 보세요." : "Start with the bake you already have. See what changed and when rebuilding a section can help."}</p>
        <nav className="update-actions" aria-label={ko ? "업데이트 안내" : "Update details"}>
          <Link className="arrow" href={release.href}>{ko ? "변경 사항과 업데이트 방법" : "What changed and how to update"}</Link>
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
