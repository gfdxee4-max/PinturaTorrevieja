import { locales, type Locale } from "@/config/locales";

export const translatedServiceKeys = ["body", "paint", "bumper", "bodyPaint", "fullPaint", "scratches", "polish", "headlights", "door", "bonnet", "wing"] as const;
export type TranslatedServiceKey = (typeof translatedServiceKeys)[number];
type Slugs = readonly [string, string, string, string, string, string, string, string, string, string, string];

const slugs: Record<Locale, Slugs> = {
  es: ["servicios/reparacion-carroceria", "servicios/pintura-coche", "servicios/pintar-paragolpes", "servicios/chapa-y-pintura", "servicios/pintar-coche-completo", "servicios/reparacion-aranazos-coche", "servicios/pulido-carroceria", "servicios/pulido-faros", "pintura-puerta", "pintura-capo", "pintura-aleta"],
  en: ["car-body-repair-torrevieja", "car-respray-torrevieja", "bumper-repair-paint-torrevieja", "bodywork-and-paint-shop-torrevieja", "full-car-respray-torrevieja", "car-scratch-repair-torrevieja", "car-polishing-torrevieja", "headlight-restoration-torrevieja", "car-door-painting-torrevieja", "bonnet-painting-torrevieja", "car-wing-painting-torrevieja"],
  ru: ["kuzovnoy-remont-torrevieja", "avtopokraska-torrevieja", "pokraska-bampera-torrevieja", "kuzovnoy-remont-i-pokraska-torrevieja", "polnaya-pokraska-avto-torrevieja", "remont-tsarapin-torrevieja", "polirovka-kuzova-torrevieja", "polirovka-far-torrevieja", "pokraska-dveri-torrevieja", "pokraska-kapota-torrevieja", "pokraska-kryla-torrevieja"],
  uk: ["kuzovnyi-remont-torrevieja", "farbuvannya-avto-torrevieja", "farbuvannya-bampera-torrevieja", "kuzovnyi-remont-i-farbuvannya-torrevieja", "povne-farbuvannya-avto-torrevieja", "remont-podryapyn-torrevieja", "poliruvannya-kuzova-torrevieja", "poliruvannya-far-torrevieja", "farbuvannya-dverei-torrevieja", "farbuvannya-kapota-torrevieja", "farbuvannya-kryla-torrevieja"],
  de: ["karosseriereparatur-torrevieja", "autolackierung-torrevieja", "stossfaenger-reparatur-lackierung-torrevieja", "karosserie-und-lackierwerkstatt-torrevieja", "komplettlackierung-auto-torrevieja", "autokratzer-reparatur-torrevieja", "autopolitur-torrevieja", "scheinwerferaufbereitung-torrevieja", "autotuer-lackieren-torrevieja", "motorhaube-lackieren-torrevieja", "kotfluegel-lackieren-torrevieja"],
  fr: ["reparation-carrosserie-torrevieja", "peinture-voiture-torrevieja", "reparation-peinture-pare-chocs-torrevieja", "atelier-carrosserie-peinture-torrevieja", "peinture-complete-voiture-torrevieja", "reparation-rayures-voiture-torrevieja", "polissage-carrosserie-torrevieja", "renovation-phares-torrevieja", "peinture-portiere-torrevieja", "peinture-capot-torrevieja", "peinture-aile-torrevieja"],
  pl: ["naprawa-blacharska-torrevieja", "lakierowanie-samochodu-torrevieja", "naprawa-lakierowanie-zderzaka-torrevieja", "warsztat-blacharsko-lakierniczy-torrevieja", "lakierowanie-calego-samochodu-torrevieja", "usuwanie-rys-lakieru-torrevieja", "polerowanie-lakieru-torrevieja", "renowacja-reflektorow-torrevieja", "lakierowanie-drzwi-torrevieja", "lakierowanie-maski-torrevieja", "lakierowanie-blotnika-torrevieja"],
  nl: ["carrosserieschade-herstellen-torrevieja", "auto-spuiten-torrevieja", "bumper-reparatie-spuiten-torrevieja", "autoschadeherstel-en-spuiterij-torrevieja", "auto-volledig-overspuiten-torrevieja", "autokrassen-herstellen-torrevieja", "auto-polijsten-torrevieja", "koplampen-polijsten-torrevieja", "autodeur-spuiten-torrevieja", "motorkap-spuiten-torrevieja", "spatbord-spuiten-torrevieja"],
  it: ["riparazione-carrozzeria-torrevieja", "verniciatura-auto-torrevieja", "riparazione-verniciatura-paraurti-torrevieja", "carrozzeria-e-verniciatura-torrevieja", "verniciatura-completa-auto-torrevieja", "riparazione-graffi-auto-torrevieja", "lucidatura-auto-torrevieja", "ripristino-fari-torrevieja", "verniciatura-portiera-torrevieja", "verniciatura-cofano-torrevieja", "verniciatura-parafango-torrevieja"],
  nb: ["karosserireparasjon-torrevieja", "billakkering-torrevieja", "stotfanger-reparasjon-lakkering-torrevieja", "karosseri-og-lakkverksted-torrevieja", "hellakkering-bil-torrevieja", "reparasjon-lakkriper-torrevieja", "bilpolering-torrevieja", "polering-frontlykter-torrevieja", "lakkering-bildor-torrevieja", "lakkering-panser-torrevieja", "lakkering-skjerm-torrevieja"],
  fi: ["korivaurioiden-korjaus-torrevieja", "auton-maalaus-torrevieja", "puskurin-korjaus-maalaus-torrevieja", "autopeltikorjaamo-ja-maalaamo-torrevieja", "auton-ylimaalaus-torrevieja", "auton-naarmujen-korjaus-torrevieja", "auton-kiillotus-torrevieja", "ajovalojen-kiillotus-torrevieja", "auton-oven-maalaus-torrevieja", "konepellin-maalaus-torrevieja", "lokasuojan-maalaus-torrevieja"],
  da: ["karrosserireparation-torrevieja", "autolakering-torrevieja", "kofanger-reparation-lakering-torrevieja", "karrosseri-og-lakvaerksted-torrevieja", "hellakering-bil-torrevieja", "reparation-lakridser-torrevieja", "bilpolering-torrevieja", "polering-forlygter-torrevieja", "lakering-bildor-torrevieja", "lakering-motorhjelm-torrevieja", "lakering-skaerm-torrevieja"],
  sv: ["karosserireparation-torrevieja", "billackering-torrevieja", "stotfangare-reparation-lackering-torrevieja", "karosseri-och-lackverkstad-torrevieja", "hellackering-bil-torrevieja", "reparation-lackrepor-torrevieja", "bilpolering-torrevieja", "polering-stralkastare-torrevieja", "lackering-bildorr-torrevieja", "lackering-motorhuv-torrevieja", "lackering-skarm-torrevieja"],
  sk: ["oprava-karoserie-torrevieja", "lakovanie-auta-torrevieja", "oprava-lakovanie-naraznika-torrevieja", "klampiarska-lakovacia-dielna-torrevieja", "celolak-auta-torrevieja", "oprava-skrabancov-laku-torrevieja", "lestenie-karoserie-torrevieja", "renovacia-svetlometov-torrevieja", "lakovanie-dveri-torrevieja", "lakovanie-kapoty-torrevieja", "lakovanie-blatnika-torrevieja"],
  hu: ["karosszeriajavitas-torrevieja", "autofenyezes-torrevieja", "lokharito-javitas-fenyezes-torrevieja", "karosszerias-fenyezo-muhely-torrevieja", "teljes-autofenyezes-torrevieja", "fenyezes-karcolas-javitas-torrevieja", "autopolirozas-torrevieja", "fenyszoro-polirozas-torrevieja", "autoajto-fenyezes-torrevieja", "motorhazteto-fenyezes-torrevieja", "sarvedo-fenyezes-torrevieja"],
  bg: ["remont-karoseriya-torrevieja", "avtoboyadisvane-torrevieja", "remont-boyadisvane-bronya-torrevieja", "avtotenekedzhiyski-boyadzhiyski-serviz-torrevieja", "tsyalostno-boyadisvane-avtomobil-torrevieja", "remont-draskotini-torrevieja", "polirane-avtomobil-torrevieja", "polirane-farove-torrevieja", "boyadisvane-vrata-torrevieja", "boyadisvane-preden-kapak-torrevieja", "boyadisvane-kalnik-torrevieja"],
  pt: ["reparacao-carrocaria-torrevieja", "pintura-automovel-torrevieja", "reparacao-pintura-para-choques-torrevieja", "oficina-chapa-pintura-torrevieja", "pintura-completa-automovel-torrevieja", "reparacao-riscos-automovel-torrevieja", "polimento-automovel-torrevieja", "restauro-farois-torrevieja", "pintura-porta-automovel-torrevieja", "pintura-capot-torrevieja", "pintura-guarda-lamas-torrevieja"],
  el: ["episkevi-amaxomatos-torrevieja", "vafi-aftokinitou-torrevieja", "episkevi-vafi-profylaktira-torrevieja", "fanopoiio-vafeio-torrevieja", "oliki-vafi-aftokinitou-torrevieja", "episkevi-gratzounion-torrevieja", "gyalisma-aftokinitou-torrevieja", "apokatastasi-fanariwn-torrevieja", "vafi-portas-aftokinitou-torrevieja", "vafi-kapo-torrevieja", "vafi-fterou-torrevieja"],
  cs: ["oprava-karoserie-torrevieja", "lakovani-auta-torrevieja", "oprava-lakovani-narazniku-torrevieja", "klempirska-lakyrnicka-dilna-torrevieja", "celolak-auta-torrevieja", "oprava-skrabancu-laku-torrevieja", "lesteni-karoserie-torrevieja", "renovace-svetlometu-torrevieja", "lakovani-dveri-torrevieja", "lakovani-kapoty-torrevieja", "lakovani-blatniku-torrevieja"],
};

