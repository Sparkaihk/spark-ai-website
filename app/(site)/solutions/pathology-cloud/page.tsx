import type { Metadata } from "next";
import { localizedPageMetadata } from "@/i18n/server";
import { PathologyCloudPage } from "@/components/sections/pathology-cloud";
import { PathologyDownloads } from "@/components/sections/pathology-downloads";

export async function generateMetadata(): Promise<Metadata> {
  return localizedPageMetadata("meta.pathology.title", "meta.pathology.description", "/solutions/pathology-cloud");
}

export default function Page() {
  return <><PathologyCloudPage /><PathologyDownloads /></>;
}
