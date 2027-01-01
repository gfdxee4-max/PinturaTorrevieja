import { getProjectPath } from "@/config/projects-i18n";
import { touranProject } from "@/data/touran-project";
import type { LocalizedServicePage } from "@/config/localized-service-pages";
import { locales, type Locale } from "@/config/locales";
import { serviceTranslationPaths, translatedServiceKeys, type TranslatedServiceKey } from "@/config/service-translation-paths";
import { serviceTranslationCopy } from "@/config/service-translations";
import type { ServiceFaqKey } from "@/config/service-translations/types";
import { moneyServiceCopy } from "@/config/money-service-copy";
import { bodyRestorationCopy } from "@/config/body-restoration-copy";
import { fullResprayEstimateSection } from "@/config/commercial-estimate-copy";
import { repairAssessmentCopy } from "@/config/repair-assessment-copy";
import { headlightSurfaceCheck } from "@/config/service-topic-copy";

const existingBaseLocales = new Set(["es", "en", "ru", "uk", "de", "pl"]);
const baseKeys = ["body", "paint", "bumper"] as const;
const bumperSectionLabels: Partial<Record<Locale, Pick<LocalizedServicePage, "detailsEyebrow" | "processEyebrow">>> = {
  it: { detailsEyebrow: "L’entità del lavoro dipende dalle condizioni del paraurti, dal tipo di danno e dalla preparazione necessaria prima della verniciatura." },
  nb: { detailsEyebrow: "Arbeidets omfang avhenger av støtfangerens tilstand, typen skade og hva som må gjøres før lakkering." },
  fi: { detailsEyebrow: "Työn laajuus riippuu puskurin kunnosta, vaurion laadusta ja maalausta edeltävistä pohjatöistä." },
  sv: { detailsEyebrow: "Arbetets omfattning beror på stötfångarens skick, typen av skada och vilket förarbete som behövs före lackering." },
  pt: { detailsEyebrow: "O trabalho depende do estado do para-choques, do tipo de dano e da preparação necessária antes da pintura." },
  el: { detailsEyebrow: "Η έκταση των εργασιών εξαρτάται από την κατάσταση του προφυλακτήρα, το είδος της ζημιάς και την προετοιμασία που χρειάζεται πριν από τη βαφή." },
  nl: { processEyebrow: "De omvang van het werk hangt af van de staat van de bumper, het soort schade en de voorbereiding voor het spuiten." },
};
const faqKeys: Record<TranslatedServiceKey, readonly ServiceFaqKey[]> = {
  body: ["body"], paint: ["single", "photos"], bumper: ["bumper"],
  bodyPaint: ["includes", "single", "polish", "photos"], fullPaint: [], scratches: ["polish"],
  polish: ["polish", "clear"], headlights: ["moisture"], door: ["cost", "single", "colour", "photos", "repair"],
  bonnet: ["cost", "clear", "colour", "photos", "phone"], wing: ["single", "repair", "colour", "photos"],
};
const related: Record<TranslatedServiceKey, readonly TranslatedServiceKey[]> = {
  body: ["bodyPaint", "paint", "scratches"], paint: ["fullPaint", "body", "door"], bumper: ["body", "scratches", "paint"],
  bodyPaint: ["body", "paint", "fullPaint"], fullPaint: ["paint", "polish", "body"], scratches: ["polish", "paint", "bumper"],
  polish: ["scratches", "paint", "headlights", "fullPaint"], headlights: ["polish", "bonnet", "bumper"], door: ["wing", "bumper", "polish"],
  bonnet: ["bumper", "wing", "polish"], wing: ["door", "bumper", "body"],
};

