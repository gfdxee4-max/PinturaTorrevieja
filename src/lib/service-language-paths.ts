import type { Locale } from "@/config/i18n";
import { getLocalizedServicePath, localizedServicePages } from "@/config/localized-service-pages";
import { findServiceTranslationGroup, serviceTranslationPaths } from "@/config/service-translation-paths";

export function getServiceLanguagePaths(path: string): Partial<Record<Locale, string>> {
  const group = findServiceTranslationGroup(path);
  if (group) return serviceTranslationPaths[group];
  const page = localizedServicePages.find((item) => getLocalizedServicePath(item) === path);
  const key = page?.key;
  if (!key) return {};
  const paths: Partial<Record<Locale, string>> = Object.fromEntries(
    localizedServicePages.filter((item) => item.key === key)
      .map((item) => [item.locale, getLocalizedServicePath(item)]),
  );
  return paths;
}
