import type { Metadata } from "next";
import { StandalonePage } from "../components/StandalonePage";
import { getDoc } from "@/content/docs";

export const metadata: Metadata = {
  title: "PlanetX 1.0.1",
  description: "PlanetX 1.0.1 maintenance release, now available on Fab.",
  alternates: { canonical: "/release-notes" },
};

export default function ReleaseNotesPage() {
  return <StandalonePage kind="release-notes" documents={{ en: getDoc("en", "version-1-0"), ko: getDoc("ko", "version-1-0") }} />;
}
