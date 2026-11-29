import { ArchitecturePage } from "@/components/page/architecture-page";
import { getArchitectureMetadata } from "@/config/architecture";
import { getInformationPage } from "@/config/information-pages";

const page = getInformationPage("/contacto")!;

export const metadata = getArchitectureMetadata(page);

export default function ContactPage() {
  return <ArchitecturePage page={page} />;
}
