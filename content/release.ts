export const currentRelease = {
  version: "1.0.1",
  releasedOn: "2026-08-23",
  href: "/release-notes#main-content",
} as const;

export function formatReleaseDate(language: "en" | "ko") {
  return new Intl.DateTimeFormat(language === "ko" ? "ko-KR" : "en-US", {
    year: "numeric",
    month: language === "ko" ? "numeric" : "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${currentRelease.releasedOn}T00:00:00Z`));
}
