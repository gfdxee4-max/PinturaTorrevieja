import { locales, type Locale } from "@/config/locales";
import type { Project } from "@/data/projects";

const copy = {
  "es": {
    "category": "Reparación y pintura de puerta",
    "damage": "La puerta trasera derecha del Volkswagen Touran tenía una abolladura y varios arañazos.",
    "repair": "Recuperamos la forma de la puerta original y la pintamos sin sustituirla. Las piezas contiguas conservaron su pintura.",
    "comparison": "Antes y después desde ángulos distintos",
    "before": "Abolladura y arañazos en la puerta trasera derecha",
    "after": "Puerta reparada y pintada",
    "detail": "Detalle del acabado junto a la moldura"
  },
  "en": {
    "category": "Door repair and repainting",
    "damage": "The Volkswagen Touran’s right rear door had a dent and several scratches.",
    "repair": "We reshaped and repainted the original door without replacing it. We left the paint on the adjacent panels untouched.",
    "comparison": "Before and after from different angles",
    "before": "Dent and scratches on the right rear door",
    "after": "Repaired and repainted door",
    "detail": "Close-up of the finish beside the trim"
  },
  "ru": {
    "category": "Ремонт и покраска двери",
    "damage": "На задней правой двери Volkswagen Touran были вмятина и царапины.",
    "repair": "Мы выправили родную дверь и покрасили её без замены. Соседние детали не красили.",
    "comparison": "До и после с разных ракурсов",
    "before": "Вмятина и царапины на задней правой двери",
    "after": "Дверь после ремонта и покраски",
    "detail": "Покрытие у молдинга крупным планом"
  },
  "uk": {
    "category": "Ремонт і фарбування дверей",
    "damage": "На задніх правих дверях Volkswagen Touran були вм’ятина й подряпини.",
    "repair": "Ми вирівняли та пофарбували оригінальні двері без заміни. Сусідні деталі не фарбували.",
    "comparison": "До і після з різних ракурсів",
    "before": "Вм’ятина й подряпини на задніх правих дверях",
    "after": "Двері після ремонту й фарбування",
    "detail": "Покриття біля молдинга зблизька"
  },
  "de": {
    "category": "Türreparatur und Lackierung",
    "damage": "Die rechte hintere Tür des Volkswagen Touran hatte eine Delle und mehrere Kratzer.",
    "repair": "Wir haben die Originaltür ausgebeult und neu lackiert. Ein Austausch war nicht nötig. Der Lack der angrenzenden Teile blieb unberührt.",
    "comparison": "Vorher und nachher aus verschiedenen Blickwinkeln",
    "before": "Delle und Kratzer an der rechten hinteren Tür",
    "after": "Instand gesetzte und lackierte Tür",
    "detail": "Lack neben der Zierleiste im Detail"
  },
  "fr": {
    "category": "Réparation et peinture de portière",
    "damage": "La portière arrière droite du Volkswagen Touran était enfoncée et rayée.",
    "repair": "Nous avons redressé et repeint la portière d’origine sans la remplacer ni repeindre les éléments voisins.",
    "comparison": "Avant et après sous des angles différents",
    "before": "Enfoncement et rayures sur la portière arrière droite",
    "after": "Portière redressée et repeinte",
    "detail": "Gros plan sur la peinture près de la baguette"
  },
  "pl": {
    "category": "Naprawa i lakierowanie drzwi",
    "damage": "Na prawych tylnych drzwiach Volkswagena Tourana były wgniecenie i rysy.",
    "repair": "Wyprostowaliśmy i polakierowaliśmy oryginalne drzwi bez wymiany. Sąsiednie elementy zachowały swój lakier.",
    "comparison": "Przed i po z różnych ujęć",
    "before": "Wgniecenie i rysy na prawych tylnych drzwiach",
    "after": "Drzwi po naprawie i lakierowaniu",
    "detail": "Zbliżenie lakieru przy listwie"
  },
  "nl": {
    "category": "Portier herstellen en spuiten",
    "damage": "Het rechter achterportier van de Volkswagen Touran had een deuk en krassen.",
    "repair": "We hebben het originele portier uitgedeukt en opnieuw gespoten zonder het te vervangen. De aangrenzende delen zijn niet gespoten.",
    "comparison": "Voor en na vanuit verschillende hoeken",
    "before": "Deuk en krassen in het rechter achterportier",
    "after": "Hersteld en gespoten portier",
    "detail": "Detail van de lak naast de sierlijst"
  },
  "it": {
    "category": "Riparazione e verniciatura della portiera",
    "damage": "La portiera posteriore destra della Volkswagen Touran presentava un’ammaccatura e diversi graffi.",
    "repair": "Abbiamo raddrizzato e riverniciato la portiera originale senza sostituirla né verniciare i pannelli adiacenti.",
    "comparison": "Prima e dopo da angolazioni diverse",
    "before": "Ammaccatura e graffi sulla portiera posteriore destra",
    "after": "Portiera riparata e riverniciata",
    "detail": "Dettaglio della vernice vicino alla modanatura"
  },
  "nb": {
    "category": "Reparasjon og lakkering av dør",
    "damage": "Høyre bakdør på en Volkswagen Touran hadde en bulk og flere riper.",
    "repair": "Vi rettet opp og lakkerte originaldøren uten å bytte den. Vi lot lakken på delene rundt være urørt.",
    "comparison": "Før og etter fra ulike vinkler",
    "before": "Bulk og riper på høyre bakdør",
    "after": "Døren etter reparasjon og lakkering",
    "detail": "Nærbilde av lakken ved listen"
  },
  "fi": {
    "category": "Oven korjaus ja maalaus",
    "damage": "Volkswagen Touranin oikeassa takaovessa oli lommo ja naarmuja.",
    "repair": "Oikaisimme ja maalasimme alkuperäisen oven vaihtamatta sitä. Viereisiä korinosia ei maalattu.",
    "comparison": "Ennen ja jälkeen eri kuvakulmista",
    "before": "Lommo ja naarmut oikeassa takaovessa",
    "after": "Ovi korjauksen ja maalauksen jälkeen",
    "detail": "Lähikuva maalipinnasta listan vieressä"
  },
  "da": {
    "category": "Reparation og lakering af dør",
    "damage": "Højre bagdør på en Volkswagen Touran havde en bule og flere ridser.",
    "repair": "Vi rettede den originale dør op og lakerede den uden at udskifte den. De tilstødende dele blev ikke lakeret.",
    "comparison": "Før og efter fra forskellige vinkler",
    "before": "Bule og ridser på højre bagdør",
    "after": "Døren efter reparation og lakering",
    "detail": "Nærbillede af lakken ved listen"
  },
  "sv": {
    "category": "Reparation och lackering av dörr",
    "damage": "Höger bakdörr på en Volkswagen Touran hade en buckla och flera repor.",
    "repair": "Vi riktade och lackerade om originaldörren utan att byta ut den. Vi lät lacken på angränsande delar vara kvar.",
    "comparison": "Före och efter från olika vinklar",
    "before": "Buckla och repor på höger bakdörr",
    "after": "Dörren efter reparation och lackering",
    "detail": "Närbild av lacken vid listen"
  },
  "sk": {
    "category": "Oprava a lakovanie dverí",
    "damage": "Na pravých zadných dverách vozidla Volkswagen Touran bola preliačina a škrabance.",
    "repair": "Pôvodné dvere sme vyrovnali a nalakovali bez výmeny. Susedné diely sme nelakovali.",
    "comparison": "Pred opravou a po nej z rôznych uhlov",
    "before": "Preliačina a škrabance na pravých zadných dverách",
    "after": "Dvere po oprave a lakovaní",
    "detail": "Detail laku pri lište"
  },
  "hu": {
    "category": "Ajtójavítás és fényezés",
    "damage": "A Volkswagen Touran jobb hátsó ajtaján horpadás és több karcolás látszott.",
    "repair": "Az eredeti ajtót csere nélkül kiegyengettük és újrafényeztük. A szomszédos elemek fényezését érintetlenül hagytuk.",
    "comparison": "Előtte és utána különböző szögekből",
    "before": "Horpadás és karcolások a jobb hátsó ajtón",
    "after": "Az ajtó javítás és fényezés után",
    "detail": "A fényezés közelről a díszlécnél"
  },
  "bg": {
    "category": "Ремонт и боядисване на врата",
    "damage": "По задната дясна врата на Volkswagen Touran имаше вдлъбнатина и драскотини.",
    "repair": "Изправихме и боядисахме оригиналната врата без подмяна. Не боядисвахме съседните детайли.",
    "comparison": "Преди и след от различни ъгли",
    "before": "Вдлъбнатина и драскотини по задната дясна врата",
    "after": "Вратата след ремонта и боядисването",
    "detail": "Покритието до лайстната отблизо"
  },
  "pt": {
    "category": "Reparação e pintura de porta",
    "damage": "A porta traseira direita do Volkswagen Touran tinha uma amolgadela e vários riscos.",
    "repair": "Desamolgámos e pintámos a porta original sem a substituir. Mantivemos a pintura dos painéis adjacentes.",
    "comparison": "Antes e depois de ângulos diferentes",
    "before": "Amolgadela e riscos na porta traseira direita",
    "after": "Porta reparada e pintada",
    "detail": "Pormenor da pintura junto ao friso"
  },
  "el": {
    "category": "Επισκευή και βαφή πόρτας",
    "damage": "Η πίσω δεξιά πόρτα του Volkswagen Touran είχε ένα βαθούλωμα και γρατζουνιές.",
    "repair": "Ισιώσαμε και βάψαμε την αρχική πόρτα χωρίς να την αντικαταστήσουμε. Δεν βάψαμε τα διπλανά τμήματα του αμαξώματος.",
    "comparison": "Πριν και μετά από διαφορετικές γωνίες",
    "before": "Βαθούλωμα και γρατζουνιές στην πίσω δεξιά πόρτα",
    "after": "Η πόρτα μετά την επισκευή και τη βαφή",
    "detail": "Λεπτομέρεια της βαφής δίπλα στο διακοσμητικό"
  },
  "cs": {
    "category": "Oprava a lakování dveří",
    "damage": "Na pravých zadních dveřích vozu Volkswagen Touran byla promáčklina a škrábance.",
    "repair": "Původní dveře jsme vyrovnali a nalakovali bez výměny. Sousední díly jsme nelakovali.",
    "comparison": "Před opravou a po ní z různých úhlů",
    "before": "Promáčklina a škrábance na pravých zadních dveřích",
    "after": "Dveře po opravě a lakování",
    "detail": "Detail laku u lišty"
  }
} satisfies Record<Locale, Record<"category" | "damage" | "repair" | "comparison" | "before" | "after" | "detail", string>>;

