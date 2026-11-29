import type { Metadata } from "next";
import { ArchitecturePage } from "@/components/page/architecture-page";
import { getArchitectureMetadata } from "@/config/architecture";
import { getBrandDirectoryPage } from "@/config/brand-directory";

const page = getBrandDirectoryPage("es");

export const metadata: Metadata = {
  ...getArchitectureMetadata(page),
};

export default function BrandsHubPage() {
  return <ArchitecturePage page={page} />;
}
