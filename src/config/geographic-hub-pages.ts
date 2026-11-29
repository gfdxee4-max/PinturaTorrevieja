import type { ArchitecturePage } from "@/config/architecture";
import type { Locale } from "@/config/locales";
import { geographicHubCopy } from "@/config/geographic-hub-copy";
import { citiesHubPaths } from "@/config/geography-paths";
import { geoAreaGroups, addHubGeoCoverage } from "@/config/geo-coverage";
import { geoCoverageCopy } from "@/config/geo-coverage-i18n";
import { getLocalizedServicePath, localizedServicePages } from "@/config/localized-service-pages";
import { getFrameStraighteningPath } from "@/config/frame-straightening-paths";
import { structuralServiceCopy } from "@/config/structural-service-copy";
import { underbodyCopy } from "@/config/underbody-copy";
import { getProjectsPath, projectsTranslations } from "@/config/projects-i18n";
import { interfaceTranslations } from "@/config/interface-i18n";

export function getNewGeographicHubPage(locale: Locale): ArchitecturePage | undefined {
  if (!(locale in geographicHubCopy)) return undefined;
  const copy = geographicHubCopy[locale as keyof typeof geographicHubCopy];
  const geo = geoCoverageCopy[locale];
  const services = `/${locale}/servicios`;
  const finishingLinks = (["polish", "headlights"] as const).map((key) => {
    const service = localizedServicePages.find((page) => page.locale === locale && page.key === key);
    if (!service) throw new Error(`Missing geographic service link: ${locale}/${key}`);
    return { href: getLocalizedServicePath(service), label: service.h1 };
  });
  const page = addHubGeoCoverage({
    path: citiesHubPaths[locale], locale, hubKind: "cities", alternatePaths: citiesHubPaths,
    coverageAreas: ["Torrevieja", "Orihuela Costa", ...geoAreaGroups.flat()],
    title: copy.title, description: copy.description, h1: copy.h1,
    eyebrow: geo.groups[0], lead: copy.description, cta: geo.links[6], whatsappMessage: copy.message,
    sections: [{ heading: copy.visitHeading, paragraphs: [copy.visit] }],
    links: [
      { href: services, label: geo.links[0] },
      { href: getFrameStraighteningPath(locale), label: structuralServiceCopy[locale].frame[0] },
      { href: `${services}#body-welding`, label: structuralServiceCopy[locale].welding[0] },
      { href: `${services}#underbody-protection`, label: underbodyCopy[locale].heading },
      ...finishingLinks,
      { href: getProjectsPath(locale), label: projectsTranslations[locale].navLabel },
      { href: `/${locale}#booking`, label: interfaceTranslations[locale].footerLinks[6] },
    ],
  });
  if (!page.serviceArea) throw new Error(`Missing coverage areas: ${locale}`);
  return { ...page, serviceArea: { ...page.serviceArea, showBrands: false } };
}
