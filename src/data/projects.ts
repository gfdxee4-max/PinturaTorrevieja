import type { Locale } from "@/config/i18n";
import { bodyRestorationProject } from "@/data/body-restoration-project";
import { fiat500Project } from "@/data/fiat-500-project";
import { bmwE46Project } from "@/data/bmw-e46-project";
import { mercedesVClassProject } from "@/data/mercedes-v-class-project";
import { nissanJukeProject } from "@/data/nissan-juke-project";
import { underbodyProject } from "@/data/underbody-project";
import { nissanDoorProject } from "@/data/nissan-door-project";
import { bmwWingProject } from "@/data/bmw-wing-project";
import { bmwWheelsProject } from "@/data/bmw-wheels-project";
import { touranProject } from "@/data/touran-project";
import { bmwX5BumperProject } from "@/data/bmw-x5-bumper-project";
import { assertProjectTranslations } from "@/data/project-translation-validation";

type LocalizedText = Record<Locale, string>;
type LocalizedList = Record<Locale, readonly string[]>;

export type ProjectLink = {
  href: string;
  label: string;
};

export type ProjectComparison = {
  id: string;
  title: LocalizedText;
  showTitle?: boolean;
  beforeImage: string;
  afterImage: string;
  altBefore: LocalizedText;
  altAfter: LocalizedText;
  beforeImageWidth: number;
  beforeImageHeight: number;
  afterImageWidth: number;
  afterImageHeight: number;
};

export type ProjectDetailSection = {
  id: string;
  title: LocalizedText;
  text: LocalizedText;
  items?: LocalizedList;
  links?: Partial<Record<Locale, readonly ProjectLink[]>>;
};

type ProjectBase = {
  video?: { id: string; title: LocalizedText; playLabel: LocalizedText; uploadDate?: string; duration?: string; thumbnailUrl?: string; privacyEnhanced?: boolean; watchLabel?: LocalizedText };
  whatsappMessage?: LocalizedText;
  detailLayout?: "story";
  cardDetails?: boolean;
  cardMedia?: "after";
  gallery?: readonly ProjectGalleryImage[];
  galleryTitle?: LocalizedText;
  comparisonTitle?: LocalizedText;
  comparisonLayout?: "portrait";
  comparisons?: readonly ProjectComparison[];
  detailSections?: readonly ProjectDetailSection[];
  slug: string;
  vehicle: string;
  title: LocalizedText;
  headline: LocalizedText;
  category: LocalizedText;
  afterImage: string;
  afterImageWidth: number;
  afterImageHeight: number;
  shortDescription: LocalizedText;
  fullDescription: LocalizedList;
  services: LocalizedList;
  publishedAt: string;
  // Monotonically increasing publication sequence, independent of the locale and slug.
  publishedOrder: number;
  altAfter: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  location?: string;
  highlight?: LocalizedText;
  ctaText?: Partial<Record<Locale, string>>;
  relatedServicesTitle?: Partial<Record<Locale, string>>;
  relatedLinks?: Partial<Record<Locale, readonly ProjectLink[]>>;
  beforeObjectPosition?: string;
  afterObjectPosition?: string;
  beforeImageClassName?: string;
  afterImageClassName?: string;
  imageQuality?: number;
};

export type ProjectGalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: LocalizedText;
};

export type Project = ProjectBase & (
  | {
      mediaKind?: "comparison";
      beforeImage: string;
      beforeImageWidth: number;
      beforeImageHeight: number;
      altBefore: LocalizedText;
    }
  | {
      mediaKind: "gallery";
      gallery: readonly ProjectGalleryImage[];
      galleryTitle: LocalizedText;
    }
);

