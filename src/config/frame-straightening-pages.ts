import type { ArchitecturePage } from "@/config/architecture";
import { locales, type Locale } from "@/config/locales";
import { frameCopy } from "@/config/frame-straightening-copy";
import { frameSlugs, frameStraighteningPaths, getFrameStraighteningPath } from "@/config/frame-straightening-paths";
import { structuralServiceCopy } from "@/config/structural-service-copy";
import { structuralRepairDetails } from "@/config/structural-repair-details";
import { bodyRestorationCopy } from "@/config/body-restoration-copy";
import { moneyServiceCopy } from "@/config/money-service-copy";
import { geoCoverageCopy } from "@/config/geo-coverage-i18n";
import { getLocalizedServicePath, localizedServicePages } from "@/config/localized-service-pages";
import { getProjectPath, getProjectsPath } from "@/config/projects-i18n";
import { projects } from "@/data/projects";
import { projectsTranslations } from "@/config/projects-i18n";
import { bodyWorkshopCommercialCopy } from "@/config/body-workshop-commercial-copy";
import { bodyPanelRelatedLinks } from "@/config/body-panel-related";
import { commercialEstimateCopy } from "@/config/commercial-estimate-copy";
import { repairAssessmentCopy } from "@/config/repair-assessment-copy";
import { getLightCommercialCopy } from "@/config/light-commercial-repair-copy";
import { collisionAssessmentCopy } from "@/config/collision-assessment-copy";
import { getRepairEvidence } from "@/config/repair-evidence-copy";
import { getRepairTechnology } from "@/config/repair-technology-copy";

export function getFrameStraighteningPage(locale: string, slug: string): ArchitecturePage | undefined {
  if (!locales.includes(locale as Locale) || frameSlugs[locale as Locale] !== slug) return undefined;
  const l = locale as Locale;
  const c = frameCopy[l], s = structuralServiceCopy[l], d = structuralRepairDetails[l];
  const hub = l === "es" ? "/servicios" : `/${l}/servicios`;
  const h1 = l === "es" ? "Bancada y enderezado de carrocería en Torrevieja" : s.frame[1];
  const doorAssessment = getRepairEvidence(l)?.frame;
  const answers = [`${s.frame[2]} ${repairAssessmentCopy[l][0]}`, s.frame[3], d.panels, s.welding[2], c.cost, c.time, c.photos];
  const links = (["body", "insurance", "paint"] as const).flatMap(key => {
    const p = localizedServicePages.find(p => p.locale === l && p.key === key);
    if (p) return [{ href: getLocalizedServicePath(p), label: p.h1 }];
    if (l === "es") return [{ href: key === "paint" ? "/servicios/pintura-coche" : "/servicios/reparacion-carroceria", label: key === "paint" ? moneyServiceCopy[l].paint[0] : moneyServiceCopy[l].body[0] }];
    return [{ href: `${hub}#${key === "paint" ? "car-painting" : "body-repair"}`, label: key === "paint" ? moneyServiceCopy[l].paint[0] : moneyServiceCopy[l].body[0] }];
  });
  return {
    path: getFrameStraighteningPath(l), locale: l, alternatePaths: frameStraighteningPaths,
    title: `${h1} | PaintLab`, h1,
    description: l === "es" ? "Reparación de carrocería en bancada en Torrevieja. Enderezado tras accidentes, evaluación de daños y posterior chapa y pintura. Solicita presupuesto por WhatsApp." : `${h1}. ${c.photos.split(". ")[0]}.`,
    eyebrow: s.frame[0], serviceLabel: s.frame[0], lead: s.frame[2], cta: geoCoverageCopy[l].links[6], whatsappMessage: c.message,
    sections: [
      { heading: s.frame[0], paragraphs: [s.frame[2], s.frame[3]] },
      { heading: c.questions[1], paragraphs: [s.frame[3], d.structure, collisionAssessmentCopy[l][1], getLightCommercialCopy(l, "frame")] },
      { heading: c.questions[2], paragraphs: [d.panels] },
      { heading: c.questions[3], paragraphs: [s.welding[2], d.corrosion], links: [{ href: `${hub}#body-welding`, label: s.welding[0] }] },
      { heading: c.processHeading, paragraphs: [c.process, ...(l === "es" ? [
        "Que una puerta cierre bien o que las holguras se vean uniformes no demuestra por sí solo que la geometría se haya recuperado. Cuando el daño es estructural, la comprobación requiere mediciones de los puntos afectados y referencias del vehículo.",
      ] : [getRepairTechnology(l)!.frame])] },
      { heading: bodyRestorationCopy[l].paintHeading, paragraphs: [bodyRestorationCopy[l].paint, bodyWorkshopCommercialCopy[l].specialist] },
      { heading: c.questions[4], paragraphs: [c.cost] },
      { heading: c.questions[5], paragraphs: [c.time] },
      { heading: c.questions[6], paragraphs: [c.photos, commercialEstimateCopy[l][3]] },
      { heading: geoCoverageCopy[l].heading, paragraphs: [c.geo], links: [{ href: hub, label: geoCoverageCopy[l].links[0] }] },
    ],
    links: [...links, ...bodyPanelRelatedLinks(l, "frame"), { href: getProjectsPath(l), label: projectsTranslations[l].pageTitle }, ...projects.filter(p => p.slug === "restauracion-carroceria-danos-graves-torrevieja").map(p => ({ href: getProjectPath(l, p.slug), label: p.title[l] }))],
    faq: [
      ...c.questions.map((question, i) => ({ question, answer: answers[i] })),
      ...(l === "es" ? [{
        question: "¿Una puerta desalineada significa que el coche necesita bancada?",
        answer: "No necesariamente. En la inspección distinguimos si el desajuste viene de la pieza, de sus anclajes o de la estructura. Las fotos ayudan a localizar la zona, pero no permiten confirmar la geometría del vehículo.",
      }] : doorAssessment ? [{ question: doorAssessment[0], answer: doorAssessment[1] }] : []),
    ],
  };
}

export const frameStraighteningPages = locales.map(l => getFrameStraighteningPage(l, frameSlugs[l])!);
