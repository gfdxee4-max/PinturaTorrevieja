import { ChevronDown, Globe2 } from "lucide-react";
import { LanguageLink } from "@/components/ui/language-link";
import { languageNames, locales, shortLanguageNames, type Locale } from "@/config/i18n";
import { interfaceTranslations } from "@/config/interface-i18n";

export function LanguageSwitcher({ locale, paths }: {
  locale: Locale;
  paths: Partial<Record<Locale, string>>;
}) {
  return (
    <details className="group relative" data-language-switcher>
      <summary aria-label={`${shortLanguageNames[locale]} — ${interfaceTranslations[locale].languageMenu}`} className="flex h-11 cursor-pointer list-none items-center gap-1.5 border border-white/20 bg-black/60 px-2 text-xs font-semibold uppercase tracking-[0.08em] text-white outline-none transition hover:border-white/45 focus-visible:ring-2 focus-visible:ring-white sm:gap-2 sm:px-3 [&::-webkit-details-marker]:hidden">
        <Globe2 className="hidden size-4 text-white/68 sm:block" aria-hidden="true" />
        <span>{shortLanguageNames[locale]}</span>
        <ChevronDown className="size-3.5 text-white/55 transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <nav aria-label={`${shortLanguageNames[locale]} — ${interfaceTranslations[locale].languageMenu}`} className="absolute right-0 top-[calc(100%+0.6rem)] z-[60] grid max-h-[min(60dvh,32rem)] w-56 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain border border-white/16 bg-black/[0.98] p-1 shadow-soft backdrop-blur-xl">
        {locales.map((item) => {
          const content = <><span lang={item}>{languageNames[item]}</span><span className="font-bold uppercase tracking-[0.12em] text-white/42">{shortLanguageNames[item]}</span></>;
          return paths[item] ? (
            <LanguageLink key={item} prefetch={false} href={paths[item]!} targetLocale={item} hrefLang={item} data-language-option={item} aria-current={item === locale ? "page" : undefined} className="flex items-center justify-between px-3 py-3 text-xs font-semibold text-white/66 transition hover:bg-white/[0.07] hover:text-white focus-visible:outline focus-visible:outline-white aria-[current=page]:bg-redline/15 aria-[current=page]:text-white">{content}</LanguageLink>
          ) : (
            <span key={item} data-language-option={item} aria-disabled="true" className="flex cursor-not-allowed items-center justify-between px-3 py-3 text-xs font-semibold text-white/30">{content}</span>
          );
        })}
      </nav>
    </details>
  );
}
