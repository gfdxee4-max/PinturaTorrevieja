import Link from "next/link";
import { Container } from "@/components/ui/container";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { directoryBrands, brandAliases, verifiedBrandProjects } from "@/config/brand-directory";
import { multibrandCopy } from "@/config/multibrand-i18n";
import { carBrandGroups } from "@/config/multibrand-coverage";
import { getProjectPath, projectsTranslations } from "@/config/projects-i18n";
import type { Locale } from "@/config/locales";
export function BrandDirectorySection({ locale }: { locale: Locale }) {
  const copy = multibrandCopy[locale], ui = projectsTranslations[locale];
  const primary = new Set<string>(carBrandGroups[0].brands.map(x => x === "Cupra" ? "CUPRA" : x));
  const label = (b: string) => `${b}${brandAliases[b] ? ` (${brandAliases[b].join(" / ")})` : ""}`;
  return <section className="border-b border-white/10 py-12 sm:py-16"><Container>
    <h2 className="text-2xl font-bold">{copy.groups[0]}</h2><p className="mt-4 max-w-5xl leading-8 text-white/80">{directoryBrands.filter(b => primary.has(b)).map(label).join(", ")}</p>
    <details className="mt-4 max-w-5xl"><summary className="min-h-11 cursor-pointer py-3 font-bold focus-visible:outline">{copy.groups[2]}</summary><ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm leading-6 text-white/75 sm:grid-cols-3 lg:grid-cols-4">{directoryBrands.filter(b => !primary.has(b)).map(b => <li key={b}>{label(b)}</li>)}</ul></details>
    <h2 className="mt-12 text-2xl font-bold">{copy.proof}</h2><div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{verifiedBrandProjects.map(p => <article key={p.slug} className="min-w-0 overflow-hidden rounded border border-white/15">
      {"beforeImage" in p ? <BeforeAfterSlider beforeImage={p.beforeImage} afterImage={p.afterImage} beforeAlt={p.altBefore[locale]} afterAlt={p.altAfter[locale]} beforeLabel={ui.before} afterLabel={ui.after} ariaLabel={p.title[locale]} aspectClassName="aspect-[8/5]" beforeImageClassName="object-contain" afterImageClassName="object-contain" sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw" /> : null}
      <Link href={getProjectPath(locale,p.slug)} className="block p-4 font-bold leading-6 text-white hover:text-redline">{p.title[locale]}</Link><p className="px-4 pb-4 text-sm leading-6 text-white/70">{p.shortDescription[locale]}</p>
    </article>)}</div>
  </Container></section>;
}
