"use client";

import { useState } from "react";
import Link from "next/link";
import type { DocLanguage } from "@/content/docs";
import { assetRoot } from "@/content/release";
import bake from "@/content/forest-bake.json";
import { ImageLightbox } from "./ImageLightbox";

const metrics = [
  { key: "seconds", en: "Bake time", ko: "베이크 시간", scale: 1, unit: "s" },
  { key: "newBytes", en: "Output size", ko: "신규 파일 용량", scale: 1e6, unit: "MB" },
  { key: "workingSetBytes", en: "Peak working set", ko: "최대 작업 집합", scale: 2 ** 30, unit: "GiB" },
  { key: "missing", en: "Missing ISM", ko: "ISM 누락", scale: 1, unit: "" },
] as const;
const notes = {
  en: [
    "Plugin timer from scan to save. Generation and saving accounted for most of the difference.",
    "152 new files versus 64. Both totals exclude the single Planet Asset updated in place.",
    "Peak process working set rose slightly. Sampled private bytes also increased by 1.3%.",
    "The candidate stored all 572,150 expected instances. The earlier bake missed 110 at partition edges.",
  ],
  ko: [
    "스캔부터 저장까지의 플러그인 내부 시간입니다. 생성과 저장 구간에서 차이가 가장 컸습니다.",
    "신규 파일이 152개에서 64개로 줄었습니다. 양쪽에서 갱신한 Planet Asset 1개는 제외했습니다.",
    "프로세스의 최대 작업 집합이 소폭 늘었습니다. 표본 최대 Private Bytes도 1.3% 증가했습니다.",
    "후보 빌드는 입력 572,150개를 모두 저장했습니다. 이전에는 파티션 경계에서 110개가 누락됐습니다.",
  ],
};

export function ReleaseBenchmark({ language }: { language: DocLanguage }) {
  const [selected, setSelected] = useState(0);
  const { key, scale, unit } = metrics[selected];
  const ko = language === "ko";
  const before = bake.previous[key];
  const after = bake.current[key];
  const change = (after - before) * 100 / before;
  const label = key === "missing"
    ? (ko ? "누락 0개" : "0 missing")
    : (change > 0 ? "+" : "−") + Math.abs(change).toFixed(1) + "%";

  return (
    <section className="forest-benchmark" aria-labelledby="forest-title">
      <div>
        <p className="kicker">{ko ? "베이크 비교" : "Bake comparison"}</p>
        <h2 id="forest-title">Electric Dreams<br />PCG Forest</h2>
        <p className="run-info">{ko
          ? "UE 5.8.4 · High · 소스 411개 · 파티션 8개 · 빌드별 1회"
          : "UE 5.8.4 · High · 411 sources · 8 partitions · One run per build"}</p>
        <div className="metric-options" role="group" aria-label={ko ? "비교 지표" : "Compare metrics"}>
          {metrics.map((metric, index) =>
            <button key={metric.key} type="button" aria-pressed={index === selected}
              onClick={() => setSelected(index)}>{metric[language]}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true" className="metric-readout">
          <h3>{metrics[selected][language]} <strong>{label}</strong></h3>
          {[before, after].map((value, i) => (
            <div className="metric-row" key={i}>
              <span>{i === 0 ? "1.0.1" : ko ? "1.1.0 후보" : "1.1.0 candidate"}</span>
              <b>{(value / scale).toFixed(key === "missing" ? 0 : 3)} {unit}</b>
              <div aria-hidden="true"><span style={{ width: (100 * value / Math.max(before, after)) + "%" }} /></div>
            </div>
          ))}
          <p>{notes[language][selected]}</p>
        </div>
      </div>
      <figure>
        <ImageLightbox src={`${assetRoot}/images/docs/ed-forest.png`} alt={ko
          ? "PlanetX로 PCG Forest의 나무 위를 비행하는 모습"
          : "Approaching the treetops in PCG Forest with PlanetX"} />
        <figcaption>
          <a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/electric-dreams-environment-in-unreal-engine" rel="noreferrer" target="_blank">Electric Dreams Environment</a>
          {ko ? " · Epic Games 제공. LabX 촬영. 샘플은 별도 제공됩니다." : " by Epic Games. Captured by LabX. Sample available separately."}
        </figcaption>
      </figure>
      <div className="run-context">
        <p>Core i5-13600KF · GeForce RTX 4070 · 32 GiB RAM</p>
        <p>{ko
          ? "External Level을 동일한 입력으로 외부 프로세스에서 베이크했습니다. 1.1.0은 개발 빌드이며 캐시 상태와 종료 조건이 달랐습니다."
          : "We baked the same External Level inputs in an external process. We tested a development build of 1.1.0. Cache and shutdown conditions differed."}</p>
        <Link className="arrow" href={`/docs/${language}/benchmarks-1-1#main-content`}>
          {ko ? "PC 사양, 측정 기준과 첫 하강 결과" : "Test machine, methodology and first descent"}
        </Link>
      </div>
    </section>
  );
}
