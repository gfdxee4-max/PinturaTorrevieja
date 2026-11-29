import type { ArchitecturePage, ArchitectureSection } from "@/config/architecture";
import { locales, type Locale } from "@/config/locales";
import { cityKeys, cityNames, cityServicePaths, type CityKey } from "@/config/city-service-paths";
import { coastalCityCopy } from "@/config/coastal-city-copy";
import { cityServiceCopy } from "@/config/city-service-copy";
import { moneyServiceCopy } from "@/config/money-service-copy";
import { structuralServiceCopy } from "@/config/structural-service-copy";
import { structuralRepairDetails } from "@/config/structural-repair-details";
import { frameCopy } from "@/config/frame-straightening-copy";
import { frameStraighteningPaths } from "@/config/frame-straightening-paths";
import { bodyRestorationCopy } from "@/config/body-restoration-copy";
import { underbodyCopy } from "@/config/underbody-copy";
import { paintFinishingCopy } from "@/config/paint-finishing-copy";
import { bodyPanelCopy } from "@/config/body-panel-locales";
import { bodyPanelPaths } from "@/config/body-panel-paths";
import { getBodyPanelName } from "@/config/body-panel-pages";
import { serviceTranslationPaths, translatedServiceKeys } from "@/config/service-translation-paths";
import { getLocalizedServicePath, localizedServicePages } from "@/config/localized-service-pages";
import { geoCoverageCopy } from "@/config/geo-coverage-i18n";
import { brandDirectoryPaths } from "@/config/brand-directory";
import { citiesHubPaths } from "@/config/geography-paths";
import { multibrandCopy } from "@/config/multibrand-i18n";
import { serviceTranslationCopy } from "@/config/service-translations";

const spanishNames = ["Reparación de carrocería", "Pintura de coches", "Reparación y pintura de paragolpes", "Taller de chapa y pintura", "Pintura completa", "Reparación de arañazos", "Pulido de carrocería", "Restauración de faros", "Pintura de puertas", "Pintura de capó", "Reparación y pintura de aletas"];

export function getCityServiceLinks(locale: Locale) {
  const links = translatedServiceKeys.map((key,index)=>{
    const href=serviceTranslationPaths[key][locale];
    const label=locale==="es" ? spanishNames[index] : localizedServicePages.find(p=>getLocalizedServicePath(p)===href)?.h1;
    if(!label) throw new Error(`Missing city service label: ${locale}/${key}`);
    return {href,label};
  });
  for(const key of ["insurance","wheels"] as const){const p=localizedServicePages.find(p=>p.locale===locale&&p.key===key);if(!p)throw new Error(`Missing service ${locale}/${key}`);links.push({href:getLocalizedServicePath(p),label:p.h1});}
  links.push({href:frameStraighteningPaths[locale],label:structuralServiceCopy[locale].frame[0]});
  for(const topic of ["roof","quarter","tailgate","sills","metal","underbody"] as const) links.push({href:bodyPanelPaths[topic][locale],label:getBodyPanelName(locale,topic)});
  if(links.length!==20||new Set(links.map(x=>x.href)).size!==20)throw new Error(`City service coverage incomplete: ${locale}`);
  return links;
}

export const cityProofSlugs: Record<CityKey,readonly string[]> = {
  "orihuela-costa":["reparacion-pintura-paragolpes-delantero-nissan-juke-torrevieja","reparacion-pintura-aleta-delantera-bmw-torrevieja"],
  "guardamar-del-segura":["tratamiento-anticorrosivo-proteccion-bajos-torrevieja","fiat-500-reparacion-puerta-aleta-estribo"],
  "ciudad-quesada":["polnaya-pokraska-bmw-e46-cabriolet-torrevieja","reparacion-pintura-aleta-trasera-tesla-model-3"],
  "la-mata":["reparacion-pintura-puerta-nissan-torrevieja","tratamiento-anticorrosivo-proteccion-bajos-torrevieja"],
  alicante:["restauracion-carroceria-danos-graves-torrevieja","polnaya-pokraska-bmw-e46-cabriolet-torrevieja"],
  elche:["fiat-500-reparacion-puerta-aleta-estribo","restauracion-carroceria-danos-graves-torrevieja"],
  "pilar-de-la-horadada":["reparacion-pintura-aleta-delantera-bmw-torrevieja","reparacion-pintura-puerta-nissan-torrevieja","reparacion-pintura-paragolpes-delantero-nissan-juke-torrevieja"],
  "san-pedro-del-pinatar":["tratamiento-anticorrosivo-proteccion-bajos-torrevieja","restauracion-carroceria-danos-graves-torrevieja"],
};

