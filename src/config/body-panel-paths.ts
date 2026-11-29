import { locales, type Locale } from "@/config/locales";
import { panelTopics, type PanelTopic } from "@/config/body-panel-locales/types";

const slugs: Record<Locale, readonly [string, string, string, string, string, string]> = {
  es: ["reparacion-pintura-techo", "reparacion-aleta-cuarto-trasero", "reparacion-pintura-porton-maletero", "reparacion-estribos-pasos-rueda", "soldadura-reparacion-oxido", "proteccion-bajos-anticorrosion"],
  en: ["car-roof-repair-painting", "rear-quarter-panel-repair", "boot-lid-tailgate-repair-painting", "sill-wheel-arch-repair", "body-welding-rust-repair", "underbody-protection-rust-treatment"],
  ru: ["remont-pokraska-kryshi", "remont-zadnego-kryla-chetverti", "remont-pokraska-bagazhnika-pyatoy-dveri", "remont-porogov-arok", "kuzovnaya-svarka-remont-rzhavchiny", "antikorrozionnaya-obrabotka-dnishcha"],
  uk: ["remont-farbuvannya-dakhu", "remont-zadnoho-kryla-chverti", "remont-farbuvannya-bahazhnyka", "remont-porohiv-arok", "kuzovna-zvarka-remont-irzhi", "antykoroziyna-obrobka-dnyshcha"],
  de: ["autodach-reparatur-lackierung", "seitenteil-reparatur", "heckklappe-kofferraumdeckel-reparatur", "schweller-radlauf-reparatur", "karosserie-schweissen-rostreparatur", "unterbodenschutz-rostbehandlung"],
  fr: ["reparation-peinture-toit", "reparation-aile-arriere", "reparation-peinture-hayon-coffre", "reparation-bas-caisse-passages-roue", "soudure-carrosserie-corrosion", "protection-soubassement-anticorrosion"],
  pl: ["naprawa-lakierowanie-dachu", "naprawa-tylnego-blotnika", "naprawa-lakierowanie-klapy-bagaznika", "naprawa-progow-nadkoli", "spawanie-karoserii-naprawa-korozji", "zabezpieczenie-antykorozyjne-podwozia"],
  nl: ["autodak-herstellen-spuiten", "achterscherm-herstellen", "achterklep-kofferdeksel-herstellen", "dorpels-wielranden-herstellen", "carrosserielassen-roestherstel", "bodembescherming-roestbehandeling"],
  it: ["riparazione-verniciatura-tetto", "riparazione-parafango-posteriore", "riparazione-verniciatura-portellone-baule", "riparazione-sottoporta-passaruota", "saldatura-carrozzeria-ruggine", "protezione-sottoscocca-anticorrosione"],
  nb: ["reparasjon-lakkering-biltak", "reparasjon-bakskjerm", "reparasjon-lakkering-bakluke", "reparasjon-kanaler-hjulbuer", "karosserisveising-rustreparasjon", "understellsbehandling-rustbeskyttelse"],
  fi: ["auton-katon-korjaus-maalaus", "takalokasuojan-korjaus", "takaluukun-korjaus-maalaus", "helmojen-pyorankaarien-korjaus", "korihitsaus-ruostekorjaus", "alustan-ruostesuojaus"],
  da: ["reparation-lakering-biltag", "reparation-bagskaerm", "reparation-lakering-bagklap", "reparation-paneler-hjulbuer", "karrosserisvejsning-rustreparation", "undervognsbehandling-rustbeskyttelse"],
  sv: ["reparation-lackering-biltak", "reparation-bakskarm", "reparation-lackering-baklucka", "reparation-trosklar-hjulhuskanter", "karosserisvetsning-rostlagning", "underredsbehandling-rostskydd"],
  sk: ["oprava-lakovanie-strechy", "oprava-zadneho-blatnika", "oprava-lakovanie-veka-kufra", "oprava-prahov-lemov", "zvaranie-karoserie-korozia", "antikorozna-ochrana-podvozka"],
  hu: ["autoteto-javitas-fenyezes", "hatso-sarvedo-javitas", "csomagterajto-javitas-fenyezes", "kuszob-kerekiv-javitas", "karosszeriahegesztes-rozsdajavitas", "alvazvedelem-rozsdakezeles"],
  bg: ["remont-boyadisvane-pokriv", "remont-zaden-kalnik", "remont-boyadisvane-kapak-bagazhnik", "remont-pragove-vezhdi", "zavaryavane-karoseriya-razhda", "antikorozionna-zashtita-dano"],
  pt: ["reparacao-pintura-tejadilho", "reparacao-guarda-lamas-traseiro", "reparacao-pintura-tampa-mala", "reparacao-embaladeiras-cavas-roda", "soldadura-carrocaria-ferrugem", "protecao-anticorrosiva-fundo"],
  el: ["episkevi-vafi-ouranou", "episkevi-piso-fterou", "episkevi-vafi-portbagkaz", "episkevi-marspied-tholon", "sygkollisi-amaxomatos-skouria", "antiskoriaki-prostasia-patomatos"],
  cs: ["oprava-lakovani-strechy", "oprava-zadniho-blatniku", "oprava-lakovani-vika-kufru", "oprava-prahu-lemu", "svarovani-karoserie-koroze", "antikorozni-ochrana-podvozku"],
};

export const bodyPanelPaths = Object.fromEntries(panelTopics.map((topic, index) => [topic,
  Object.fromEntries(locales.map((locale) => [locale, locale === "es" ? `/servicios/${slugs[locale][index]}` : `/${locale}/${slugs[locale][index]}-torrevieja`])),
])) as Record<PanelTopic, Record<Locale, string>>;

const paths = Object.values(bodyPanelPaths).flatMap(Object.values);
if (paths.length !== locales.length * panelTopics.length || new Set(paths).size !== paths.length || paths.some(p => !/^\/[a-z0-9/-]+$/.test(p))) {
  throw new Error("Body panel routes must be complete, unique ASCII URLs");
}

export function findBodyPanelTopic(path: string) {
  return panelTopics.find(topic => Object.values(bodyPanelPaths[topic]).includes(path));
}
