import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalizedServicePage } from "@/components/page/localized-service-page";
import {
  getLocalizedServicePage,
  localizedServicePages,
} from "@/config/localized-service-pages";
import { getLocalizedServiceMetadata } from "@/lib/localized-service-seo";
import { ArchitecturePage } from "@/components/page/architecture-page";
import { getArchitectureMetadata } from "@/config/architecture";
import { frameStraighteningPages, getFrameStraighteningPage } from "@/config/frame-straightening-pages";
import { bodyPanelPages, getBodyPanelPage } from "@/config/body-panel-pages";
import { informationPages, getInformationPage } from "@/config/information-pages";

type ServiceRouteProps = {
  params: Promise<{
    lang: string;
    serviceSlug: string;
  }>;
};

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return [...localizedServicePages.filter((page) => page.locale !== "es").map((page) => ({
    lang: page.locale,
    serviceSlug: page.slug,
  })), ...frameStraighteningPages.filter(p => p.locale !== "es").map(p => ({ lang: p.locale!, serviceSlug: p.path.split("/").at(-1)! })),
  ...bodyPanelPages.filter(p => p.locale !== "es").map(p => ({ lang: p.locale!, serviceSlug: p.path.split("/").at(-1)! })),
  ...informationPages.filter(p=>p.locale!=="es").map(p=>({lang:p.locale!,serviceSlug:p.path.split("/").at(-1)!}))];
}

export async function generateMetadata({ params }: ServiceRouteProps): Promise<Metadata> {
  const { lang, serviceSlug } = await params;
  const information = getInformationPage(`/${lang}/${serviceSlug}`);
  if (information) return getArchitectureMetadata(information);
  const page = lang === "es" ? undefined : getLocalizedServicePage(lang, serviceSlug);

  if (page) {
    const metadata = getLocalizedServiceMetadata(page);
    if (lang === "de" && serviceSlug === "autolackierung-torrevieja") {
      metadata.description = "Lackierung einzelner Karosserieteile oder des ganzen Autos in Torrevieja. Senden Sie Fotos per WhatsApp für eine erste Einschätzung.";
    } else if (lang === "en" && serviceSlug === "car-body-repair-torrevieja") {
      metadata.description = "We repair dents, damaged panels and collision damage in Torrevieja. Send photos via WhatsApp for an initial assessment before booking an inspection.";
    }
    return metadata;
  }
  const frame = lang === "es" ? undefined : getBodyPanelPage(`/${lang}/${serviceSlug}`) ?? getFrameStraighteningPage(lang, serviceSlug);
  return frame ? getArchitectureMetadata(frame) : {};
}

export default async function LocalizedServiceRoute({ params }: ServiceRouteProps) {
  const { lang, serviceSlug } = await params;
  const information = getInformationPage(`/${lang}/${serviceSlug}`);
  if (information) return <ArchitecturePage page={information} />;
  const page = lang === "es" ? undefined : getLocalizedServicePage(lang, serviceSlug);

  if (page) return <LocalizedServicePage page={page} />;
  const frame = lang === "es" ? undefined : getBodyPanelPage(`/${lang}/${serviceSlug}`) ?? getFrameStraighteningPage(lang, serviceSlug);
  if (frame) return <ArchitecturePage page={frame} />;
  notFound();
}

