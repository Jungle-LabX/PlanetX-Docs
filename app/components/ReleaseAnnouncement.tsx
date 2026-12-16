import { upcomingRelease } from "@/content/release";
import type { DocLanguage } from "@/content/docs";

const preview = {
  ko: [
    ["베이크와 복구", "저장에 실패하면 이전 결과를 보호하고, 원인을 확인한 뒤 같은 세션에서 다시 시도할 수 있도록 개선하고 있습니다."],
    ["지형과 식생", "분할 경계에서 일부 인스턴스가 빠지거나 지형 색이 회색으로 저장되는 문제를 다루고 있습니다."],
    ["첫 하강", "지표와 그래픽 파이프라인의 준비 상태를 확인해 첫 하강에서 지형이 갑자기 바뀌는 현상을 줄이고 있습니다."],
  ],
  en: [
    ["Bake recovery", "We’re improving how PlanetX protects the previous bake after a failed save so you can diagnose the issue and retry in the same session."],
    ["Terrain and foliage", "We’re addressing missing instances along partition edges and baked landscapes that lose their original color."],
    ["First descent", "We’re checking surface and rendering readiness before the handoff to reduce visible changes as you approach the ground."],
  ],
};

export function ReleaseAnnouncement({ language }: { language: DocLanguage }) {
  const ko = language === "ko";
  return (
    <section id="upcoming" className="upcoming" aria-labelledby="upcoming-title">
      <div>
        <p className="kicker" lang="en">Coming Soon</p>
        <h2 id="upcoming-title">PlanetX {upcomingRelease}</h2>
        <p>{ko ? "다음 업데이트에서 준비 중인 변경 사항입니다." : "A look at what’s in development for the next update."}</p>
      </div>
      <dl className="lined-list">
        {preview[language].map(([title, description]) => (
          <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
        ))}
      </dl>
    </section>
  );
}