export function getCityServicePage(locale: Locale, city: CityKey): ArchitecturePage {
  const copy=cityServiceCopy[locale], name=cityNames[city], fill=(s:string)=>s.replaceAll("{city}",name);
  const m=moneyServiceCopy[locale],s=structuralServiceCopy[locale],d=structuralRepairDetails[locale],f=frameCopy[locale],r=bodyRestorationCopy[locale],u=underbodyCopy[locale],p=bodyPanelCopy[locale],fin=paintFinishingCopy[locale],geo=geoCoverageCopy[locale];
  const section=(heading:string,...paragraphs:string[]):ArchitectureSection=>({heading,paragraphs});
  if (city === "pilar-de-la-horadada" || city === "san-pedro-del-pinatar") {
    const isPilar = city === "pilar-de-la-horadada";
    const [heading, intro, question, answer] = coastalCityCopy[locale][isPilar ? 0 : 1];
    const t = serviceTranslationPaths;
    const services = getCityServiceLinks(locale);
    const withLinks = (content: ArchitectureSection, ...targets: string[]): ArchitectureSection => ({
      ...content, links: services.filter(({ href }) => targets.includes(href)),
    });
    const structural = withLinks(section(s.frame[0], s.frame[3], d.structure), frameStraighteningPaths[locale], t.body[locale]);
    const profiles = isPilar ? [
      withLinks(section(m.body[0], answer, d.panels), t.door[locale], t.wing[locale], t.bumper[locale]),
      withLinks(section(m.paint[0], m.paint[1]), t.paint[locale], t.fullPaint[locale]),
      structural,
    ] : [
      withLinks(section(s.welding[0], answer, s.welding[2], d.corrosion), bodyPanelPaths.metal[locale], bodyPanelPaths.sills[locale]),
      withLinks(section(u.heading, ...u.paragraphs), bodyPanelPaths.underbody[locale]),
      structural,
      withLinks(section(m.paint[0], m.paint[1]), t.paint[locale]),
    ];
    return {
      path: cityServicePaths[city][locale], locale, cityKey: city, serviceAreaName: name,
      serviceTopic: true, alternatePaths: cityServicePaths[city],
      title: `${heading} | PaintLab`, h1: heading, description: fill(intro),
      eyebrow: "PaintLab Torrevieja", lead: fill(intro), cta: geo.links[6], whatsappMessage: fill(copy.message),
      sections: [...profiles, section(copy.visit, fill(copy.answer), p.photos), section(geo.heading, geo.visit)],
      links: [{ href: citiesHubPaths[locale], label: geo.links[5] }],
      faq: [
        { question, answer },
        isPilar ? { question: m.paint[2], answer: m.paint[3] } : { question: p.replacementQuestion, answer: p.replacement },
        { question: p.costQuestion, answer: locale === "es" ? f.cost : serviceTranslationCopy[locale].cost },
        { question: fill(copy.question), answer: fill(copy.answer) },
      ],
    };
  }
  const profiles:Record<typeof city,ArchitectureSection[]>={
    alicante:[section(s.frame[0],s.frame[2],d.structure,f.process),section(m.body[0],d.panels),section(m.paint[0],m.paint[1])],
    elche:[section(s.frame[0],s.frame[3],d.structure),section(s.welding[0],s.welding[2],d.corrosion),section(p.topics.quarter.name,p.topics.quarter.repair,p.topics.sills.repair),section(m.paint[0],m.paint[1])],
    "orihuela-costa":[section(m.body[0],m.body[1]),section(m.bumper[0],m.bumper[1]),section(m.paint[0],m.paint[1],r.paint)],
    "guardamar-del-segura":[section(r.bodyHeading,r.body,d.corrosion),section(u.heading,...u.paragraphs),section(m.body[0],m.body[1],r.paint)],
    "ciudad-quesada":[section(m.paint[0],m.paint[1]),section(fin.polishHeading,fin.polish),section(fin.headlightsHeading,locale==="es"?"El pulido de faros trata la superficie exterior cuando su estado permite mejorar la transparencia. No repara humedad interna, grietas ni componentes del interior del faro.":fin.headlights),section(m.body[0],m.body[1])],
    "la-mata":[section(m.body[0],m.body[1],r.paint),section(m.paint[0],m.paint[1]),section(r.bodyHeading,d.corrosion,u.paragraphs[1])],
  };
  const priority=city==="alicante"?[frameStraighteningPaths[locale],serviceTranslationPaths.fullPaint[locale],bodyPanelPaths.quarter[locale]]:city==="elche"?[frameStraighteningPaths[locale],bodyPanelPaths.metal[locale],bodyPanelPaths.sills[locale]]:city==="guardamar-del-segura"?[bodyPanelPaths.metal[locale],bodyPanelPaths.underbody[locale],serviceTranslationPaths.body[locale]]:city==="ciudad-quesada"?[serviceTranslationPaths.fullPaint[locale],serviceTranslationPaths.polish[locale],serviceTranslationPaths.headlights[locale]]:city==="la-mata"?[serviceTranslationPaths.door[locale],serviceTranslationPaths.scratches[locale],bodyPanelPaths.underbody[locale]]:[serviceTranslationPaths.bumper[locale],serviceTranslationPaths.door[locale],serviceTranslationPaths.wing[locale]];
  const services=getCityServiceLinks(locale);
  const insuranceHref = localizedServicePages.find(page => page.locale === locale && page.key === "insurance");
  if (!insuranceHref) throw new Error(`Missing insurance page for ${locale}`);
  const citySectionTargets = city === "alicante" ? [
    [frameStraighteningPaths[locale], getLocalizedServicePath(insuranceHref)],
    [serviceTranslationPaths.body[locale], bodyPanelPaths.metal[locale]],
    [serviceTranslationPaths.fullPaint[locale]],
  ] : city === "elche" ? [
    [frameStraighteningPaths[locale], getLocalizedServicePath(insuranceHref)],
    [bodyPanelPaths.metal[locale]],
    [bodyPanelPaths.quarter[locale], bodyPanelPaths.sills[locale]],
    [serviceTranslationPaths.paint[locale], serviceTranslationPaths.fullPaint[locale]],
  ] : [];
  for (const [index, targets] of citySectionTargets.entries()) {
    profiles[city][index].links = services.filter(link => targets.includes(link.href));
  }
  const profileFaq=city==="alicante"?{question:f.questions[1],answer:s.frame[3]}:city==="elche"?{question:p.replacementQuestion,answer:p.replacement}:city==="guardamar-del-segura"?{question:p.protectionQuestion,answer:p.protection}:city==="ciudad-quesada"?{question:m.paint[2],answer:m.paint[3]}:city==="la-mata"?{question:p.topics.sills.question,answer:p.topics.sills.answer}:{question:m.bumper[2],answer:m.bumper[3]};
  const cost=city==="alicante"||city==="elche"?f.cost:locale==="es"?"El presupuesto depende de las piezas afectadas, la profundidad del daño, el estado del metal y del recubrimiento, la preparación y el acabado acordado. Las fotografías sirven para orientar; el alcance y el precio definitivos se confirman tras inspeccionar el coche.":serviceTranslationCopy[locale].cost;
  return {
    path:cityServicePaths[city][locale],locale,cityKey:city,serviceAreaName:name,serviceTopic:true,alternatePaths:cityServicePaths[city],
    h1:fill(copy.heading),title:`${fill(copy.heading)} | PaintLab Torrevieja`,description:fill(copy.intro),
    eyebrow:"PaintLab Torrevieja",lead:fill(copy.intro),cta:geo.links[6],whatsappMessage:fill(copy.message),
    sections:[section(geo.workshop,copy.focus[cityKeys.indexOf(city)]),...profiles[city],...(city==="alicante"||city==="elche"?[]:[section(s.frame[0],s.frame[3],d.structure)]),section(copy.visit,fill(copy.answer),p.photos),section(p.costQuestion,cost),section(geo.heading,geo.visit)],
    links:[...priority.map(href=>services.find(p=>p.href===href)!),{href:citiesHubPaths[locale],label:geo.links[5]},{href:brandDirectoryPaths[locale],label:multibrandCopy[locale].heading}],
    faq:[{question:fill(copy.question),answer:fill(copy.answer)},profileFaq,{question:p.costQuestion,answer:cost},{question:p.photosQuestion,answer:p.photos}],
  };
}
export const cityServicePages=cityKeys.flatMap(city=>locales.map(locale=>getCityServicePage(locale,city)));
