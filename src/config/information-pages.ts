import type { ArchitecturePage, ArchitectureLink, ArchitectureSection } from "@/config/architecture";
import { locales, type Locale } from "@/config/locales";
import { informationCopy } from "@/config/information-locales";
import { informationKinds, informationPaths, type InformationKind } from "@/config/information-paths";
import { architectureHubUi } from "@/config/architecture-hub-i18n";
import { getProjectsPath, projectsTranslations } from "@/config/projects-i18n";
import { serviceTranslationPaths } from "@/config/service-translation-paths";
import { serviceTranslationCopy } from "@/config/service-translations";
import { frameStraighteningPaths } from "@/config/frame-straightening-paths";
import { bodyPanelPaths } from "@/config/body-panel-paths";
import { bodyPanelCopy } from "@/config/body-panel-locales";
import { moneyServiceCopy } from "@/config/money-service-copy";
import { frameCopy } from "@/config/frame-straightening-copy";
import { structuralServiceCopy } from "@/config/structural-service-copy";
import { structuralRepairDetails } from "@/config/structural-repair-details";
import { bodyRestorationCopy } from "@/config/body-restoration-copy";
import { underbodyCopy } from "@/config/underbody-copy";
import { paintFinishingCopy } from "@/config/paint-finishing-copy";
import { geoCoverageCopy } from "@/config/geo-coverage-i18n";
import { citiesHubPaths } from "@/config/geography-paths";
import { cityServiceLinks } from "@/config/city-service-paths";
import { brandDirectoryLimits, brandDirectoryPaths } from "@/config/brand-directory";
import { multibrandCopy } from "@/config/multibrand-i18n";
import { siteConfig } from "@/config/site";
import { youtubeChannelUrl } from "@/config/social-links";

function makeInformationPage(locale:Locale, kind:InformationKind):ArchitecturePage {
  const c=informationCopy[locale],ui=architectureHubUi[locale],m=moneyServiceCopy[locale];
  const f=frameCopy[locale],s=structuralServiceCopy[locale],d=structuralRepairDetails[locale];
  const panel=bodyPanelCopy[locale],u=underbodyCopy[locale],geo=geoCoverageCopy[locale];
  const index=informationKinds.indexOf(kind);
  const service=(key:"body"|"paint"|"bumper"|"fullPaint",label:string):ArchitectureLink=>({href:serviceTranslationPaths[key][locale],label});
  const body=service("body",m.body[0]),paint=service("paint",m.paint[0]);
  const frame={href:frameStraighteningPaths[locale],label:s.frame[0]};
  const welding={href:bodyPanelPaths.metal[locale],label:s.welding[0]};
  const underbody={href:bodyPanelPaths.underbody[locale],label:u.heading};
  const works={href:getProjectsPath(locale),label:projectsTranslations[locale].navLabel};
  const links:ArchitectureLink[]=[
    ...informationKinds.filter(item=>item!==kind).map(item=>({href:informationPaths[item][locale],label:c.titles[informationKinds.indexOf(item)]})),
    {href:locale==="es"?"/servicios":`/${locale}/servicios`,label:ui.services},works,
    {href:citiesHubPaths[locale],label:ui.cities},
    {href:brandDirectoryPaths[locale],label:multibrandCopy[locale].heading},
  ];
  const visit:ArchitectureSection={heading:c.visitHeading,paragraphs:[...c.steps],links:[{href:informationPaths.contact[locale],label:ui.contact}].filter(link=>link.href!==informationPaths[kind][locale])};
  const location:ArchitectureSection={heading:geo.heading,paragraphs:[c.leads[0],geo.visit],links:cityServiceLinks(locale)};
  let sections:ArchitectureSection[];
  if(kind==="contact") {
    sections=[{heading:ui.contact,paragraphs:[siteConfig.telephone,"Torrevieja, Alicante",siteConfig.url],links:[{href:`tel:${siteConfig.schemaTelephone}`,label:siteConfig.telephone},{href:"https://www.instagram.com/paint_lab_tr/",label:"Instagram"},{href:youtubeChannelUrl,label:"YouTube"}]},visit,{heading:c.questions[3],paragraphs:[c.prices[3],f.photos],links:[{href:informationPaths.faq[locale],label:ui.faq}]},location];
  } else if(kind==="about") {
    sections=[
      {heading:m.body[0],paragraphs:[m.body[1],d.panels],links:[body]},
      {heading:s.frame[0],paragraphs:[f.process,d.structure],links:[frame]},
      {heading:s.welding[0],paragraphs:[s.welding[1],s.welding[2],panel.replacement],links:[welding,{href:bodyPanelPaths.sills[locale],label:panel.topics.sills.name}]},
      {heading:m.paint[0],paragraphs:[m.paint[1],c.finish,bodyRestorationCopy[locale].paint],links:[paint,service("fullPaint",c.questions[10])]},
      {heading:bodyRestorationCopy[locale].bodyHeading,paragraphs:[d.corrosion,bodyRestorationCopy[locale].body],links:[welding]},
      {heading:u.heading,paragraphs:[...u.paragraphs],links:[underbody]},
      {heading:c.visitHeading,paragraphs:[f.photos,c.prices[3]],links:[{href:informationPaths.contact[locale],label:ui.contact}]},location,
    ];
  } else {
    sections=[{heading:ui.services,paragraphs:[c.leads[2]],links:[body,paint,frame,welding,underbody,service("bumper",m.bumper[0])]},location];
  }
  const page:ArchitecturePage={informationKind:kind,path:informationPaths[kind][locale],locale,alternatePaths:informationPaths[kind],
    title:`${c.titles[index]} | PaintLab Torrevieja`,description:c.leads[index],h1:c.titles[index],eyebrow:"PaintLab · Torrevieja",lead:c.leads[index],
    cta:geo.links[6],whatsappMessage:c.message,sections,links};
  if(kind==="faq") {
    const fullPaint=locale==="es"?m.paint[1]:serviceTranslationCopy[locale].services.fullPaint!.scope.join(" ");
    const answers=[...c.prices,
      `${panel.inspection} ${d.panels}`,
      f.process,
      `${d.structure} ${panel.topics.quarter.repair} ${panel.topics.sills.repair}`,
      m.bumper[1],c.finish,
      `${paintFinishingCopy[locale].polish} ${m.paint[1]}`,
      fullPaint,`${d.corrosion} ${bodyRestorationCopy[locale].body}`,
      `${u.paragraphs[0]} ${u.paragraphs[2]}`,
      c.steps.join(" "),`${c.leads[0]} ${f.geo}`,f.time,
      `${multibrandCopy[locale].intro} ${brandDirectoryLimits[locale]}`];
    page.faq=c.questions.map((question,i)=>({question,answer:answers[i]}));
  }
  return page;
}

export const informationPages=informationKinds.flatMap(kind=>locales.map(locale=>makeInformationPage(locale,kind)));
export function getInformationPage(path:string){return informationPages.find(page=>page.path===path);}

for(const page of informationPages){
  if(!page.locale||!page.whatsappMessage||page.sections.some(section=>!section.heading||section.paragraphs.some(p=>!p.trim()))||
    (page.informationKind==="faq"&&(page.faq?.length!==17||page.faq.some(item=>!item.question||!item.answer)))) {
    throw new Error(`Incomplete information page: ${page.path}`);
  }
}
