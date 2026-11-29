import { locales, type Locale } from "@/config/locales";

export const existingCityHubLocales: readonly Locale[] = ["es", "en", "ru", "uk", "de"];
export const newCityHubLocales = locales.filter((locale) => !existingCityHubLocales.includes(locale));
export const citiesHubPaths = {
  es: "/ciudades", de: "/de/ciudades", en: "/en/ciudades", ru: "/ru/ciudades", uk: "/uk/ciudades",
  ...Object.fromEntries(newCityHubLocales.map((locale) => [locale, `/${locale}/ciudades`])),
} as Record<Locale, string>;
