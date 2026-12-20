import Link from "next/link";
import { interfaceTranslations } from "@/config/interface-i18n";
import { BrandDirectorySection } from "@/components/sections/brand-directory-section";
import { CityServiceSection } from "@/components/sections/city-service-section";
import { TerritoryDirectorySection } from "@/components/sections/territory-directory-section";
import { ServiceAreaSection } from "@/components/sections/service-area-section";
import { WorkshopProjectsSection } from "@/components/sections/workshop-projects-section";
import { NissanJukeComparison } from "@/components/projects/nissan-juke-comparison";
import { nissanJukeProject } from "@/data/nissan-juke-project";
import { informationPaths } from "@/config/information-paths";
import { getProjectPath } from "@/config/projects-i18n";
import { getServiceConnections, getThematicServiceLinks } from "@/config/thematic-links";
import { ThematicLinks } from "@/components/ui/thematic-links";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Menu,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { BrandLogo } from "@/components/ui/brand-logo";
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { getServiceLanguagePaths } from "@/lib/service-language-paths";
import {
  type ArchitecturePage as ArchitecturePageData,
  getArchitectureStructuredData,
  getArchitectureWhatsappUrl,
} from "@/config/architecture";
import {
  architectureHubUi,
  getArchitectureHubNavItems,
  getArchitectureHubPath,
  isArchitectureHubLocale,
} from "@/config/architecture-hub-i18n";
import { siteConfig } from "@/config/site";
import { dictionaries } from "@/config/i18n";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { CookieSettingsButton } from "@/components/layout/cookie-consent";
import { cookieConsentCopy } from "@/config/cookie-consent-copy";
import { newWheelHubLocales } from "@/config/new-wheel-hubs";
import { getServicePhotoPrompt, serviceTopicCopy } from "@/config/service-topic-copy";
import { serviceTranslationCopy } from "@/config/service-translations";

type ArchitecturePageProps = {
  page: ArchitecturePageData;
};

