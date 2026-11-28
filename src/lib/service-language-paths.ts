import type { Locale } from "@/config/i18n";
import { getLocalizedServicePath, localizedServicePages } from "@/config/localized-service-pages";

const spanishServicePaths = {
  body: "/servicios/reparacion-carroceria",
  paint: "/servicios/pintura-coche",
  bumper: "/servicios/pintar-paragolpes",
} as const;

export function getServiceLanguagePaths(path: string): Partial<Record<Locale, string>> {
  const page = localizedServicePages.find((item) => getLocalizedServicePath(item) === path);
  const key = page?.key ?? (Object.keys(spanishServicePaths) as (keyof typeof spanishServicePaths)[])
    .find((item) => spanishServicePaths[item] === path);
  if (!key) return {};
  const paths: Partial<Record<Locale, string>> = Object.fromEntries(
    localizedServicePages.filter((item) => item.key === key)
      .map((item) => [item.locale, getLocalizedServicePath(item)]),
  );
  if (key in spanishServicePaths) paths.es = spanishServicePaths[key as keyof typeof spanishServicePaths];
  return paths;
}
