import Link from "next/link";
import { Menu } from "lucide-react";
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Container } from "@/components/ui/container";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { SocialLinks } from "@/components/ui/social-links";
import {
  type Dictionary,
  locales,
  type Locale,
  localizedPath,
} from "@/config/i18n";
import { interfaceTranslations } from "@/config/interface-i18n";
import { informationPaths } from "@/config/information-paths";
import { getProjectsPath, projectsTranslations } from "@/config/projects-i18n";

type HeaderProps = {
  dictionary: Dictionary;
  locale: Locale;
  whatsappUrl?: string;
  activeItem?: "home" | "services" | "works" | "booking";
  languagePath?: (locale: Locale) => string | undefined;
};

export function Header({ dictionary, locale, whatsappUrl, activeItem = "home", languagePath }: HeaderProps) {
  const ui = interfaceTranslations[locale];
  const homePath = localizedPath(locale);
  const navItems = [
    { id: "home" as const, label: dictionary.nav.home, href: homePath },
    { id: "services" as const, label: dictionary.nav.services, href: `${homePath}#services` },
    { id: "works" as const, label: projectsTranslations[locale].navLabel, href: getProjectsPath(locale) },
    { id: "booking" as const, label: dictionary.nav.booking, href: informationPaths.contact[locale] },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.09] bg-[#050505]/95 backdrop-blur-xl">
      <Container className="flex h-[5.25rem] items-center justify-between gap-2 px-4 sm:px-8 lg:h-[6.5rem] lg:px-12 xl:px-16">
        <BrandLogo href={homePath} sizes="(min-width: 640px) 240px, 148px" className="h-[3.2rem] w-[9.25rem] sm:w-[13rem] lg:h-[5rem] lg:w-[13.5rem] xl:w-[17rem]" />

        <nav aria-label={ui.mainNavigation} className="hidden min-w-0 items-center gap-4 lg:flex xl:gap-12">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-4 text-[0.78rem] font-medium uppercase tracking-[0.13em] text-white/76 transition duration-300 hover:text-white"
            >
              {item.label}
              <span
                className={`absolute inset-x-0 bottom-1 h-[2px] origin-left bg-redline transition duration-300 ${
                  item.id === activeItem ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <SocialLinks variant="desktop" />

          {whatsappUrl && <FloatingWhatsApp whatsappUrl={whatsappUrl} locale={locale} />}
          <LanguageSwitcher locale={locale} paths={Object.fromEntries(locales.map((item) => [item, languagePath ? languagePath(item) : localizedPath(item)]))} />

          <details className="group relative lg:hidden">
            <summary
              className="flex size-11 cursor-pointer list-none items-center justify-center border border-white/20 bg-black/60 text-white outline-none transition hover:border-white/45 [&::-webkit-details-marker]:hidden"
              aria-label={ui.menu}
            >
              <Menu className="size-5" aria-hidden="true" />
            </summary>
            <nav
              aria-label={ui.mainNavigation}
              className="absolute right-0 top-[calc(100%+0.6rem)] z-[60] grid w-56 border border-white/16 bg-black/[0.98] p-2 shadow-soft"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.id === activeItem ? "page" : undefined}
                  className="border-b border-white/[0.08] px-3 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white/72 transition last:border-b-0 hover:bg-white/[0.06] hover:text-white aria-[current=page]:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <SocialLinks variant="mobile" />
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
