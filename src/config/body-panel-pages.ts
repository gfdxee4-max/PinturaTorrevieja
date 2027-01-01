import type { ArchitecturePage, ArchitectureLink } from "@/config/architecture";
import { locales, type Locale } from "@/config/locales";
import { bodyPanelCopy } from "@/config/body-panel-locales";
import { panelTopics, type PanelTopic } from "@/config/body-panel-locales/types";
import { bodyPanelPaths, findBodyPanelTopic } from "@/config/body-panel-paths";
import { serviceTranslationCopy } from "@/config/service-translations";
import { serviceTranslationPaths } from "@/config/service-translation-paths";
import { structuralServiceCopy } from "@/config/structural-service-copy";
import { bodyRestorationCopy } from "@/config/body-restoration-copy";
import { underbodyCopy, underbodyEstimateCopy } from "@/config/underbody-copy";
import { frameCopy } from "@/config/frame-straightening-copy";
import { geoCoverageCopy } from "@/config/geo-coverage-i18n";
import { getFrameStraighteningPath } from "@/config/frame-straightening-paths";
import { citiesHubPaths } from "@/config/geography-paths";
import { getProjectPath, getProjectsPath, projectsTranslations } from "@/config/projects-i18n";
import { projects } from "@/data/projects";
import { getPaintDetailParagraph } from "@/config/paint-colour-copy";
import { getLightCommercialCopy } from "@/config/light-commercial-repair-copy";
import { getRepairEvidence } from "@/config/repair-evidence-copy";
import { getRepairTechnology } from "@/config/repair-technology-copy";

const spanish = {
  location: "en Torrevieja", service: "Servicios de PaintLab", preparation: "Preparación y acabado", costTitle: "Valoración del coste de reparación",
  cost: "El precio depende de la superficie, el daño, el estado del metal y del revestimiento, el acceso y las operaciones acordadas. Reparar una pieza no cuesta lo mismo que sustituirla y preparar sus uniones. Envía fotografías por WhatsApp para una orientación inicial; el presupuesto definitivo se acuerda después de inspeccionar el coche.",
  cta: "Enviar fotos para una primera valoración", message: "Hola PaintLab. Necesito una valoración para este trabajo: {service}. Puedo enviar fotografías de los daños.",
};

export function getBodyPanelName(locale: Locale, topic: PanelTopic) {
  const c = bodyPanelCopy[locale];
  return topic === "metal" ? c.names[0] : topic === "underbody" ? c.names[1] : c.topics[topic].name;
}

export function getBodyPanelLinks(locale: Locale, topics: readonly PanelTopic[]): ArchitectureLink[] {
  return topics.map(topic => ({ href: bodyPanelPaths[topic][locale], label: getBodyPanelName(locale, topic) }));
}

const caseSlugs: Partial<Record<PanelTopic, string>> = {
  quarter: "reparacion-pintura-aleta-trasera-tesla-model-3",
  sills: "fiat-500-reparacion-puerta-aleta-estribo",
  underbody: "tratamiento-anticorrosivo-proteccion-bajos-torrevieja",
};

const timingQuestions: Record<Locale, string> = {
  es: "¿Cuánto tiempo requiere este trabajo?", en: "How long does this work take?", ru: "Сколько времени занимает такая работа?",
  uk: "Скільки часу займає така робота?", de: "Wie lange dauert diese Arbeit?", fr: "Combien de temps prennent ces travaux ?",
  pl: "Ile czasu zajmuje taka praca?", nl: "Hoe lang duurt dit werk?", it: "Quanto tempo richiede questo lavoro?",
  nb: "Hvor lang tid tar dette arbeidet?", fi: "Kuinka kauan työ kestää?", da: "Hvor lang tid tager arbejdet?",
  sv: "Hur lång tid tar arbetet?", sk: "Ako dlho trvá táto práca?", hu: "Mennyi időt vesz igénybe a munka?",
  bg: "Колко време отнема тази работа?", pt: "Quanto tempo demora este trabalho?", el: "Πόσο χρόνο χρειάζεται αυτή η εργασία;", cs: "Jak dlouho tato práce trvá?",
};