export const projects: readonly Project[] = [
  bodyRestorationProject,
  {
    slug: "reparacion-aleta-delantera-nissan-qashqai",
    vehicle: "Nissan Qashqai",
    title: {
      es: "Reparación y pintura de la aleta delantera",
      en: "Front wing repair and painting",
      ru: "Ремонт и покраска переднего крыла",
      uk: "Ремонт і фарбування переднього крила",
      de: "Reparatur und Lackierung des vorderen Kotflügels",
      fr: "Réparation et peinture de l’aile avant",
      pl: "Naprawa i lakierowanie przedniego błotnika",
      nl: "Reparatie en spuitwerk van het voorspatbord",
      it: "Riparazione e verniciatura del parafango anteriore",
      nb: "Reparasjon og lakkering av forskjermen",
      fi: "Etulokasuojan korjaus ja maalaus",
      da: "Reparation og lakering af forskærmen",
      sv: "Reparation och lackering av framskärmen",
      sk: "Oprava a lakovanie predného blatníka",
      hu: "Az első sárvédő javítása és fényezése",
      bg: "Ремонт и боядисване на предния калник",
      pt: "Reparação e pintura do guarda-lamas dianteiro",
      el: "Επισκευή και βαφή μπροστινού φτερού",
      cs: "Oprava a lakování předního blatníku",
    },
    headline: {
      es: "Reparación y pintura de aleta delantera Nissan Qashqai",
      en: "Nissan Qashqai front wing repair and painting",
      ru: "Ремонт и покраска переднего крыла Nissan Qashqai",
      uk: "Ремонт і фарбування переднього крила Nissan Qashqai",
      de: "Reparatur und Lackierung des vorderen Kotflügels am Nissan Qashqai",
      fr: "Réparation et peinture de l’aile avant d’un Nissan Qashqai",
      pl: "Naprawa i lakierowanie przedniego błotnika Nissan Qashqai",
      nl: "Reparatie en spuitwerk van het voorspatbord van een Nissan Qashqai",
      it: "Riparazione e verniciatura del parafango anteriore Nissan Qashqai",
      nb: "Reparasjon og lakkering av forskjermen på Nissan Qashqai",
      fi: "Nissan Qashqain etulokasuojan korjaus ja maalaus",
      da: "Reparation og lakering af forskærmen på Nissan Qashqai",
      sv: "Reparation och lackering av framskärmen på Nissan Qashqai",
      sk: "Oprava a lakovanie predného blatníka Nissan Qashqai",
      hu: "Nissan Qashqai első sárvédőjének javítása és fényezése",
      bg: "Ремонт и боядисване на предния калник на Nissan Qashqai",
      pt: "Reparação e pintura do guarda-lamas dianteiro Nissan Qashqai",
      el: "Επισκευή και βαφή μπροστινού φτερού Nissan Qashqai",
      cs: "Oprava a lakování předního blatníku Nissan Qashqai",
    },
    category: {
      es: "Chapa y pintura",
      en: "Body repair and painting",
      ru: "Кузовной ремонт и покраска",
      uk: "Кузовний ремонт і фарбування",
      de: "Karosseriereparatur und Lackierung",
      fr: "Carrosserie et peinture",
      pl: "Naprawa blacharska i lakierowanie",
      nl: "Schadeherstel en spuitwerk",
      it: "Carrozzeria e verniciatura",
      nb: "Karosserireparasjon og lakkering",
      fi: "Korikorjaus ja maalaus",
      da: "Karrosserireparation og lakering",
      sv: "Karosserireparation och lackering",
      sk: "Oprava karosérie a lakovanie",
      hu: "Karosszériajavítás és fényezés",
      bg: "Каросериен ремонт и боядисване",
      pt: "Reparação de carroçaria e pintura",
      el: "Επισκευή αμαξώματος και βαφή",
      cs: "Oprava karoserie a lakování",
    },
    beforeImage: "/images/projects/nissan-qashqai/before-enhanced.webp",
    afterImage: "/images/projects/nissan-qashqai/after-face-blurred-2880.webp",
    beforeImageWidth: 2048,
    beforeImageHeight: 1152,
    afterImageWidth: 2879,
    afterImageHeight: 1620,
    shortDescription: {
      es: "Reparación de daños y arañazos, preparación de la superficie y pintura de la aleta delantera izquierda.",
      en: "Damage and scratch repair, surface preparation and painting of the left front wing.",
      ru: "Ремонт повреждений и царапин, подготовка поверхности и покраска переднего левого крыла.",
      uk: "Ремонт пошкоджень і подряпин, підготовка поверхні та фарбування переднього лівого крила.",
      de: "Reparatur von Schäden und Kratzern, Oberflächenvorbereitung und Lackierung des linken vorderen Kotflügels.",
      fr: "Réparation des dommages et rayures, préparation de la surface et peinture de l’aile avant gauche.",
      pl: "Naprawa uszkodzeń i zarysowań, przygotowanie powierzchni oraz lakierowanie lewego przedniego błotnika.",
      nl: "Herstel van schade en krassen, voorbereiding van het oppervlak en spuitwerk van het linker voorspatbord.",
      it: "Riparazione di danni e graffi, preparazione della superficie e verniciatura del parafango anteriore sinistro.",
      nb: "Reparasjon av skader og riper, klargjøring av overflaten og lakkering av venstre forskjerm.",
      fi: "Vaurioiden ja naarmujen korjaus, pinnan valmistelu ja vasemman etulokasuojan maalaus.",
      da: "Reparation af skader og ridser, klargøring af overfladen og lakering af venstre forskærm.",
      sv: "Reparation av skador och repor, förberedelse av ytan och lackering av vänster framskärm.",
      sk: "Oprava poškodení a škrabancov, príprava povrchu a lakovanie ľavého predného blatníka.",
      hu: "Sérülések és karcolások javítása, felület-előkészítés és a bal első sárvédő fényezése.",
      bg: "Ремонт на повреди и драскотини, подготовка на повърхността и боядисване на левия преден калник.",
      pt: "Reparação de danos e riscos, preparação da superfície e pintura do guarda-lamas dianteiro esquerdo.",
      el: "Επισκευή ζημιών και γρατζουνιών, προετοιμασία επιφάνειας και βαφή του αριστερού μπροστινού φτερού.",
      cs: "Oprava poškození a škrábanců, příprava povrchu a lakování levého předního blatníku.",
    },
    fullDescription: {
      es: [
        "La aleta delantera izquierda presentaba daños y arañazos visibles alrededor del arco de la rueda.",
        "Se reparó la zona dañada, se preparó la superficie, se ajustó el tono y se pintó la aleta delantera.",
        "La terminación recupera una superficie uniforme y una integración visual coherente con el resto del vehículo.",
      ],
      en: [
        "The left front wing had visible damage and scratches around the wheel arch.",
        "The damaged area was repaired, the surface prepared, the shade matched and the front wing painted.",
        "The finish restores an even surface and a consistent appearance with the rest of the vehicle.",
      ],
      ru: [
        "На переднем левом крыле были заметные повреждения и царапины в зоне колёсной арки.",
        "Повреждённую область отремонтировали, подготовили поверхность, подобрали оттенок и покрасили переднее крыло.",
        "Финишная обработка вернула ровную поверхность и цельный внешний вид автомобиля.",
      ],
      uk: [
        "На передньому лівому крилі були помітні пошкодження та подряпини біля колісної арки.",
        "Пошкоджену ділянку відремонтували, підготували поверхню, підібрали відтінок і пофарбували переднє крило.",
        "Фінішна обробка повернула рівну поверхню та цілісний вигляд автомобіля.",
      ],
      de: [
        "Der linke vordere Kotflügel wies sichtbare Schäden und Kratzer am Radlauf auf.",
        "Der beschädigte Bereich wurde repariert, die Oberfläche vorbereitet, der Farbton angepasst und der Kotflügel lackiert.",
        "Die Endbearbeitung sorgt wieder für eine gleichmäßige Oberfläche und ein stimmiges Gesamtbild.",
      ],
      fr: [
        "L’aile avant gauche présentait des dommages et des rayures visibles autour du passage de roue.",
        "La zone endommagée a été réparée, la surface préparée, la teinte ajustée et l’aile avant peinte.",
        "La finition restitue une surface uniforme et un aspect cohérent avec le reste du véhicule.",
      ],
      pl: [
        "Na lewym przednim błotniku widoczne były uszkodzenia i zarysowania wokół nadkola.",
        "Uszkodzony obszar naprawiono, przygotowano powierzchnię, dobrano odcień i polakierowano błotnik.",
        "Obróbka końcowa przywróciła równą powierzchnię i spójny wygląd samochodu.",
      ],
      nl: [
        "Het linker voorspatbord had zichtbare schade en krassen rond de wielkast.",
        "De beschadigde zone is hersteld, het oppervlak voorbereid, de tint afgestemd en het voorspatbord gespoten.",
        "De afwerking herstelt een egaal oppervlak en een samenhangend uiterlijk.",
      ],
      it: [
        "Il parafango anteriore sinistro presentava danni e graffi visibili intorno al passaruota.",
        "La zona danneggiata è stata riparata, la superficie preparata, la tonalità abbinata e il parafango verniciato.",
        "La finitura restituisce una superficie uniforme e un aspetto coerente con il resto dell’auto.",
      ],
      nb: [
        "Venstre forskjerm hadde synlige skader og riper rundt hjulbuen.",
        "Det skadde området ble reparert, overflaten klargjort, fargetonen tilpasset og forskjermen lakkert.",
        "Sluttbehandlingen gir en jevn overflate og et helhetlig uttrykk.",
      ],
      fi: [
        "Vasemmassa etulokasuojassa oli näkyviä vaurioita ja naarmuja pyöränkaaren ympärillä.",
        "Vaurioitunut alue korjattiin, pinta valmisteltiin, sävy sovitettiin ja etulokasuoja maalattiin.",
        "Viimeistely palautti tasaisen pinnan ja yhtenäisen ulkoasun.",
      ],
      da: [
        "Venstre forskærm havde synlige skader og ridser omkring hjulkassen.",
        "Det beskadigede område blev repareret, overfladen klargjort, farvetonen tilpasset og forskærmen lakeret.",
        "Slutbehandlingen giver igen en jævn overflade og et ensartet udtryk.",
      ],
      sv: [
        "Vänster framskärm hade synliga skador och repor runt hjulhuset.",
        "Det skadade området reparerades, ytan förbereddes, kulören anpassades och framskärmen lackerades.",
        "Slutbehandlingen återställde en jämn yta och ett enhetligt utseende.",
      ],
      sk: [
        "Ľavý predný blatník mal viditeľné poškodenia a škrabance okolo lemu kolesa.",
        "Poškodená časť sa opravila, povrch sa pripravil, odtieň sa prispôsobil a blatník sa nalakoval.",
        "Záverečná úprava obnovila rovný povrch a jednotný vzhľad vozidla.",
      ],
      hu: [
        "A bal első sárvédőn látható sérülések és karcolások voltak a kerékív körül.",
        "A sérült részt kijavítottuk, a felületet előkészítettük, az árnyalatot egyeztettük és a sárvédőt lefényeztük.",
        "A befejező kezelés egyenletes felületet és egységes megjelenést adott vissza.",
      ],
      bg: [
        "Левият преден калник имаше видими повреди и драскотини около арката на колелото.",
        "Повредената зона беше ремонтирана, повърхността подготвена, нюансът съобразен и калникът боядисан.",
        "Финалната обработка възстанови равната повърхност и цялостния вид на автомобила.",
      ],
      pt: [
        "O guarda-lamas dianteiro esquerdo apresentava danos e riscos visíveis junto à cava da roda.",
        "A zona danificada foi reparada, a superfície preparada, a tonalidade ajustada e o guarda-lamas pintado.",
        "O acabamento devolveu uma superfície uniforme e um aspeto coerente com o resto do veículo.",
      ],
      el: [
        "Το αριστερό μπροστινό φτερό είχε εμφανείς ζημιές και γρατζουνιές γύρω από τον θόλο του τροχού.",
        "Η κατεστραμμένη περιοχή επισκευάστηκε, η επιφάνεια προετοιμάστηκε, η απόχρωση προσαρμόστηκε και το φτερό βάφτηκε.",
        "Η τελική επεξεργασία αποκατέστησε ομοιόμορφη επιφάνεια και ενιαία εμφάνιση.",
      ],
      cs: [
        "Levý přední blatník měl viditelná poškození a škrábance kolem lemu kola.",
        "Poškozené místo bylo opraveno, povrch připraven, odstín sladěn a blatník nalakován.",
        "Závěrečná úprava obnovila rovný povrch a jednotný vzhled vozu.",
      ],
    },
    services: {
      es: ["Reparación de daños y arañazos", "Preparación de la superficie", "Pintura de la aleta delantera", "Ajuste del tono", "Acabado final"],
      en: ["Damage and scratch repair", "Surface preparation", "Front wing painting", "Shade matching", "Final finishing"],
      ru: ["Ремонт повреждений и царапин", "Подготовка поверхности", "Покраска переднего крыла", "Подбор оттенка", "Финишная обработка"],
      uk: ["Ремонт пошкоджень і подряпин", "Підготовка поверхні", "Фарбування переднього крила", "Підбір відтінку", "Фінішна обробка"],
      de: ["Reparatur von Schäden und Kratzern", "Oberflächenvorbereitung", "Lackierung des vorderen Kotflügels", "Farbtonanpassung", "Endbearbeitung"],
      fr: ["Réparation des dommages et rayures", "Préparation de la surface", "Peinture de l’aile avant", "Ajustement de la teinte", "Finition"],
      pl: ["Naprawa uszkodzeń i zarysowań", "Przygotowanie powierzchni", "Lakierowanie przedniego błotnika", "Dobór odcienia", "Obróbka końcowa"],
      nl: ["Herstel van schade en krassen", "Voorbereiding van het oppervlak", "Spuitwerk van het voorspatbord", "Kleurafstemming", "Eindafwerking"],
      it: ["Riparazione di danni e graffi", "Preparazione della superficie", "Verniciatura del parafango anteriore", "Abbinamento della tonalità", "Finitura finale"],
      nb: ["Reparasjon av skader og riper", "Klargjøring av overflaten", "Lakkering av forskjermen", "Tilpasning av fargetonen", "Sluttbehandling"],
      fi: ["Vaurioiden ja naarmujen korjaus", "Pinnan valmistelu", "Etulokasuojan maalaus", "Sävyn sovitus", "Viimeistely"],
      da: ["Reparation af skader og ridser", "Klargøring af overfladen", "Lakering af forskærmen", "Tilpasning af farvetonen", "Slutbehandling"],
      sv: ["Reparation av skador och repor", "Förberedelse av ytan", "Lackering av framskärmen", "Kulöranpassning", "Slutbehandling"],
      sk: ["Oprava poškodení a škrabancov", "Príprava povrchu", "Lakovanie predného blatníka", "Prispôsobenie odtieňa", "Záverečná úprava"],
      hu: ["Sérülések és karcolások javítása", "Felület-előkészítés", "Az első sárvédő fényezése", "Árnyalategyeztetés", "Befejező kezelés"],
      bg: ["Ремонт на повреди и драскотини", "Подготовка на повърхността", "Боядисване на предния калник", "Съобразяване на нюанса", "Финална обработка"],
      pt: ["Reparação de danos e riscos", "Preparação da superfície", "Pintura do guarda-lamas dianteiro", "Ajuste da tonalidade", "Acabamento final"],
      el: ["Επισκευή ζημιών και γρατζουνιών", "Προετοιμασία επιφάνειας", "Βαφή μπροστινού φτερού", "Προσαρμογή απόχρωσης", "Τελική επεξεργασία"],
      cs: ["Oprava poškození a škrábanců", "Příprava povrchu", "Lakování předního blatníku", "Sladění odstínu", "Závěrečná úprava"],
    },
    publishedAt: "2026-07-18T00:00:00.000Z",
    publishedOrder: 1,
    altBefore: {
      es: "Aleta delantera Nissan Qashqai antes de la reparación",
      en: "Nissan Qashqai front wing before repair",
      ru: "Переднее крыло Nissan Qashqai до ремонта",
      uk: "Переднє крило Nissan Qashqai до ремонту",
      de: "Vorderer Kotflügel des Nissan Qashqai vor der Reparatur",
      fr: "Aile avant du Nissan Qashqai avant réparation",
      pl: "Przedni błotnik Nissan Qashqai przed naprawą",
      nl: "Voorspatbord van de Nissan Qashqai vóór de reparatie",
      it: "Parafango anteriore Nissan Qashqai prima della riparazione",
      nb: "Nissan Qashqai-forskjerm før reparasjon",
      fi: "Nissan Qashqain etulokasuoja ennen korjausta",
      da: "Nissan Qashqai-forskærm før reparation",
      sv: "Nissan Qashqais framskärm före reparation",
      sk: "Predný blatník Nissan Qashqai pred opravou",
      hu: "A Nissan Qashqai első sárvédője javítás előtt",
      bg: "Предният калник на Nissan Qashqai преди ремонта",
      pt: "Guarda-lamas dianteiro Nissan Qashqai antes da reparação",
      el: "Μπροστινό φτερό Nissan Qashqai πριν από την επισκευή",
      cs: "Přední blatník Nissan Qashqai před opravou",
    },
    altAfter: {
      es: "Aleta delantera Nissan Qashqai después de la reparación",
      en: "Nissan Qashqai front wing after repair",
      ru: "Переднее крыло Nissan Qashqai после ремонта",
      uk: "Переднє крило Nissan Qashqai після ремонту",
      de: "Vorderer Kotflügel des Nissan Qashqai nach der Reparatur",
      fr: "Aile avant du Nissan Qashqai après réparation",
      pl: "Przedni błotnik Nissan Qashqai po naprawie",
      nl: "Voorspatbord van de Nissan Qashqai na de reparatie",
      it: "Parafango anteriore Nissan Qashqai dopo la riparazione",
      nb: "Nissan Qashqai-forskjerm etter reparasjon",
      fi: "Nissan Qashqain etulokasuoja korjauksen jälkeen",
      da: "Nissan Qashqai-forskærm efter reparation",
      sv: "Nissan Qashqais framskärm efter reparation",
      sk: "Predný blatník Nissan Qashqai po oprave",
      hu: "A Nissan Qashqai első sárvédője javítás után",
      bg: "Предният калник на Nissan Qashqai след ремонта",
      pt: "Guarda-lamas dianteiro Nissan Qashqai depois da reparação",
      el: "Μπροστινό φτερό Nissan Qashqai μετά την επισκευή",
      cs: "Přední blatník Nissan Qashqai po opravě",
    },
    seoTitle: {
      es: "Reparación y pintura de aleta Nissan Qashqai | Antes y después",
      en: "Nissan Qashqai front wing repair | Before and after",
      ru: "Ремонт и покраска крыла Nissan Qashqai | До и после",
      uk: "Ремонт і фарбування крила Nissan Qashqai | До і після",
      de: "Nissan Qashqai Kotflügel reparieren und lackieren | Vorher und nachher",
      fr: "Réparation et peinture d’aile Nissan Qashqai | Avant et après",
      pl: "Naprawa i lakierowanie błotnika Nissan Qashqai | Przed i po",
      nl: "Nissan Qashqai voorspatbord herstellen | Voor en na",
      it: "Riparazione parafango Nissan Qashqai | Prima e dopo",
      nb: "Reparasjon av Nissan Qashqai-forskjerm | Før og etter",
      fi: "Nissan Qashqain etulokasuojan korjaus | Ennen ja jälkeen",
      da: "Reparation af Nissan Qashqai-forskærm | Før og efter",
      sv: "Reparation av Nissan Qashqai-framskärm | Före och efter",
      sk: "Oprava blatníka Nissan Qashqai | Pred a po",
      hu: "Nissan Qashqai sárvédőjavítás | Előtte és utána",
      bg: "Ремонт на калник Nissan Qashqai | Преди и след",
      pt: "Reparação do guarda-lamas Nissan Qashqai | Antes e depois",
      el: "Επισκευή φτερού Nissan Qashqai | Πριν και μετά",
      cs: "Oprava blatníku Nissan Qashqai | Před a po",
    },
    seoDescription: {
      es: "Resultado real antes y después de la reparación y pintura de la aleta delantera de un Nissan Qashqai.",
      en: "A real before-and-after result from repairing and painting the front wing of a Nissan Qashqai.",
      ru: "Реальный результат до и после ремонта и покраски переднего крыла Nissan Qashqai.",
      uk: "Реальний результат до і після ремонту та фарбування переднього крила Nissan Qashqai.",
      de: "Echtes Vorher-Nachher-Ergebnis der Reparatur und Lackierung eines vorderen Nissan Qashqai Kotflügels.",
      fr: "Résultat réel avant et après la réparation et la peinture de l’aile avant d’un Nissan Qashqai.",
      pl: "Prawdziwy efekt przed i po naprawie oraz lakierowaniu przedniego błotnika Nissan Qashqai.",
      nl: "Een echt voor-en-naresultaat van de reparatie en het spuitwerk van een Nissan Qashqai-voorspatbord.",
      it: "Risultato reale prima e dopo la riparazione e verniciatura del parafango anteriore di un Nissan Qashqai.",
      nb: "Et ekte før-og-etter-resultat etter reparasjon og lakkering av forskjermen på en Nissan Qashqai.",
      fi: "Aito ennen ja jälkeen -tulos Nissan Qashqain etulokasuojan korjauksesta ja maalauksesta.",
      da: "Et ægte før-og-efter-resultat efter reparation og lakering af forskærmen på en Nissan Qashqai.",
      sv: "Ett verkligt före-och-efter-resultat efter reparation och lackering av en Nissan Qashqais framskärm.",
      sk: "Skutočný výsledok pred a po oprave a lakovaní predného blatníka Nissan Qashqai.",
      hu: "Valós előtte-utána eredmény egy Nissan Qashqai első sárvédőjének javítása és fényezése után.",
      bg: "Реален резултат преди и след ремонта и боядисването на предния калник на Nissan Qashqai.",
      pt: "Resultado real antes e depois da reparação e pintura do guarda-lamas dianteiro de um Nissan Qashqai.",
      el: "Πραγματικό αποτέλεσμα πριν και μετά την επισκευή και βαφή του μπροστινού φτερού ενός Nissan Qashqai.",
      cs: "Skutečný výsledek před a po opravě a lakování předního blatníku Nissan Qashqai.",
    },
    relatedServicesTitle: {
      en: "Related service",
      ru: "Связанные услуги",
    },
    relatedLinks: {
      en: [
        { href: "/en/car-body-repair-torrevieja", label: "Car body repair in Torrevieja" },
      ],
      ru: [
        { href: "/ru/avtopokraska-torrevieja", label: "Покраска деталей автомобиля" },
      ],
    },
  },
  {
    slug: "reparacion-pintura-aleta-trasera-tesla-model-3",
    vehicle: "Tesla Model 3",
    title: {
      es: "Reparación y pintura de la aleta trasera",
      en: "Rear quarter panel repair and painting",
      ru: "Ремонт и покраска заднего крыла",
      uk: "Ремонт і фарбування заднього крила",
      de: "Reparatur und Lackierung des hinteren Seitenteils",
      fr: "Réparation et peinture de l’aile arrière",
      pl: "Naprawa i lakierowanie tylnego błotnika",
      nl: "Reparatie en spuitwerk van het achterscherm",
      it: "Riparazione e verniciatura del parafango posteriore",
      nb: "Reparasjon og lakkering av bakskjermen",
      fi: "Takalokasuojan korjaus ja maalaus",
      da: "Reparation og lakering af bagskærmen",
      sv: "Reparation och lackering av bakskärmen",
      sk: "Oprava a lakovanie zadného blatníka",
      hu: "A hátsó sárvédő javítása és fényezése",
      bg: "Ремонт и боядисване на задния калник",
      pt: "Reparação e pintura do guarda-lamas traseiro",
      el: "Επισκευή και βαφή πίσω φτερού",
      cs: "Oprava a lakování zadního blatníku",
    },
    headline: {
      es: "Reparación y pintura de la aleta trasera Tesla Model 3",
      en: "Tesla Model 3 rear quarter panel repair and painting",
      ru: "Ремонт и покраска заднего крыла Tesla Model 3",
      uk: "Ремонт і фарбування заднього крила Tesla Model 3",
      de: "Reparatur und Lackierung des hinteren Seitenteils am Tesla Model 3",
      fr: "Réparation et peinture de l’aile arrière d’une Tesla Model 3",
      pl: "Naprawa i lakierowanie tylnego błotnika Tesla Model 3",
      nl: "Reparatie en spuitwerk van het achterscherm van een Tesla Model 3",
      it: "Riparazione e verniciatura del parafango posteriore Tesla Model 3",
      nb: "Reparasjon og lakkering av bakskjermen på Tesla Model 3",
      fi: "Tesla Model 3:n takalokasuojan korjaus ja maalaus",
      da: "Reparation og lakering af bagskærmen på Tesla Model 3",
      sv: "Reparation och lackering av bakskärmen på Tesla Model 3",
      sk: "Oprava a lakovanie zadného blatníka Tesla Model 3",
      hu: "Tesla Model 3 hátsó sárvédőjének javítása és fényezése",
      bg: "Ремонт и боядисване на задния калник на Tesla Model 3",
      pt: "Reparação e pintura do guarda-lamas traseiro Tesla Model 3",
      el: "Επισκευή και βαφή πίσω φτερού Tesla Model 3",
      cs: "Oprava a lakování zadního blatníku Tesla Model 3",
    },
    category: {
      es: "Chapa y pintura",
      en: "Body repair and painting",
      ru: "Кузовной ремонт и покраска",
      uk: "Кузовний ремонт і фарбування",
      de: "Karosseriereparatur und Lackierung",
      fr: "Carrosserie et peinture",
      pl: "Naprawa blacharska i lakierowanie",
      nl: "Schadeherstel en spuitwerk",
      it: "Carrozzeria e verniciatura",
      nb: "Karosserireparasjon og lakkering",
      fi: "Korikorjaus ja maalaus",
      da: "Karrosserireparation og lakering",
      sv: "Karosserireparation och lackering",
      sk: "Oprava karosérie a lakovanie",
      hu: "Karosszériajavítás és fényezés",
      bg: "Каросериен ремонт и боядисване",
      pt: "Reparação de carroçaria e pintura",
      el: "Επισκευή αμαξώματος και βαφή",
      cs: "Oprava karoserie a lakování",
    },
    beforeImage: "/images/projects/tesla-model-3/before.jpg",
    afterImage: "/images/projects/tesla-model-3/after.jpg",
    beforeImageWidth: 9248,
    beforeImageHeight: 5204,
    afterImageWidth: 9248,
    afterImageHeight: 5204,
    shortDescription: {
      es: "Reparación de abolladuras y roces, preparación de la superficie y pintura de la aleta trasera izquierda.",
      en: "Dent and scrape repair, surface preparation and painting of the left rear quarter panel.",
      ru: "Ремонт вмятин и царапин, подготовка поверхности и покраска заднего левого крыла.",
      uk: "Ремонт вм’ятин і подряпин, підготовка поверхні та фарбування заднього лівого крила.",
      de: "Reparatur von Dellen und Kratzern, Oberflächenvorbereitung und Lackierung des linken hinteren Seitenteils.",
      fr: "Réparation des bosses et rayures, préparation de la surface et peinture de l’aile arrière gauche.",
      pl: "Naprawa wgnieceń i zarysowań, przygotowanie powierzchni oraz lakierowanie lewego tylnego błotnika.",
      nl: "Herstel van deuken en schaafschade, voorbereiding en spuitwerk van het linker achterscherm.",
      it: "Riparazione di ammaccature e graffi, preparazione e verniciatura del parafango posteriore sinistro.",
      nb: "Reparasjon av bulker og riper, klargjøring og lakkering av venstre bakskjerm.",
      fi: "Lommojen ja naarmujen korjaus, pinnan valmistelu ja vasemman takalokasuojan maalaus.",
      da: "Reparation af buler og ridser, klargøring og lakering af venstre bagskærm.",
      sv: "Reparation av bucklor och repor, ytförberedelse och lackering av vänster bakskärm.",
      sk: "Oprava preliačin a škrabancov, príprava povrchu a lakovanie ľavého zadného blatníka.",
      hu: "Horpadások és karcolások javítása, felület-előkészítés és a bal hátsó sárvédő fényezése.",
      bg: "Ремонт на вдлъбнатини и драскотини, подготовка и боядисване на левия заден калник.",
      pt: "Reparação de amolgadelas e riscos, preparação e pintura do guarda-lamas traseiro esquerdo.",
      el: "Επισκευή βαθουλωμάτων και γρατζουνιών, προετοιμασία και βαφή του αριστερού πίσω φτερού.",
      cs: "Oprava promáčklin a škrábanců, příprava povrchu a lakování levého zadního blatníku.",
    },
    fullDescription: {
      es: [
        "La aleta trasera izquierda presentaba una deformación pronunciada, arañazos y daños junto al paso de rueda.",
        "Se recuperó la forma del panel, se repararon los daños, se preparó la superficie y se aplicó pintura con ajuste de color.",
        "El acabado devolvió una superficie uniforme y una integración visual coherente con el resto del Tesla Model 3.",
      ],
      en: [
        "The left rear quarter panel had a pronounced dent, scratches and damage around the wheel arch.",
        "The panel shape was restored, the damage repaired, the surface prepared and paint applied with accurate colour matching.",
        "The finish restored an even surface and a consistent appearance across the Tesla Model 3.",
      ],
      ru: [
        "На заднем левом крыле были выраженная вмятина, царапины и повреждения в зоне колёсной арки.",
        "Форму панели восстановили, повреждения отремонтировали, поверхность подготовили и покрасили с точным подбором оттенка.",
        "После финишной обработки поверхность снова стала ровной и визуально цельной с остальным кузовом Tesla Model 3.",
      ],
      uk: [
        "На задньому лівому крилі були помітна вм’ятина, подряпини та пошкодження біля колісної арки.",
        "Форму панелі відновили, пошкодження відремонтували, поверхню підготували та пофарбували з точним підбором відтінку.",
        "Фінішна обробка повернула рівну поверхню й цілісний вигляд кузова Tesla Model 3.",
      ],
      de: [
        "Das linke hintere Seitenteil hatte eine deutliche Delle, Kratzer und Schäden am Radlauf.",
        "Die Form des Blechs wurde wiederhergestellt, die Schäden repariert, die Oberfläche vorbereitet und farbgenau lackiert.",
        "Die Endbearbeitung stellte eine gleichmäßige Oberfläche und ein stimmiges Gesamtbild des Tesla Model 3 wieder her.",
      ],
      fr: [
        "L’aile arrière gauche présentait un enfoncement marqué, des rayures et des dommages autour du passage de roue.",
        "La forme du panneau a été restaurée, les dommages réparés, la surface préparée et la peinture appliquée avec une teinte ajustée.",
        "La finition a rendu une surface uniforme et un aspect cohérent avec le reste de la Tesla Model 3.",
      ],
      pl: [
        "Lewy tylny błotnik miał wyraźne wgniecenie, zarysowania i uszkodzenia przy nadkolu.",
        "Przywrócono kształt panelu, naprawiono uszkodzenia, przygotowano powierzchnię i dobrano kolor lakieru.",
        "Wykończenie przywróciło równą powierzchnię i spójny wygląd Tesli Model 3.",
      ],
      nl: [
        "Het linker achterscherm had een duidelijke deuk, krassen en schade rond de wielkast.",
        "De vorm van het paneel is hersteld, de schade gerepareerd, het oppervlak voorbereid en de kleur nauwkeurig afgestemd.",
        "De afwerking herstelde een egaal oppervlak en een samenhangend uiterlijk van de Tesla Model 3.",
      ],
      it: [
        "Il parafango posteriore sinistro presentava un’ammaccatura marcata, graffi e danni intorno al passaruota.",
        "È stata ripristinata la forma del pannello, riparati i danni, preparata la superficie e applicata la vernice con tonalità abbinata.",
        "La finitura ha restituito una superficie uniforme e un aspetto coerente con il resto della Tesla Model 3.",
      ],
      nb: [
        "Venstre bakskjerm hadde en tydelig bulk, riper og skader rundt hjulbuen.",
        "Panelformen ble gjenopprettet, skadene reparert, overflaten klargjort og lakken fargetilpasset.",
        "Sluttbehandlingen ga Tesla Model 3 en jevn overflate og et helhetlig uttrykk.",
      ],
      fi: [
        "Vasemmassa takalokasuojassa oli selvä lommo, naarmuja ja vaurioita pyöränkaaren ympärillä.",
        "Paneelin muoto palautettiin, vauriot korjattiin, pinta valmisteltiin ja maali sävytettiin tarkasti.",
        "Viimeistely palautti Tesla Model 3:n tasaisen pinnan ja yhtenäisen ulkoasun.",
      ],
      da: [
        "Venstre bagskærm havde en tydelig bule, ridser og skader omkring hjulkassen.",
        "Panelets form blev genskabt, skaderne repareret, overfladen klargjort og lakken farvetilpasset.",
        "Slutbehandlingen gav Tesla Model 3 en jævn overflade og et ensartet udtryk.",
      ],
      sv: [
        "Vänster bakskärm hade en tydlig buckla, repor och skador runt hjulhuset.",
        "Panelens form återställdes, skadorna reparerades, ytan förbereddes och lacken kulöranpassades.",
        "Slutbehandlingen gav Tesla Model 3 en jämn yta och ett enhetligt utseende.",
      ],
      sk: [
        "Ľavý zadný blatník mal výraznú preliačinu, škrabance a poškodenie okolo lemu kolesa.",
        "Obnovil sa tvar panelu, opravili poškodenia, pripravil povrch a presne zladil odtieň laku.",
        "Záverečná úprava obnovila rovný povrch a jednotný vzhľad vozidla Tesla Model 3.",
      ],
      hu: [
        "A bal hátsó sárvédőn jelentős horpadás, karcolások és a kerékív körüli sérülések voltak.",
        "Helyreállítottuk a panel formáját, kijavítottuk a sérüléseket, előkészítettük a felületet és pontosan egyeztettük a színt.",
        "A befejező kezelés egyenletes felületet és egységes megjelenést adott a Tesla Model 3-nak.",
      ],
      bg: [
        "Левият заден калник имаше изразена вдлъбнатина, драскотини и повреди около арката на колелото.",
        "Формата на панела беше възстановена, повредите ремонтирани, повърхността подготвена и цветът прецизно съобразен.",
        "Финалната обработка върна равната повърхност и цялостния вид на Tesla Model 3.",
      ],
      pt: [
        "O guarda-lamas traseiro esquerdo apresentava uma amolgadela acentuada, riscos e danos junto à cava da roda.",
        "A forma do painel foi recuperada, os danos reparados, a superfície preparada e a cor da pintura ajustada com precisão.",
        "O acabamento devolveu uma superfície uniforme e um aspeto coerente ao Tesla Model 3.",
      ],
      el: [
        "Το αριστερό πίσω φτερό είχε έντονο βαθούλωμα, γρατζουνιές και ζημιές γύρω από τον θόλο του τροχού.",
        "Αποκαταστάθηκε το σχήμα του πάνελ, επισκευάστηκαν οι ζημιές, προετοιμάστηκε η επιφάνεια και έγινε ακριβής αντιστοίχιση χρώματος.",
        "Η τελική επεξεργασία επανέφερε ομοιόμορφη επιφάνεια και ενιαία εμφάνιση στο Tesla Model 3.",
      ],
      cs: [
        "Levý zadní blatník měl výraznou promáčklinu, škrábance a poškození kolem lemu kola.",
        "Obnovil se tvar panelu, opravila poškození, připravil povrch a přesně sladila barva laku.",
        "Závěrečná úprava vrátila vozu Tesla Model 3 rovný povrch a jednotný vzhled.",
      ],
    },
    services: {
      es: ["Reparación de abolladuras y arañazos", "Recuperación de la forma del panel", "Preparación de la superficie", "Pintura de la aleta trasera", "Ajuste del color"],
      en: ["Dent and scratch repair", "Panel shape restoration", "Surface preparation", "Rear quarter panel painting", "Colour matching"],
      ru: ["Ремонт вмятин и царапин", "Восстановление формы панели", "Подготовка поверхности", "Покраска заднего крыла", "Подбор оттенка"],
      uk: ["Ремонт вм’ятин і подряпин", "Відновлення форми панелі", "Підготовка поверхні", "Фарбування заднього крила", "Підбір відтінку"],
      de: ["Reparatur von Dellen und Kratzern", "Wiederherstellung der Blechform", "Oberflächenvorbereitung", "Lackierung des hinteren Seitenteils", "Farbtonanpassung"],
      fr: ["Réparation des bosses et rayures", "Remise en forme du panneau", "Préparation de la surface", "Peinture de l’aile arrière", "Ajustement de la teinte"],
      pl: ["Naprawa wgnieceń i zarysowań", "Przywrócenie kształtu panelu", "Przygotowanie powierzchni", "Lakierowanie tylnego błotnika", "Dobór koloru"],
      nl: ["Herstel van deuken en krassen", "Herstel van de paneelvorm", "Voorbereiding van het oppervlak", "Spuitwerk van het achterscherm", "Kleurafstemming"],
      it: ["Riparazione di ammaccature e graffi", "Ripristino della forma del pannello", "Preparazione della superficie", "Verniciatura del parafango posteriore", "Abbinamento del colore"],
      nb: ["Reparasjon av bulker og riper", "Gjenoppretting av panelformen", "Klargjøring av overflaten", "Lakkering av bakskjermen", "Fargetilpasning"],
      fi: ["Lommojen ja naarmujen korjaus", "Paneelin muodon palautus", "Pinnan valmistelu", "Takalokasuojan maalaus", "Sävyn sovitus"],
      da: ["Reparation af buler og ridser", "Genskabelse af panelets form", "Klargøring af overfladen", "Lakering af bagskærmen", "Farvetilpasning"],
      sv: ["Reparation av bucklor och repor", "Återställning av panelens form", "Förberedelse av ytan", "Lackering av bakskärmen", "Kulöranpassning"],
      sk: ["Oprava preliačin a škrabancov", "Obnova tvaru panelu", "Príprava povrchu", "Lakovanie zadného blatníka", "Prispôsobenie odtieňa"],
      hu: ["Horpadások és karcolások javítása", "A panel formájának helyreállítása", "Felület-előkészítés", "A hátsó sárvédő fényezése", "Színegyeztetés"],
      bg: ["Ремонт на вдлъбнатини и драскотини", "Възстановяване на формата на панела", "Подготовка на повърхността", "Боядисване на задния калник", "Съобразяване на цвета"],
      pt: ["Reparação de amolgadelas e riscos", "Recuperação da forma do painel", "Preparação da superfície", "Pintura do guarda-lamas traseiro", "Ajuste da cor"],
      el: ["Επισκευή βαθουλωμάτων και γρατζουνιών", "Αποκατάσταση σχήματος πάνελ", "Προετοιμασία επιφάνειας", "Βαφή πίσω φτερού", "Αντιστοίχιση χρώματος"],
      cs: ["Oprava promáčklin a škrábanců", "Obnova tvaru panelu", "Příprava povrchu", "Lakování zadního blatníku", "Sladění odstínu"],
    },
    publishedAt: "2026-08-01T12:03:14.000Z",
    publishedOrder: 2,
    altBefore: {
      es: "Aleta trasera Tesla Model 3 antes de la reparación y pintura",
      en: "Tesla Model 3 rear quarter panel before repair and painting",
      ru: "Заднее крыло Tesla Model 3 до ремонта и покраски",
      uk: "Заднє крило Tesla Model 3 до ремонту та фарбування",
      de: "Hinteres Seitenteil des Tesla Model 3 vor Reparatur und Lackierung",
      fr: "Aile arrière de la Tesla Model 3 avant réparation et peinture",
      pl: "Tylny błotnik Tesla Model 3 przed naprawą i lakierowaniem",
      nl: "Achterscherm van de Tesla Model 3 vóór reparatie en spuitwerk",
      it: "Parafango posteriore Tesla Model 3 prima della riparazione e verniciatura",
      nb: "Tesla Model 3-bakskjerm før reparasjon og lakkering",
      fi: "Tesla Model 3:n takalokasuoja ennen korjausta ja maalausta",
      da: "Tesla Model 3-bagskærm før reparation og lakering",
      sv: "Tesla Model 3:s bakskärm före reparation och lackering",
      sk: "Zadný blatník Tesla Model 3 pred opravou a lakovaním",
      hu: "A Tesla Model 3 hátsó sárvédője javítás és fényezés előtt",
      bg: "Задният калник на Tesla Model 3 преди ремонта и боядисването",
      pt: "Guarda-lamas traseiro Tesla Model 3 antes da reparação e pintura",
      el: "Πίσω φτερό Tesla Model 3 πριν από την επισκευή και βαφή",
      cs: "Zadní blatník Tesla Model 3 před opravou a lakováním",
    },
    altAfter: {
      es: "Aleta trasera Tesla Model 3 después de la reparación y pintura",
      en: "Tesla Model 3 rear quarter panel after repair and painting",
      ru: "Заднее крыло Tesla Model 3 после ремонта и покраски",
      uk: "Заднє крило Tesla Model 3 після ремонту та фарбування",
      de: "Hinteres Seitenteil des Tesla Model 3 nach Reparatur und Lackierung",
      fr: "Aile arrière de la Tesla Model 3 après réparation et peinture",
      pl: "Tylny błotnik Tesla Model 3 po naprawie i lakierowaniu",
      nl: "Achterscherm van de Tesla Model 3 na reparatie en spuitwerk",
      it: "Parafango posteriore Tesla Model 3 dopo la riparazione e verniciatura",
      nb: "Tesla Model 3-bakskjerm etter reparasjon og lakkering",
      fi: "Tesla Model 3:n takalokasuoja korjauksen ja maalauksen jälkeen",
      da: "Tesla Model 3-bagskærm efter reparation og lakering",
      sv: "Tesla Model 3:s bakskärm efter reparation och lackering",
      sk: "Zadný blatník Tesla Model 3 po oprave a lakovaní",
      hu: "A Tesla Model 3 hátsó sárvédője javítás és fényezés után",
      bg: "Задният калник на Tesla Model 3 след ремонта и боядисването",
      pt: "Guarda-lamas traseiro Tesla Model 3 depois da reparação e pintura",
      el: "Πίσω φτερό Tesla Model 3 μετά την επισκευή και βαφή",
      cs: "Zadní blatník Tesla Model 3 po opravě a lakování",
    },
    seoTitle: {
      es: "Reparación y pintura de la aleta trasera Tesla Model 3 | Antes y después",
      en: "Tesla Model 3 rear quarter panel repair | Before and after",
      ru: "Ремонт и покраска заднего крыла Tesla Model 3 | До и после",
      uk: "Ремонт і фарбування заднього крила Tesla Model 3 | До і після",
      de: "Tesla Model 3 Seitenteil reparieren und lackieren | Vorher und nachher",
      fr: "Réparation et peinture d’aile arrière Tesla Model 3 | Avant et après",
      pl: "Naprawa i lakierowanie tylnego błotnika Tesla Model 3 | Przed i po",
      nl: "Tesla Model 3 achterscherm herstellen | Voor en na",
      it: "Riparazione parafango posteriore Tesla Model 3 | Prima e dopo",
      nb: "Reparasjon av Tesla Model 3-bakskjerm | Før og etter",
      fi: "Tesla Model 3:n takalokasuojan korjaus | Ennen ja jälkeen",
      da: "Reparation af Tesla Model 3-bagskærm | Før og efter",
      sv: "Reparation av Tesla Model 3-bakskärm | Före och efter",
      sk: "Oprava zadného blatníka Tesla Model 3 | Pred a po",
      hu: "Tesla Model 3 hátsó sárvédőjavítás | Előtte és utána",
      bg: "Ремонт на заден калник Tesla Model 3 | Преди и след",
      pt: "Reparação do guarda-lamas traseiro Tesla Model 3 | Antes e depois",
      el: "Επισκευή πίσω φτερού Tesla Model 3 | Πριν και μετά",
      cs: "Oprava zadního blatníku Tesla Model 3 | Před a po",
    },
    seoDescription: {
      es: "Resultado real antes y después de la reparación y pintura de la aleta trasera de un Tesla Model 3.",
      en: "A real before-and-after result from repairing and painting the rear quarter panel of a Tesla Model 3.",
      ru: "Реальный результат до и после ремонта и покраски заднего крыла Tesla Model 3.",
      uk: "Реальний результат до і після ремонту та фарбування заднього крила Tesla Model 3.",
      de: "Echtes Vorher-Nachher-Ergebnis der Reparatur und Lackierung des hinteren Seitenteils eines Tesla Model 3.",
      fr: "Résultat réel avant et après la réparation et la peinture de l’aile arrière d’une Tesla Model 3.",
      pl: "Prawdziwy efekt przed i po naprawie oraz lakierowaniu tylnego błotnika Tesla Model 3.",
      nl: "Een echt voor-en-naresultaat van de reparatie en het spuitwerk van een Tesla Model 3-achterscherm.",
      it: "Risultato reale prima e dopo la riparazione e verniciatura del parafango posteriore di una Tesla Model 3.",
      nb: "Et ekte før-og-etter-resultat etter reparasjon og lakkering av bakskjermen på en Tesla Model 3.",
      fi: "Aito ennen ja jälkeen -tulos Tesla Model 3:n takalokasuojan korjauksesta ja maalauksesta.",
      da: "Et ægte før-og-efter-resultat efter reparation og lakering af bagskærmen på en Tesla Model 3.",
      sv: "Ett verkligt före-och-efter-resultat efter reparation och lackering av en Tesla Model 3:s bakskärm.",
      sk: "Skutočný výsledok pred a po oprave a lakovaní zadného blatníka Tesla Model 3.",
      hu: "Valós előtte-utána eredmény egy Tesla Model 3 hátsó sárvédőjének javítása és fényezése után.",
      bg: "Реален резултат преди и след ремонта и боядисването на задния калник на Tesla Model 3.",
      pt: "Resultado real antes e depois da reparação e pintura do guarda-lamas traseiro de um Tesla Model 3.",
      el: "Πραγματικό αποτέλεσμα πριν και μετά την επισκευή και βαφή του πίσω φτερού ενός Tesla Model 3.",
      cs: "Skutečný výsledek před a po opravě a lakování zadního blatníku Tesla Model 3.",
    },
    relatedServicesTitle: {
      en: "Related service",
      ru: "Связанные услуги",
    },
    relatedLinks: {
      en: [
        { href: "/en/car-body-repair-torrevieja", label: "Car body repair in Torrevieja" },
      ],
      ru: [
        { href: "/ru/avtopokraska-torrevieja", label: "Покраска автомобилей" },
      ],
    },
  },
  fiat500Project,
  bmwE46Project,
  mercedesVClassProject,
  nissanJukeProject,
  underbodyProject,
  nissanDoorProject,
  bmwWingProject,
  bmwWheelsProject,
  bmwX5BumperProject,
  touranProject,
];

assertProjectTranslations(projects);

const publicationOrders = new Set<number>();
for (const project of projects) {
  if (!Number.isFinite(Date.parse(project.publishedAt))) {
    throw new Error(`Invalid project publishedAt: ${project.slug}`);
  }
  if (!Number.isSafeInteger(project.publishedOrder) || project.publishedOrder < 1 || publicationOrders.has(project.publishedOrder)) {
    throw new Error(`Invalid or duplicate project publishedOrder: ${project.slug}`);
  }
  publicationOrders.add(project.publishedOrder);
}

export function getProjectsNewestFirst(items: readonly Project[] = projects): readonly Project[] {
  return [...items].sort((left, right) =>
    Date.parse(right.publishedAt) - Date.parse(left.publishedAt)
    || right.publishedOrder - left.publishedOrder,
  );
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
