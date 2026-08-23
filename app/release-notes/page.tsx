import type { Metadata } from "next";
import { StandalonePage } from "../components/StandalonePage";
import { getDoc } from "@/content/docs";
import { currentRelease } from "@/content/release";

export const metadata: Metadata = {
  title: `PlanetX ${currentRelease.version}`,
  description: `PlanetX ${currentRelease.version} maintenance release, now available on Fab.`,
  alternates: { canonical: "/release-notes" },
};

export default function ReleaseNotesPage() {
  return <StandalonePage kind="release-notes" documents={{ en: getDoc("en", "version-1-0"), ko: getDoc("ko", "version-1-0") }} />;
}