export function getBodyPanelPage(path: string): ArchitecturePage | undefined {
  const topic = findBodyPanelTopic(path);
  if (!topic) return undefined;
  const locale = locales.find(l => bodyPanelPaths[topic][l] === path)!;
  const c = bodyPanelCopy[locale], ui = locale === "es" ? spanish : serviceTranslationCopy[locale];
  const name = getBodyPanelName(locale, topic), text = topic === "metal" || topic === "underbody" ? undefined : c.topics[topic];
  const rust = bodyRestorationCopy[locale], welding = structuralServiceCopy[locale].welding;
  const paragraphs = topic === "underbody" ? [...underbodyCopy[locale].paragraphs]
    : topic === "metal" ? [welding[2], locale === "es"
      ? "Si la corrosión es superficial y la chapa conserva su espesor, puede bastar con limpiar la zona y protegerla. Si hay pérdida de espesor o perforaciones, primero hay que valorar si procede reparar el metal o sustituir la sección afectada. La protección anticorrosiva se aplica después: protege la superficie, pero no devuelve al metal la resistencia que ha perdido."
      : getRepairTechnology(locale)!.metal, rust.body, welding[4]] : [text!.repair, text!.finish];
  const lead = text?.lead ?? paragraphs[0].split(/(?<=[.!?])\s/)[0];
  if (topic === "underbody" && paragraphs[0].startsWith(lead + " ")) {
    paragraphs[0] = paragraphs[0].slice(lead.length).trimStart();
  }
  const geo = geoCoverageCopy[locale];
  const caseProject = projects.find(p => p.slug === caseSlugs[topic]);
  if (caseSlugs[topic] && !caseProject) throw new Error(`Missing panel repair case: ${topic}`);
  const related: PanelTopic[] = topic === "underbody" ? ["metal", "sills"] : topic === "metal" ? ["sills", "underbody"] : topic === "sills" ? ["metal", "underbody"] : [];
  const links: ArchitectureLink[] = [
    { href: serviceTranslationPaths.body[locale], label: geo.links[1] },
    { href: serviceTranslationPaths.paint[locale], label: geo.links[2] },
    ...(topic === "quarter" || topic === "metal" || topic === "sills" ? [{ href: getFrameStraighteningPath(locale), label: structuralServiceCopy[locale].frame[0] }] : []),
    ...getBodyPanelLinks(locale, related),
    ...(caseProject ? [{ href: getProjectPath(locale, caseProject.slug), label: caseProject.title[locale] }] : [{ href: getProjectsPath(locale), label: projectsTranslations[locale].pageTitle }]),
  ];
  const preparation = locale === "es" ? "Tras acordar el alcance, se prepara la superficie y se realizan las operaciones necesarias antes del acabado. La imprimación, la pintura y el barniz se eligen según el material y el trabajo, no como una solución para ocultar defectos sin reparar."
    : serviceTranslationCopy[locale].process[1];
  const finishing = locale === "es" ? "La chapa y el color se revisan junto a las piezas vecinas. Se comprueban bordes, brillo y reflejos; la necesidad de pintar o difuminar zonas contiguas se acuerda tras evaluar el vehículo."
    : serviceTranslationCopy[locale].faq.colour[1];
  const paintDetail = getPaintDetailParagraph(locale, topic);
  const commercial = getLightCommercialCopy(locale, topic);
  const metalAssessment = topic === "metal" ? getRepairEvidence(locale)?.metal : undefined;
  const firstFaq = text ? { question: text.question, answer: text.answer } : { question: c.protectionQuestion, answer: c.protection };
  const cost = topic === "underbody" && locale !== "es" ? underbodyEstimateCopy[locale] : ui.cost;
  const lastFaq = text ? { question: locale === "es" ? "¿Cómo se valora el color respecto a las piezas vecinas?" : serviceTranslationCopy[locale].faq.colour[0], answer: finishing }
    : { question: timingQuestions[locale], answer: frameCopy[locale].time };
  return {
    path, locale, serviceTopic: true, serviceLabel: name, alternatePaths: bodyPanelPaths[topic], title: `${name} ${ui.location} | PaintLab`,
    h1: `${name} ${ui.location}`, description: `${name} ${ui.location}. ${lead}`,
    eyebrow: ui.service, lead, cta: ui.cta, whatsappMessage: ui.message.replace("{service}", name),
    sections: [
      { heading: c.inspection, paragraphs: [...paragraphs, c.replacement, ...(commercial ? [commercial] : []),
        ...(locale === "es" && topic === "metal" ? ["Una foto muestra el óxido visible, pero no siempre permite valorar el estado del metal que lo rodea. Revisamos la zona antes de confirmar si se puede reparar mediante soldadura y qué parte es necesario intervenir."] : metalAssessment ? [metalAssessment] : [])] },
      ...(topic !== "underbody" ? [{ heading: ui.preparation, paragraphs: [preparation, ...(topic === "metal" ? [rust.paint] : [finishing]), ...(paintDetail ? [paintDetail] : [])] }] : []),
      { heading: ui.costTitle, paragraphs: [cost, c.photos] },
      { heading: geo.heading, paragraphs: [geo.workshop, frameCopy[locale].geo, geo.visit], links: [{ href: citiesHubPaths[locale], label: geo.links[5] }] },
    ],
    links,
    faq: [firstFaq, { question: c.replacementQuestion, answer: c.replacement }, { question: c.costQuestion, answer: cost }, { question: c.photosQuestion, answer: c.photos }, lastFaq],
  };
}

export const bodyPanelPages = panelTopics.flatMap(topic => locales.map(locale => getBodyPanelPage(bodyPanelPaths[topic][locale])!));
if (bodyPanelPages.length !== 114 || bodyPanelPages.some(p => p.faq?.length !== 5 || !p.whatsappMessage || !p.lead)) {
  throw new Error("Incomplete body panel service content");
}
