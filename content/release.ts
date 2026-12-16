import manifest from "@/source-docs/docs-manifest.json";

import type { DocLanguage } from "./docs";

export const inReview = manifest.releaseStatus === "in-review";
export const release = {
  version: manifest.productVersion,
  previous: manifest.previousVersion,
  engine: "Unreal Engine 5.7 / 5.8 / 5.9",
  platform: "Win64",
  href: "/release-notes#main-content",
  status: manifest.statusLabels[inReview ? "in-review" : "released"],
} as const;

export function releaseTitle(lang: DocLanguage) {
  return "PlanetX " + release.version + " · " + release.status[lang];
}

export const links = {
  fab: "https://www.fab.com/listings/d64ca545-302a-4158-9abd-f806904a4178",
  video: "https://www.youtube.com/watch?v=N1WJU_jtTic",
  demo: "https://drive.google.com/file/d/16FB1kgG0Yjjn1BmM4rASYxbcPItEyp0W/view?usp=sharing",
  github: "https://github.com/Jungle-LabX/PlanetX-Docs",
  support: "jungle.labx@gmail.com",
} as const;

export const assetRoot = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
