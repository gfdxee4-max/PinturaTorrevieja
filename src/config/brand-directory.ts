import type { ArchitecturePage } from "@/config/architecture";
import { locales, type Locale } from "@/config/locales";
import { multibrandCopy } from "@/config/multibrand-i18n";
import { geoCoverageCopy } from "@/config/geo-coverage-i18n";
import { bodyPanelCopy } from "@/config/body-panel-locales";
import { bodyPanelPaths } from "@/config/body-panel-paths";
import { serviceTranslationPaths } from "@/config/service-translation-paths";
import { getFrameStraighteningPath } from "@/config/frame-straightening-paths";
import { frameCopy } from "@/config/frame-straightening-copy";
import { projects, getProjectsNewestFirst } from "@/data/projects";
import { citiesHubPaths } from "@/config/geography-paths";
import { serviceTranslationCopy } from "@/config/service-translations";
import { brandRepairCopy } from "@/config/brand-repair-copy";
import { structuralServiceCopy } from "@/config/structural-service-copy";

export const directoryBrands = ["BMW", "Mercedes-Benz", "Audi", "Volkswagen", "Porsche", "Opel", "MINI", "smart", "Toyota", "Lexus", "Nissan", "Mazda", "Honda", "Mitsubishi", "Suzuki", "Subaru", "Infiniti", "Renault", "Peugeot", "Citroën", "DS Automobiles", "Alpine", "SEAT", "CUPRA", "Fiat", "Alfa Romeo", "Lancia", "Maserati", "Ferrari", "Lamborghini", "Abarth", "Jaguar", "Land Rover", "Range Rover", "Bentley", "Rolls-Royce", "Aston Martin", "MG", "Volvo", "Polestar", "Saab", "Hyundai", "Kia", "Genesis", "SsangYong / KGM", "Tesla", "Ford", "Chevrolet", "Jeep", "Dodge", "Chrysler", "Cadillac", "Škoda", "Dacia", "BYD", "OMODA", "JAECOO", "Lynk & Co", "XPENG", "Maxus", "Chery", "Geely"] as const;
export const brandAliases: Record<string, readonly string[]> = { Volkswagen: ["VW"], "Mercedes-Benz": ["Mercedes"], "Škoda": ["Skoda"], "Citroën": ["Citroen"], "SsangYong / KGM": ["SsangYong", "KGM"] };
export const brandDirectoryPaths = Object.fromEntries(locales.map(locale => [locale, locale === "es" ? "/marcas" : `/${locale}/marcas`])) as Record<Locale, string>;
export const verifiedBrandProjects = getProjectsNewestFirst(projects).filter(p => /^(BMW|Mercedes|Nissan|Tesla|Fiat)/.test(p.vehicle));