export const translatedServicePages: readonly LocalizedServicePage[] = locales.filter((locale) => locale !== "es").flatMap((locale) => {
  const copy = serviceTranslationCopy[locale];
  return translatedServiceKeys.filter((key) => !(baseKeys.some((base) => base === key) && existingBaseLocales.has(locale))).map((key): LocalizedServicePage => {
    const path = serviceTranslationPaths[key][locale];
    const content = copy.services[key];
    const baseIndex = baseKeys.findIndex((base) => base === key);
    const base = baseIndex >= 0 ? moneyServiceCopy[locale][baseKeys[baseIndex]] : undefined;
    const name = content?.name ?? copy.baseNames?.[baseIndex];
    if (!name || (!content && !base)) throw new Error(`Missing service translation: ${locale}/${key}`);
    const restoration = bodyRestorationCopy[locale];
    const sections = content ? [
      { heading: content.scope[0], paragraphs: content.scope.slice(1) },
      { heading: content.finish[0], paragraphs: content.finish.slice(1) },
    ] : [
      { heading: base![0], paragraphs: key === "paint" ? [base![1], repairAssessmentCopy[locale][1]] : [base![1]] },
      ...(key === "body" ? [{ heading: restoration.bodyHeading, paragraphs: [restoration.body, ...(restoration.replacement ? [restoration.replacement] : [])] }]
        : key === "paint" ? [{ heading: restoration.paintHeading, paragraphs: [restoration.paint] }] : []),
    ];
    const label = (target: TranslatedServiceKey) => copy.services[target]?.name ?? copy.baseNames?.[baseKeys.findIndex((base) => base === target)];
    const relatedLinks = related[key].map((target) => {
      const text = label(target);
      if (!text) throw new Error(`Missing related service label: ${locale}/${target}`);
      return { href: serviceTranslationPaths[target][locale], label: text, text: "" };
    });
    if (key === "scratches" && (locale === "pl" || locale === "uk" || locale === "ru")) {
      relatedLinks.push({
        href: getProjectPath(locale, touranProject.slug),
        label: touranProject.title[locale],
        text: touranProject.shortDescription[locale],
      });
    }
    if (locale === "en" && key === "bodyPaint") {
      relatedLinks.push({
        href: "/en/trabajos-realizados/reparacion-pintura-aleta-trasera-tesla-model-3",
        label: "Tesla Model 3 rear quarter panel repair",
        text: "See the dent and scratches around the wheel arch before and after repair and painting.",
      });
    }
    return {
      key, locale, slug: path.split("/").at(-1)!, completeTranslation: true,
      ...(key === "bumper" ? bumperSectionLabels[locale] : undefined),
      serviceLabel: name,
      title: `${name} ${copy.location} | PaintLab`, h1: `${name} ${copy.location}`,
      description: `${name} ${copy.location}. ${content?.lead ?? base![1].split(/(?<=[.!?])\s/)[0]}`,
      lead: content?.lead ?? base![1].split(/(?<=[.!?])\s/)[0], eyebrow: copy.service,
      heroImage: key === "door" ? "/images/body-repair.webp" : key === "bonnet" ? "/images/paint-booth.webp" : key === "wing" ? "/images/finished-car.webp" : undefined,
      heroAlt: `${name} - PaintLab Torrevieja`, benefits: [],
      sections: [...sections, { heading: copy.costTitle, paragraphs: [key === "polish" || key === "headlights" ? copy.finishingCost : copy.cost] }, ...(key === "fullPaint" ? [fullResprayEstimateSection(locale)] : []), { heading: copy.geoTitle, paragraphs: [copy.geo] }],
      hideDetailsTitle: true, processTitle: key === "headlights" ? name : copy.processTitle,
      process: [copy.scope, copy.preparation, copy.finish].map((title, index) => ({
        title,
        text: key === "headlights" && index === 2 ? headlightSurfaceCheck[locale] : copy.process[index],
      })),
      faq: [...faqKeys[key].map((id) => ({ question: copy.faq[id][0], answer: copy.faq[id][1] })), ...(base ? [{ question: base[2], answer: base[3] }] : [])],
      relatedLinks,
      ctaTitle: copy.cta, ctaText: copy.quote, whatsapp: copy.message.replace("{service}", name),
      showProjects: false, compactRelatedLinks: true,
    };
  });
});

if (translatedServicePages.length !== 183 || new Set(translatedServicePages.map((page) => `${page.locale}/${page.slug}`)).size !== translatedServicePages.length) {
  throw new Error("Incomplete or duplicate service translations");
}
