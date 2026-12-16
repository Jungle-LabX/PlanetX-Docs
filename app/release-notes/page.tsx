import type { Metadata } from "next";
import { StandalonePage } from "../components/StandalonePage";
import { getDoc } from "@/content/docs";
import { releaseTitle } from "@/content/release";

export const metadata: Metadata = {
  title: releaseTitle("en"),
  description: `${releaseTitle("en")}. External Level fixes, Electric Dreams benchmarks and the 1.0.1 upgrade guide.`,
  alternates: { canonical: "/release-notes" },
};

export default function ReleaseNotesPage() {
  return <StandalonePage kind="release-notes" documents={{ en: getDoc("en", "version-1-1"), ko: getDoc("ko", "version-1-1") }} />;
}