export const serviceTranslationPaths = Object.fromEntries(translatedServiceKeys.map((key, index) => [key,
  Object.fromEntries(locales.map((locale) => [locale, locale === "es" ? `/${slugs[locale][index]}` : `/${locale}/${slugs[locale][index]}`])),
])) as Record<TranslatedServiceKey, Record<Locale, string>>;

const paths = Object.values(serviceTranslationPaths).flatMap((group) => Object.values(group));
if (new Set(paths).size !== paths.length || paths.some((path) => !/^\/[a-z0-9/-]+$/.test(path))) {
  throw new Error("Service translation paths must be unique ASCII URLs");
}

export function findServiceTranslationGroup(path: string) {
  return translatedServiceKeys.find((key) => Object.values(serviceTranslationPaths[key]).includes(path));
}

export function getTranslatedServiceHref(href: string, locale: Locale) {
  if (!href.startsWith("/")) return href;
  const url = new URL(href, "https://www.pinturatorrevieja.com");
  const hubTopics: Record<string, TranslatedServiceKey> = { "#body-repair": "body", "#car-painting": "paint", "#bumper-repair": "bumper" };
  const hubTopic = url.pathname.endsWith("/servicios") ? hubTopics[url.hash] : undefined;
  const group = findServiceTranslationGroup(url.pathname) ?? hubTopic;
  return group ? `${serviceTranslationPaths[group][locale]}${url.search}${hubTopic ? "" : url.hash}` : href;
}
