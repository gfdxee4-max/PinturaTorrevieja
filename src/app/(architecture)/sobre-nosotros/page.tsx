import { ArchitecturePage } from "@/components/page/architecture-page";
import { getArchitectureMetadata } from "@/config/architecture";
import { getInformationPage } from "@/config/information-pages";

const page = getInformationPage("/sobre-nosotros")!;

export const metadata = getArchitectureMetadata(page);

export default function AboutPage() {
  return <ArchitecturePage page={page} />;
}
