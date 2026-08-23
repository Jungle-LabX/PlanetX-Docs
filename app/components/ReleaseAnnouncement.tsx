"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { DocLanguage } from "@/content/docs";
import { currentRelease, formatReleaseDate } from "@/content/release";

const sessionDismissKey = `planetx-release-dismissed:${currentRelease.version}`;
const snoozeKey = `planetx-release-snoozed-until:${currentRelease.version}`;

const copy = {
  en: {
    eyebrow: "New release",
    title: `PlanetX ${currentRelease.version} is available`,
    body: "Monitor recovery, native transform editing, and Global Presentation are now included.",
    released: "Released",
    details: "See what changed",
    snooze: "Hide for today",
    close: "Close release notice",
  },
  ko: {
    eyebrow: "새 Release",
    title: `PlanetX ${currentRelease.version} 공개`,
    body: "Monitor 복구, Native Transform 편집, Global Presentation 개선 사항이 반영되었습니다.",
    released: "공개일",
    details: "변경 사항 보기",
    snooze: "오늘 하루 보지 않기",
    close: "Release 알림 닫기",
  },
} as const;

function getPageLanguage(): DocLanguage {
  const stored = window.sessionStorage.getItem("planetx-language");
  if (stored === "en" || stored === "ko") return stored;
  return document.documentElement.lang === "ko" ? "ko" : "en";
}

export function ReleaseAnnouncement() {
  const [language, setLanguage] = useState<DocLanguage>("en");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateLanguage = () => setLanguage(getPageLanguage());
    updateLanguage();

    const snoozedUntil = Number(window.localStorage.getItem(snoozeKey) ?? 0);
    const dismissedForSession = window.sessionStorage.getItem(sessionDismissKey) === "true";
    const showTimer = window.setTimeout(() => {
      if (!dismissedForSession && (!Number.isFinite(snoozedUntil) || snoozedUntil <= Date.now())) {
        setVisible(true);
      }
    }, 700);

    const languageObserver = new MutationObserver(updateLanguage);
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => {
      window.clearTimeout(showTimer);
      languageObserver.disconnect();
    };
  }, []);

  const dismissForSession = () => {
    window.sessionStorage.setItem(sessionDismissKey, "true");
    setVisible(false);
  };

  const snoozeForToday = () => {
    const tomorrow = new Date();
    tomorrow.setHours(24, 0, 0, 0);
    window.localStorage.setItem(snoozeKey, String(tomorrow.getTime()));
    setVisible(false);
  };

  if (!visible) return null;

  const text = copy[language];

  return (
    <aside className="release-announcement" aria-label={text.title} aria-live="polite">
      <button className="release-announcement__close" type="button" onClick={dismissForSession} aria-label={text.close}>×</button>
      <div className="release-announcement__meta">
        <span>{text.eyebrow}</span>
        <time dateTime={currentRelease.releasedOn}>{text.released} {formatReleaseDate(language)}</time>
      </div>
      <strong>{text.title}</strong>
      <p>{text.body}</p>
      <div className="release-announcement__actions">
        <Link href={currentRelease.href} onClick={dismissForSession}>{text.details}<span aria-hidden="true">→</span></Link>
        <button type="button" onClick={snoozeForToday}>{text.snooze}</button>
      </div>
    </aside>
  );
}