export const brandDirectoryLimits: Record<Locale, string> = {
  es: "Somos un taller independiente de carrocería y pintura, no un servicio oficial de las marcas. El listado no acredita experiencia con cada modelo. Revisamos daños, material y viabilidad antes de acordar trabajos; no incluye diagnóstico mecánico, baterías ni sistemas de alta tensión.",
  en: "We are an independent body and paint workshop, not a manufacturer-authorised repairer. This list does not document experience with every model. Damage, material and repair feasibility are assessed before work is agreed; mechanical diagnostics, batteries and high-voltage systems are not included.",
  ru: "Мы независимая кузовная и малярная мастерская, а не официальный сервис производителей. Перечень не подтверждает опыт ремонта каждой модели. Повреждения, материал и возможность ремонта проверяем до согласования работ; механическая диагностика, батареи и высоковольтные системы сюда не входят.",
  uk: "Ми незалежна кузовна й малярна майстерня, а не офіційний сервіс виробників. Перелік не підтверджує досвід ремонту кожної моделі. Пошкодження, матеріал і можливість ремонту перевіряємо до погодження робіт; механічна діагностика, батареї та високовольтні системи сюди не входять.",
  de: "Wir sind eine unabhängige Karosserie- und Lackierwerkstatt, kein autorisierter Herstellerbetrieb. Die Liste belegt keine Erfahrung mit jedem Modell. Schäden, Material und Reparierbarkeit werden vor einer Vereinbarung geprüft; mechanische Diagnose, Batterien und Hochvoltsysteme gehören nicht dazu.",
  fr: "Nous sommes un atelier indépendant de carrosserie et peinture, pas un réparateur agréé par les constructeurs. Cette liste ne prouve pas une expérience sur chaque modèle. Dommages, matériau et faisabilité sont examinés avant accord ; diagnostic mécanique, batteries et systèmes haute tension sont exclus.",
  pl: "Jesteśmy niezależnym warsztatem blacharsko-lakierniczym, nie autoryzowanym serwisem producentów. Lista nie potwierdza doświadczenia z każdym modelem. Uszkodzenia, materiał i możliwość naprawy oceniamy przed uzgodnieniem prac; diagnostyka mechaniczna, akumulatory i układy wysokiego napięcia nie są objęte ofertą.",
  nl: "Wij zijn een onafhankelijk carrosserie- en spuitbedrijf, geen erkend merkhersteller. Deze lijst bewijst geen ervaring met ieder model. Schade, materiaal en herstelbaarheid worden vóór een afspraak beoordeeld; mechanische diagnose, accu's en hoogspanningssystemen vallen hier niet onder.",
  it: "Siamo una carrozzeria indipendente, non un riparatore autorizzato dalle case. L’elenco non documenta esperienza con ogni modello. Danni, materiale e fattibilità si valutano prima dell’accordo; diagnosi meccanica, batterie e sistemi ad alta tensione sono esclusi.",
  nb: "Vi er et uavhengig karosseri- og lakkverksted, ikke et autorisert merkeverksted. Listen dokumenterer ikke erfaring med hver modell. Skader, materiale og reparasjonsmulighet vurderes før avtale; mekanisk diagnose, batterier og høyspenningssystemer omfattes ikke.",
  fi: "Olemme riippumaton kori- ja maalauskorjaamo, emme valmistajien valtuuttama merkkikorjaamo. Luettelo ei osoita kokemusta jokaisesta mallista. Vauriot, materiaali ja korjattavuus arvioidaan ennen sopimista; mekaaninen diagnostiikka, akut ja suurjännitejärjestelmät eivät kuulu palveluun.",
  da: "Vi er et uafhængigt karrosseri- og lakværksted, ikke et autoriseret mærkeværksted. Listen dokumenterer ikke erfaring med hver model. Skader, materiale og reparationsmulighed vurderes før aftale; mekanisk diagnose, batterier og højspændingssystemer er ikke omfattet.",
  sv: "Vi är en oberoende karosseri- och lackverkstad, inte en auktoriserad märkesverkstad. Listan dokumenterar inte erfarenhet av varje modell. Skador, material och reparationsmöjlighet bedöms före överenskommelse; mekanisk diagnos, batterier och högvoltssystem ingår inte.",
  sk: "Sme nezávislá klampiarska a lakovacia dielňa, nie autorizovaný servis výrobcov. Zoznam nepotvrdzuje skúsenosti s každým modelom. Poškodenie, materiál a opraviteľnosť posudzujeme pred dohodou; mechanická diagnostika, batérie a vysokonapäťové systémy nie sú súčasťou služby.",
  hu: "Független karosszériajavító és fényező műhely vagyunk, nem gyártói márkaszerviz. A lista nem igazol tapasztalatot minden modellel. A sérülést, anyagot és javíthatóságot a megállapodás előtt felmérjük; mechanikai diagnosztika, akkumulátorok és nagyfeszültségű rendszerek nem tartoznak ide.",
  bg: "Ние сме независим тенекеджийски и бояджийски сервиз, а не оторизиран сервиз на производителите. Списъкът не доказва опит с всеки модел. Щетите, материалът и ремонтопригодността се оценяват преди уговорка; механична диагностика, батерии и високоволтови системи не са включени.",
  pt: "Somos uma oficina independente de chapa e pintura, não um reparador autorizado pelos fabricantes. A lista não comprova experiência com cada modelo. Danos, material e viabilidade são avaliados antes do acordo; diagnóstico mecânico, baterias e sistemas de alta tensão estão excluídos.",
  el: "Είμαστε ανεξάρτητο φανοποιείο και βαφείο, όχι εξουσιοδοτημένο συνεργείο κατασκευαστών. Ο κατάλογος δεν τεκμηριώνει εμπειρία με κάθε μοντέλο. Ζημιές, υλικό και δυνατότητα επισκευής εξετάζονται πριν τη συμφωνία· μηχανική διάγνωση, μπαταρίες και συστήματα υψηλής τάσης δεν περιλαμβάνονται.",
  cs: "Jsme nezávislá klempířská a lakýrnická dílna, nikoli autorizovaný servis výrobců. Seznam nedokládá zkušenost s každým modelem. Poškození, materiál a opravitelnost posuzujeme před dohodou; mechanická diagnostika, baterie a vysokonapěťové systémy nejsou součástí služby.",
};

export function getBrandDirectoryPage(locale: Locale): ArchitecturePage {
  const copy = multibrandCopy[locale], geo = geoCoverageCopy[locale], c = bodyPanelCopy[locale];
  const [inspection, estimate] = brandRepairCopy[locale];
  const fullPaintLabel = locale === "es" ? "Pintura completa del coche" : serviceTranslationCopy[locale].services.fullPaint?.name;
  if (!fullPaintLabel) throw new Error(`Missing full respray label: ${locale}`);
  return {
    path: brandDirectoryPaths[locale], locale, brandDirectory: true, alternatePaths: brandDirectoryPaths,
    title: `${copy.heading} | PaintLab Torrevieja`, description: copy.intro, h1: copy.heading,
    eyebrow: "PaintLab Torrevieja", lead: copy.intro, cta: geo.links[6],
    whatsappMessage: locale === "es" ? "Hola PaintLab. Quiero una valoración de carrocería y pintura. Puedo enviar fotos e indicar la marca y el modelo." : serviceTranslationCopy[locale].message.replace("{service}", copy.heading),
    sections: [
      { heading: geo.workshop, paragraphs: [brandDirectoryLimits[locale]] },
      { heading: c.inspection, paragraphs: [c.replacement, inspection], links: [{ href: getFrameStraighteningPath(locale), label: structuralServiceCopy[locale].frame[0] }, { href: bodyPanelPaths.metal[locale], label: c.names[0] }, { href: bodyPanelPaths.underbody[locale], label: c.names[1] }] },
      { heading: c.costQuestion, paragraphs: [frameCopy[locale].cost, estimate], links: [{ href: serviceTranslationPaths.fullPaint[locale], label: fullPaintLabel }] },
      { heading: geo.heading, paragraphs: [frameCopy[locale].geo], links: [{ href: citiesHubPaths[locale], label: geo.links[5] }] },
    ],
    links: [{ href: serviceTranslationPaths.body[locale], label: geo.links[1] }, { href: serviceTranslationPaths.paint[locale], label: geo.links[2] }, { href: locale === "es" ? "/servicios" : `/${locale}/servicios`, label: geo.links[0] }],
  };
}
