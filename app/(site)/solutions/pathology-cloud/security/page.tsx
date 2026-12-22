import type { Metadata } from "next";
import { localizedPageMetadata } from "@/i18n/server";
import { PathologySecurityPage } from "@/components/sections/pathology-cloud";

export async function generateMetadata(): Promise<Metadata> {
  return localizedPageMetadata("meta.pathologySecurity.title", "meta.pathologySecurity.description", "/solutions/pathology-cloud/security");
}

export default function Page() {
  return <PathologySecurityPage />;
}
