import { ArchitecturePage } from "@/components/page/architecture-page";
import { getArchitectureMetadata } from "@/config/architecture";
import { getInformationPage } from "@/config/information-pages";

const page = getInformationPage("/faq")!;

export const metadata = getArchitectureMetadata(page);

export default function FaqHubPage() {
  return <ArchitecturePage page={page} />;
}
