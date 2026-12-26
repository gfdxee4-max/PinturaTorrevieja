import { GalleryContact } from "@/components/projects/gallery-contact";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { ProjectVideo } from "@/components/projects/project-video";
import { Container } from "@/components/ui/container";
import { getProjectsPath, projectsTranslations } from "@/config/projects-i18n";
import type { Locale } from "@/config/locales";
import type { Project, ProjectLink } from "@/data/projects";
import { getTranslatedServiceHref } from "@/config/service-translation-paths";

type ComparisonProject = Extract<Project, { beforeImage: string }>;

export function ProjectRepairStory({ project, locale, whatsappUrl, relatedLinks, ctaText }: { project: ComparisonProject; locale: Locale; whatsappUrl: string; relatedLinks: readonly ProjectLink[]; ctaText: string }) {
  const copy = projectsTranslations[locale];
  return (
    <section className="py-10 sm:py-14 lg:py-16" data-project-story>
      <Container>
        <div className="mx-auto max-w-3xl space-y-10">
          <div data-main-comparison>
            <BeforeAfterSlider
              beforeImage={project.beforeImage} afterImage={project.afterImage}
              beforeAlt={project.altBefore[locale]} afterAlt={project.altAfter[locale]}
              beforeLabel={copy.before} afterLabel={copy.after}
              ariaLabel={`${project.title[locale]} — ${copy.before} / ${copy.after}`}
              aspectClassName="aspect-[3/4]" beforeImageClassName="object-contain" afterImageClassName="object-contain"
              imageQuality={project.imageQuality ?? 90} sizes="(min-width: 864px) 768px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
            />
            <GalleryContact whatsappUrl={whatsappUrl} label={copy.ctaButton} />
          </div>
          <div className="space-y-4 text-base leading-8 text-white/70" data-project-description>
            {project.fullDescription[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <section data-project-services>
            <h2 className="text-xl font-semibold">{copy.services}</h2>
            <ul className="mt-5 grid gap-3">
              {project.services[locale].map((service) => (
                <li key={service} className="grid grid-cols-[1.25rem_1fr] gap-3 text-sm leading-6 text-white/66">
                  <Check className="mt-0.5 size-4 text-redline" aria-hidden="true" />{service}
                </li>
              ))}
            </ul>
          </section>
          {project.comparisons?.map((comparison) => (
            <section key={comparison.id} data-additional-comparison>
              <h2 className="mb-5 text-xl font-semibold">{comparison.title[locale]}</h2>
              <BeforeAfterSlider
                beforeImage={comparison.beforeImage} afterImage={comparison.afterImage}
                beforeAlt={comparison.altBefore[locale]} afterAlt={comparison.altAfter[locale]}
                beforeLabel={copy.before} afterLabel={copy.after}
                ariaLabel={`${comparison.title[locale]} — ${copy.before} / ${copy.after}`}
                aspectClassName="aspect-[3/4]" beforeImageClassName="object-contain" afterImageClassName="object-contain"
                imageQuality={project.imageQuality ?? 90} sizes="(min-width: 832px) 768px, calc(100vw - 2.5rem)"
              />
            </section>
          ))}
          {project.video ? (
            <section data-project-video-section>
              <h2 className="mb-5 text-xl font-semibold">{project.video.title[locale]}</h2>
              <ProjectVideo videoId={project.video.id} title={project.video.title[locale]} playLabel={project.video.playLabel[locale]} poster={project.afterImage} privacyEnhanced={project.video.privacyEnhanced} />
              {project.video.watchLabel ? <Link href={`https://www.youtube.com/shorts/${project.video.id}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm text-[#ff4d4d] underline underline-offset-4">{project.video.watchLabel[locale]}</Link> : null}
            </section>
          ) : null}
          {relatedLinks.length ? (
            <nav aria-label={project.relatedServicesTitle?.[locale]} className="space-y-3" data-project-related-services>
              <h2 className="text-xl font-semibold">{project.relatedServicesTitle?.[locale]}</h2>
              {relatedLinks.map(link => <Link key={link.href} href={getTranslatedServiceHref(link.href, locale)} className="block min-h-11 border-b border-white/10 py-2 text-sm text-[#ff4d4d] underline underline-offset-4">{link.label}</Link>)}
            </nav>
          ) : null}
          <section className="rounded-[6px] border border-white/14 bg-[#0a0a0a] p-6" data-project-cta>
            <h2 className="text-xl font-semibold">{copy.ctaTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-white/60">{ctaText}</p>
            <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-redline px-4 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#f00000]">
              <MessageCircle className="size-5" aria-hidden="true" />{copy.ctaButton}
            </Link>
          </section>
          <Link href={getProjectsPath(locale)} className="inline-flex min-h-11 items-center gap-2 border border-white/18 px-4 text-xs font-semibold uppercase tracking-[0.08em] text-white/78 transition hover:border-redline hover:text-white">
            <ArrowLeft className="size-4 text-redline" aria-hidden="true" />{copy.backToWorks}
          </Link>
        </div>
      </Container>
    </section>
  );
}
