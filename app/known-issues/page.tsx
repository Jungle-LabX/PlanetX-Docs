import type { Metadata } from "next";
import { StandalonePage } from "../components/StandalonePage";
import { getDoc } from "@/content/docs";

export const metadata: Metadata = {
  title: "Known Issues",
  description: "Find workarounds for bake errors, missing foliage, late terrain and lost file references. Report a problem to LabX.",
  alternates: { canonical: "/known-issues" },
};

export default function KnownIssuesPage() {
  return <StandalonePage kind="known-issues" documents={{ en: getDoc("en", "known-issues"), ko: getDoc("ko", "known-issues") }} />;
}
