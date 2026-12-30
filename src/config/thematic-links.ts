import type { Locale } from "@/config/locales";
import { translatedServiceKeys } from "@/config/service-translation-paths";
import { getCityServiceLinks } from "@/config/city-service-pages";
import { cityServicePaths, cityNames, type CityKey } from "@/config/city-service-paths";
import { citiesHubPaths } from "@/config/geography-paths";
import { architectureHubUi } from "@/config/architecture-hub-i18n";
import { projects } from "@/data/projects";
import { getProjectPath } from "@/config/projects-i18n";

const keys = [...translatedServiceKeys, "insurance", "wheels", "frame", "roof", "quarter", "tailgate", "sills", "metal", "underbody"] as const;
type Key = (typeof keys)[number];
const projectServices: Record<string, readonly Key[]> = {
  "restauracion-carroceria-danos-graves-torrevieja": ["body", "quarter", "roof", "bonnet"],
  "reparacion-aleta-delantera-nissan-qashqai": ["wing", "paint"],
  "reparacion-pintura-aleta-trasera-tesla-model-3": ["quarter", "paint"],
  "fiat-500-reparacion-puerta-aleta-estribo": ["door", "sills", "body"],
  "polnaya-pokraska-bmw-e46-cabriolet-torrevieja": ["fullPaint", "paint"],
  "remont-pokraska-zadney-dveri-mercedes-v-class-torrevieja": ["door", "body"],
  "reparacion-pintura-paragolpes-delantero-nissan-juke-torrevieja": ["bumper"],
  "tratamiento-anticorrosivo-proteccion-bajos-torrevieja": ["underbody"],
  "reparacion-pintura-puerta-nissan-torrevieja": ["door", "body"],
  "reparacion-pintura-aleta-delantera-bmw-torrevieja": ["wing", "body"],
  "restauracion-llantas-bmw-torrevieja": ["wheels"],
  "reparacion-pintura-puerta-volkswagen-touran-torrevieja": ["door", "body"],
  "reparacion-pintura-paragolpes-trasero-bmw-x5-torrevieja": ["bumper"],
};
const related: Partial<Record<Key, readonly Key[]>> = {
  body: ["paint", "frame", "insurance"], paint: ["body", "fullPaint"],
  frame: ["body", "metal", "quarter", "sills"], insurance: ["body", "frame"],
  fullPaint: ["body", "roof", "bonnet", "door"], quarter: ["metal", "frame"],
  wing: ["quarter", "body"], metal: ["sills", "underbody"], sills: ["metal", "underbody"],
  underbody: ["metal", "sills"], roof: ["paint", "fullPaint"],
};
const areas: Partial<Record<Key, readonly CityKey[]>> = {
  body: ["alicante", "orihuela-costa"], frame: ["alicante", "elche"],
  insurance: ["alicante", "ciudad-quesada"], metal: ["elche", "guardamar-del-segura"],
  fullPaint: ["alicante", "ciudad-quesada"], paint: ["elche", "orihuela-costa"],
  underbody: ["guardamar-del-segura", "la-mata"], door: ["orihuela-costa", "la-mata"],
};
export function getThematicServiceLinks(locale: Locale, serviceKeys: readonly Key[]) {
  const links = getCityServiceLinks(locale);
  return serviceKeys.map(key => links[keys.indexOf(key)]);
}
export function getProjectServiceLinks(locale: Locale, slug: string) {
  return getThematicServiceLinks(locale, projectServices[slug] ?? []);
}
export function getProjectServiceCategory(slug: string) {
  return projectServices[slug]?.[0];
}
export function projectLinks(locale: Locale, items: readonly (typeof projects)[number][]) {
  return items.map(project => ({ href: getProjectPath(locale, project.slug), label: project.headline[locale] }));
}
export function getServiceConnections(locale: Locale, path: string) {
  const index = getCityServiceLinks(locale).findIndex(link => link.href === path);
  if (index < 0) return undefined;
  const key = keys[index];
  return {
    category: key,
    services: getThematicServiceLinks(locale, related[key] ?? []),
    areas: (areas[key] ?? []).map(city => ({ href: cityServicePaths[city][locale], label: cityNames[city] })),
    projects: projects.filter(project => projectServices[project.slug]?.includes(key)),
    directory: { href: citiesHubPaths[locale], label: architectureHubUi[locale].cities },
  };
}
