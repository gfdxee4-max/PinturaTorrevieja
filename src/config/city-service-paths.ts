import { locales, type Locale } from "@/config/locales";
export const cityKeys = ["orihuela-costa", "guardamar-del-segura", "ciudad-quesada", "la-mata", "alicante", "elche"] as const;
export type CityKey = (typeof cityKeys)[number];
export const cityNames: Record<CityKey, string> = { "orihuela-costa": "Orihuela Costa", "guardamar-del-segura": "Guardamar del Segura", "ciudad-quesada": "Ciudad Quesada", "la-mata": "La Mata", alicante: "Alicante / Alacant", elche: "Elche / Elx" };
export const cityServicePaths = Object.fromEntries(cityKeys.map(city => [city, Object.fromEntries(locales.map(locale => [locale, locale === "es" ? `/ciudades/${city}` : `/${locale}/ciudades/${city}`]))])) as Record<CityKey, Record<Locale,string>>;
export function cityServiceLinks(locale: Locale) { return cityKeys.map(city=>({href:cityServicePaths[city][locale],label:cityNames[city]})); }
