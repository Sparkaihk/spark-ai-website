import type { Metadata } from "next";

import { InvestorShell } from "@/components/sections/investor-shell";
import { PathologyDownloads } from "@/components/sections/pathology-downloads";
import { resourcesPage } from "@/data/investor-content";

export const metadata: Metadata = {
  title: "Resources | Spark AI",
  description: "Free downloadable Spark AI pathology pilot plan, DLSM medical imaging whitepaper and TCO acceptance worksheet.",
};

export default function ResourcesPage() {
  return <><InvestorShell {...resourcesPage} /><PathologyDownloads /></>;
}
