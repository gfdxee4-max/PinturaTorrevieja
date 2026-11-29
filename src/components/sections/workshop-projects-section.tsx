import Image from "next/image";
import Link from "next/link";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/config/locales";
import { getProjectPath, projectsTranslations } from "@/config/projects-i18n";
import { projects, getProjectsNewestFirst } from "@/data/projects";

export function WorkshopProjectsSection({locale}:{locale:Locale}) {
  const ui=projectsTranslations[locale];
  const ordered=getProjectsNewestFirst(projects);
  const featured=ordered.filter(project=>project.video||project.mediaKind==="gallery");
  const remaining=ordered.filter(project=>!featured.includes(project));
  return <section className="border-b border-white/10 py-12 sm:py-16"><Container>
    <h2 className="text-3xl font-black uppercase leading-tight">{ui.realTitle}</h2>
    <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">{ui.realText}</p>
    <div className="mt-7 grid gap-6 md:grid-cols-2">{featured.map(project=><article key={project.slug} className="min-w-0 overflow-hidden rounded border border-white/15">
      {"beforeImage" in project?<BeforeAfterSlider beforeImage={project.beforeImage} afterImage={project.afterImage} beforeAlt={project.altBefore[locale]} afterAlt={project.altAfter[locale]} beforeLabel={ui.before} afterLabel={ui.after} ariaLabel={project.title[locale]} aspectClassName="aspect-[8/5]" beforeImageClassName="object-contain" afterImageClassName="object-contain" sizes="(min-width:768px) 50vw,100vw"/>:<Image src={project.afterImage} alt={project.altAfter[locale]} width={project.afterImageWidth} height={project.afterImageHeight} loading="eager" fetchPriority="low" sizes="(min-width:768px) 50vw,100vw" className="aspect-[8/5] w-full object-contain"/>}
      <Link href={getProjectPath(locale,project.slug)} className="block p-4 font-bold leading-6 hover:text-redline">{project.headline[locale]}</Link>
      <p className="px-4 pb-4 text-sm leading-6 text-white/70">{project.shortDescription[locale]}</p>
      {project.video?<a href={`https://www.youtube.com/watch?v=${project.video.id}`} target="_blank" rel="noopener noreferrer" className="block px-4 pb-4 font-semibold text-[#ff4d4d] underline underline-offset-4">{project.video.watchLabel?.[locale]??project.video.playLabel[locale]}</a>:null}
    </article>)}</div>
    <ul className="mt-7 grid gap-x-8 gap-y-3 md:grid-cols-2">{remaining.map(project=><li key={project.slug}><Link href={getProjectPath(locale,project.slug)} className="text-sm leading-6 text-white/80 underline decoration-redline/70 underline-offset-4">{project.headline[locale]}</Link></li>)}</ul>
  </Container></section>;
}