function localized<T>(select: (item: (typeof copy)[Locale]) => T): Record<Locale, T> {
  return Object.fromEntries(locales.map(locale => [locale, select(copy[locale])])) as Record<Locale, T>;
}

const root = "/images/projects/vw-touran-door/vw-touran-door";
const title = localized(c => `Volkswagen Touran — ${c.category}`);

export const touranProject: Project = {
  slug: "reparacion-pintura-puerta-volkswagen-touran-torrevieja",
  vehicle: "Volkswagen Touran",
  publishedAt: "2026-12-30T00:00:00+01:00",
  publishedOrder: 13,
  location: "PaintLab, Torrevieja",
  title,
  headline: title,
  category: localized(c => c.category),
  shortDescription: localized(c => c.damage),
  fullDescription: localized(c => [c.damage, c.repair]),
  services: localized(c => [c.category]),
  seoTitle: localized(c => `VW Touran – ${c.category} | Torrevieja`),
  seoDescription: localized(c => `VW Touran · PaintLab Torrevieja. ${c.repair}`),
  comparisonTitle: localized(c => c.comparison),
  comparisonLayout: "portrait",
  beforeImage: `${root}-before.webp`,
  beforeImageWidth: 946,
  beforeImageHeight: 1683,
  beforeImageClassName: "object-contain",
  afterImageClassName: "object-contain",
  afterImage: `${root}-after.webp`,
  afterImageWidth: 1536,
  afterImageHeight: 2048,
  altBefore: localized(c => `VW Touran — ${c.before}`),
  altAfter: localized(c => `VW Touran — ${c.after}`),
  cardMedia: "after",
  cardDetails: true,
  galleryTitle: localized(c => c.detail),
  gallery: [
    { src: `${root}-detail.webp`, width: 1536, height: 2048, alt: localized(c => `VW Touran — ${c.detail}`) },
  ],
};