export function ArchitecturePage({ page }: ArchitecturePageProps) {
  const requestedLocale = page.locale ?? "es";
  const locale = isArchitectureHubLocale(requestedLocale) ? requestedLocale : "es";
  const whatsappUrl = page.whatsappMessage || locale === "es"
    ? getArchitectureWhatsappUrl(page)
    : createWhatsAppUrl(`${dictionaries[locale].whatsapp}\n\n${page.h1}`);
  const ui = architectureHubUi[locale];
  const compactNavigation = locale !== "es" || page.coverageAreas || page.serviceTopic || page.brandDirectory || page.informationKind;
  const compactHeading = page.serviceTopic || page.brandDirectory || page.informationKind;
  const navItems = getArchitectureHubNavItems(locale).filter((item) => !compactNavigation || item.href !== "/sobre-nosotros");
  const homeHref = locale === "es" ? "/es" : `/${locale}`;
  const servicesHref = getArchitectureHubPath(locale, "services");
  const contactHref = informationPaths.contact[locale];
  const connections = getServiceConnections(locale, page.path);
  const jukeCasePath = page.path === "/servicios/pintar-paragolpes" ? getProjectPath(locale, nissanJukeProject.slug) : undefined;
  const jukeCaseLink = page.links.slice(0, 5).find(link => link.href === jukeCasePath);
  const photoPrompt = getServicePhotoPrompt(locale, connections?.category);
  const usesSharedServiceCopy = locale !== "es" && connections && connections.category !== "wheels"
    && newWheelHubLocales.some(item => item === locale);
  const informationHeading = usesSharedServiceCopy
    ? serviceTopicCopy[locale].details ?? page.serviceLabel ?? page.eyebrow
    : newWheelHubLocales.some(item => item === locale) ? serviceTopicCopy[locale].details ?? page.h1 : ui.informationHeading;
  const estimateHeading = photoPrompt ?? (usesSharedServiceCopy ? serviceTranslationCopy[locale].cta : ui.sendPhotos);
  const leadType = page.cityKey ? "city" : page.informationKind ?? (page.hubKind === "services" ? "service_hub" :
    page.hubKind === "cities" ? "city_hub" : page.brandDirectory ? "brands" : connections ? "service" : "other");
  const existingLinks = new Set([...page.links, ...page.sections.flatMap(section => section.links ?? [])].map(link => link.href));
  const contextualLinks = [
    ...(connections?.services ?? []), ...(connections?.areas ?? []), ...(connections?.areas.length ? [connections.directory] : []),
    ...(connections?.projects ?? []).map(project => ({
      href: getProjectPath(locale, project.slug), label: project.headline[locale],
      text: page.path === "/servicios/pintura-coche" && locale === "es" && project.slug === "reparacion-pintura-aleta-trasera-tesla-model-3"
        ? "En este Tesla Model 3 se reparó y pintó la aleta trasera izquierda. Fíjate en cómo queda el acabado de la zona reparada junto a las piezas contiguas."
        : undefined,
    })),
  ].filter(link => !existingLinks.has(link.href));
  const infoFaqLinks = new Map([
    [0, getThematicServiceLinks(locale, ["body"])], [2, getThematicServiceLinks(locale, ["frame"])],
    [3, [{ href: contactHref, label: ui.contact }]], [10, getThematicServiceLinks(locale, ["fullPaint"])],
    [11, getThematicServiceLinks(locale, ["metal"])], [12, getThematicServiceLinks(locale, ["underbody"])],
  ]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/88 backdrop-blur-xl">
        <Container className="flex min-h-[5.8rem] items-center justify-between gap-3 py-3">
          <BrandLogo
            href={homeHref}
            priority
            className="h-[3.8rem] w-[11rem] max-[360px]:w-[8rem] sm:w-[13rem] xl:h-[4.25rem] xl:w-[13.5rem]"
          />

          <nav className={`hidden min-w-0 items-center gap-4 xl:gap-6 ${compactNavigation ? "xl:flex" : "lg:flex"}`} aria-label={ui.navigation}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[0.68rem] font-black uppercase tracking-[0.09em] text-white/70 transition hover:text-white xl:text-xs"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <FloatingWhatsApp whatsappUrl={whatsappUrl} locale={locale} />
            <LanguageSwitcher locale={locale} paths={{ ...getServiceLanguagePaths(page.path), ...page.alternatePaths, [locale]: page.path }} />

            <details className={`group relative ${compactNavigation ? "xl:hidden" : "lg:hidden"}`}>
              <summary
                className="flex size-11 cursor-pointer list-none items-center justify-center border border-white/20 bg-black/60 text-white outline-none transition hover:border-white/45 [&::-webkit-details-marker]:hidden"
                aria-label={ui.menu}
              >
                <Menu className="size-5" aria-hidden="true" />
              </summary>
              <nav
                aria-label={ui.navigation}
                className="absolute right-0 top-[calc(100%+0.6rem)] z-[60] grid w-56 border border-white/16 bg-black/[0.98] p-2 shadow-soft"
              >
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="border-b border-white/[0.08] px-3 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white/72 transition last:border-b-0 hover:bg-white/[0.06] hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </details>
          </div>
        </Container>
      </header>

      <main data-lead-type={leadType} data-lead-service={connections?.category} data-lead-city={page.cityKey} className="bg-black text-white [overflow-wrap:anywhere]">
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_20%,rgba(229,9,20,0.2),transparent_28%),linear-gradient(90deg,#000_0%,rgba(0,0,0,0.94)_42%,rgba(0,0,0,0.5)_100%)]" />
          <Container className="relative grid min-h-[34rem] grid-cols-1 items-center gap-8 py-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:py-20">
            <div className="min-w-0 max-w-3xl [overflow-wrap:anywhere]">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#ff4d4d]">
                {page.eyebrow}
              </p>
              <h1 lang={compactHeading ? locale : undefined} className={`silver-text mt-5 font-black uppercase tracking-normal ${compactHeading ? "hyphens-auto text-3xl leading-[1.05] sm:text-4xl xl:text-5xl" : "text-[clamp(2.6rem,6.2vw,6rem)] leading-[0.92]"}`}>
                {page.h1}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/76 sm:text-xl">
                {page.lead}
              </p>
              <div className={compactHeading ? "mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2" : "mt-9 flex flex-col gap-3 sm:flex-row"}>
                <Link
                  href={whatsappUrl}
                  data-lead-position="hero"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex ${page.informationKind ? "min-h-14 py-3 text-center sm:col-span-2" : "h-14"} items-center justify-center gap-3 rounded bg-redline px-6 text-sm font-black uppercase tracking-[0.06em] text-white shadow-red transition hover:-translate-y-0.5 hover:bg-[#ff101b]${page.serviceTopic ? " sm:col-span-2" : ""}`}
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  {page.cta}
                </Link>
                <Link
                  href={servicesHref}
                  className="inline-flex h-14 items-center justify-center gap-3 rounded border border-white/22 px-6 text-sm font-black uppercase tracking-[0.06em] text-white transition hover:border-white/55"
                >
                  {ui.services}
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
                <Link
                  href={`tel:${siteConfig.telephone.replace(/\s/g, "")}`}
                  data-lead-position="hero"
                  className="inline-flex h-14 items-center justify-center gap-3 rounded border border-white/22 px-6 text-sm font-black uppercase tracking-[0.06em] text-white transition hover:border-white/55"
                >
                  <Phone className="size-5" aria-hidden="true" />
                  {ui.call}
                </Link>
              </div>
            </div>
            <div className="rounded border border-white/12 bg-white/[0.035] p-6 shadow-soft sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/52">
                {ui.internalLinks}
              </p>
              <div className="mt-5 grid gap-3">
                {page.links.slice(0, 5).map((item, index) => item === jukeCaseLink ? null : (
                  <Link
                    prefetch={false}
                    key={`${item.href}:${index}`}
                    href={item.href}
                    className="group rounded border border-white/12 bg-black/30 p-4 transition hover:border-redline/70"
                  >
                    <span className="flex items-center justify-between gap-4 text-base font-black uppercase leading-6 text-white">
                      {item.label}
                      <ArrowRight
                        className="size-4 shrink-0 text-redline transition group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                    {item.text ? (
                      <span className="mt-2 block text-sm leading-6 text-white/62">{item.text}</span>
                    ) : null}
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="border-b border-white/10 py-12 sm:py-16">
          <Container>
            {jukeCaseLink && jukeCasePath ? (
              <article className="mb-8 max-w-[42rem] overflow-hidden rounded-[6px] border border-white/14 bg-[#0a0a0a]">
                <h3 className="p-3 text-lg font-semibold">{nissanJukeProject.title[locale]}</h3>
                <NissanJukeComparison
                  locale={locale}
                  sizes="(min-width: 736px) 317px, (min-width: 640px) calc(50vw - 51px), calc(100vw - 66px)"
                />
                <div className="px-3 pb-3"><ThematicLinks prefetch={false} links={[{ ...jukeCaseLink, href: jukeCasePath }]} /></div>
              </article>
            ) : null}
            <div className="grid gap-7 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <Link
                  href={homeHref}
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-white/58 transition hover:text-white"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  {ui.home}
                </Link>
                <h2 className="mt-5 text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
                  {informationHeading}
                </h2>
                <p className="mt-5 text-base leading-7 text-white/64">
                  {ui.informationText}
                </p>
              </div>
              <div className="grid gap-5">
                {page.sections.map((section) => (
                  <article
                    key={section.heading}
                    id={section.id}
                    className="rounded border border-white/12 bg-white/[0.03] p-6 sm:p-7"
                  >
                    <h2 className="text-2xl font-black uppercase leading-tight text-white">
                      {section.heading}
                    </h2>
                    <div className="mt-5 space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-base leading-8 text-white/72">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    {section.links?.length ? (
                      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm leading-6">
                        {section.links.map((link) => (
                          <li key={link.href} className="min-w-0">
                            <Link prefetch={false} href={link.href} className="text-white/80 underline decoration-redline/70 underline-offset-4 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-redline">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {(page.hubKind === "cities" || page.cityKey) && <TerritoryDirectorySection locale={locale} city={page.cityKey} />}
        {page.cityKey ? <CityServiceSection locale={locale} city={page.cityKey} /> : null}
        {page.informationKind === "about" ? <WorkshopProjectsSection locale={locale} /> : null}
        {page.brandDirectory ? <BrandDirectorySection locale={locale} /> : null}
        {page.links.length > 5 ? (
          <section className="border-b border-white/10 py-12 sm:py-16">
            <Container>
              <h2 className="text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
                {ui.relatedPages}
              </h2>
              <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {page.links.slice(5).map((item, index) => (
                  <Link
                    prefetch={false}
                    key={`${item.href}:${index}`}
                    href={item.href}
                    className="group rounded border border-white/12 bg-white/[0.035] p-5 transition hover:border-redline/70"
                  >
                    <span className="flex items-center justify-between gap-4 text-lg font-black uppercase leading-6 text-white">
                      {item.label}
                      <ArrowRight
                        className="size-5 shrink-0 text-redline transition group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                    {item.text ? (
                      <span className="mt-3 block text-sm leading-6 text-white/68">{item.text}</span>
                    ) : null}
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {page.serviceArea ? <ServiceAreaSection content={page.serviceArea} whatsappUrl={whatsappUrl} /> : null}

        {page.faq?.length ? (
          <section id="faq" className="border-b border-white/10 py-12 sm:py-16">
            <Container>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ff4d4d]">FAQ</p>
                <h2 className="mt-4 text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
                  {ui.faqHeading}
                </h2>
              </div>
              <div className="mt-8 grid gap-3 md:grid-cols-2">
                {page.faq.map((item, index) => (
                  <article
                    key={item.question}
                    className="rounded border border-white/12 bg-white/[0.035] p-5"
                  >
                    <Check className="size-6 text-redline" aria-hidden="true" />
                    <h3 className="mt-4 text-base font-black leading-6 text-white">
                      {item.question}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/68">{item.answer}</p>
                    {page.informationKind === "faq" ? <ThematicLinks prefetch={false} links={infoFaqLinks.get(index) ?? []} /> : null}
                  </article>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        {contextualLinks.length ? <section className="border-b border-white/10 py-8"><Container><h2 className="text-xl font-semibold">{ui.relatedPages}</h2><ThematicLinks prefetch={false} links={contextualLinks} /></Container></section> : null}
        <section className="py-12 sm:py-16">
          <Container>
            <div className="rounded border border-white/12 bg-[linear-gradient(135deg,rgba(255,255,255,0.07),rgba(255,255,255,0.018))] p-7 sm:p-9">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/58">
                {ui.consultation}
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
                {estimateHeading}
              </h2>
              <Link
                href={whatsappUrl}
                data-lead-position="estimate"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-12 max-w-full items-center justify-center gap-3 rounded bg-redline px-6 py-2 text-center text-xs font-black uppercase tracking-[0.06em] text-white shadow-red transition hover:-translate-y-0.5 hover:bg-[#ff101b]"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                {page.cta}
              </Link>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black py-8">
        <Container className="flex flex-col gap-4 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo href={homeHref} className="h-[4rem] w-[12rem]" />
          <nav aria-label={interfaceTranslations[locale].footerNavigation} className="flex flex-wrap gap-x-6 gap-y-3">
            {[{href:informationPaths.about[locale],label:ui.about},{href:informationPaths.faq[locale],label:ui.faq},{href:contactHref,label:ui.contact}].map(item=><Link key={item.href} href={item.href} className="font-bold text-white/70 transition hover:text-white">{item.label}</Link>)}
          </nav>
          <CookieSettingsButton label={cookieConsentCopy[locale][0]} />
        </Container>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getArchitectureStructuredData(page)) }}
      />
    </>
  );
}
