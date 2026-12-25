import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/config/i18n";
import { getProjectPath, getProjectsPath, projectsTranslations } from "@/config/projects-i18n";
import { comparisonSectionTranslations } from "@/config/service-section-i18n";
import { getProjectsNewestFirst } from "@/data/projects";
import { HomeProjectGalleryGrid } from "@/components/sections/home-project-gallery-grid";

const gallery = getProjectsNewestFirst().slice(0, 10);
const pairSizes = "(min-width: 1280px) 157px, (min-width: 1024px) 12vw, (min-width: 768px) 16vw, 24vw";
const singleSizes = "(min-width: 1280px) 314px, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw";

export function ServicesSection({ locale }: { locale: Locale }) {
  const copy = projectsTranslations[locale];
  const comparison = comparisonSectionTranslations[locale];
  const projectsPath = getProjectsPath(locale);

  return (
    <Section id="services" className="relative isolate scroll-mt-24 overflow-hidden border-b border-white/[0.08] bg-[#030303] py-12 sm:py-16 lg:py-12">
      <Container className="!max-w-none !px-3 sm:!px-5 lg:!px-6">
        <header className="mx-auto mb-7 text-center sm:mb-9 lg:mb-7">
          <h2 className="font-serif text-[clamp(2.55rem,5.6vw,6.1rem)] font-normal uppercase leading-[0.94] tracking-normal text-white">
            <span className="text-redline">{comparison.titleStart}</span>{" "}
            <span className="silver-text">{comparison.titleMiddle}</span>{" "}
            <span className="text-redline">{comparison.titleEnd}</span>
          </h2>
          <span className="mx-auto mt-5 block h-px w-40 bg-[linear-gradient(90deg,transparent,#d60000,transparent)] sm:mt-6 sm:w-48" />
          <p className="mt-5 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-white/58 sm:text-xs sm:tracking-[0.38em]">
            {comparison.subtitle}
          </p>
        </header>

        <HomeProjectGalleryGrid>
          {gallery.map(project => {
            const paired = "beforeImage" in project;
            const caption = project.vehicle === "PaintLab" ? project.category[locale] : project.vehicle;
            return (
              <li key={project.slug} className="min-w-0">
                <Link
                  href={getProjectPath(locale, project.slug)}
                  aria-description={project.headline[locale]}
                  prefetch={false}
                  className="group flex h-full flex-col overflow-hidden rounded-md border border-white/20 bg-white/[0.04] transition hover:border-redline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <div className={`grid aspect-[3/1] overflow-hidden bg-black sm:aspect-[5/2] ${paired ? "grid-cols-2" : "grid-cols-1"}`}>
                    {paired ? (
                      <div className="relative min-h-0 min-w-0 overflow-hidden border-r border-redline">
                        <Image src={project.beforeImage} alt={project.altBefore[locale]} width={project.beforeImageWidth} height={project.beforeImageHeight} loading="lazy" sizes={pairSizes} className="h-full w-full object-cover" style={{ objectPosition: project.beforeObjectPosition }} />
                        <span className="absolute bottom-1 left-1 max-w-[calc(100%-0.5rem)] rounded-sm bg-black/85 px-1.5 py-0.5 text-[0.625rem] font-semibold leading-tight text-white [overflow-wrap:anywhere]">{copy.before}</span>
                      </div>
                    ) : null}
                    <div className="relative min-h-0 min-w-0 overflow-hidden">
                      <Image src={project.afterImage} alt={project.altAfter[locale]} width={project.afterImageWidth} height={project.afterImageHeight} loading="lazy" sizes={paired ? pairSizes : singleSizes} className="h-full w-full object-cover" style={{ objectPosition: project.afterObjectPosition }} />
                      <span className="absolute bottom-1 right-1 max-w-[calc(100%-0.5rem)] rounded-sm bg-black/85 px-1.5 py-0.5 text-[0.625rem] font-semibold leading-tight text-white [overflow-wrap:anywhere]">{copy.after}</span>
                    </div>
                  </div>
                  <span className="flex flex-1 items-center justify-between gap-1.5 px-2.5 py-2 text-xs font-semibold leading-snug text-white group-hover:text-[#ff6262] [overflow-wrap:anywhere] sm:text-sm">
                    {caption}
                    <ArrowRight className="size-3.5 shrink-0 text-redline" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </HomeProjectGalleryGrid>

        <div className="mx-auto mt-6 max-w-3xl text-center">
          <Link
            href={projectsPath}
            className="mx-auto inline-flex min-h-12 w-full max-w-xl items-center justify-center gap-4 rounded-[7px] bg-redline px-4 py-2 text-sm font-semibold uppercase tracking-[0.04em] text-white transition hover:bg-[#ef0000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-redline focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-base"
          >
            {comparison.viewAllLabel}
            <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
