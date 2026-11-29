import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { getCityServiceLinks, cityProofSlugs } from "@/config/city-service-pages";
import type { CityKey } from "@/config/city-service-paths";
import type { Locale } from "@/config/locales";
import { geoCoverageCopy } from "@/config/geo-coverage-i18n";
import { projects } from "@/data/projects";
import { getProjectPath, projectsTranslations } from "@/config/projects-i18n";

const proofNotes:Record<Locale,string>={
  es:"Ejemplos reales de PaintLab; no se indica la localidad de residencia de sus propietarios.",en:"Genuine PaintLab projects; the owners' places of residence are not stated.",ru:"Реальные работы PaintLab; место проживания владельцев не указано.",uk:"Реальні роботи PaintLab; місце проживання власників не зазначено.",de:"Reale PaintLab-Arbeiten; der Wohnort der Eigentümer wird nicht angegeben.",fr:"Réalisations réelles de PaintLab ; le lieu de résidence des propriétaires n’est pas indiqué.",pl:"Rzeczywiste realizacje PaintLab; miejsce zamieszkania właścicieli nie jest podane.",nl:"Echte PaintLab-projecten; de woonplaats van de eigenaren wordt niet vermeld.",it:"Lavori reali PaintLab; la residenza dei proprietari non è indicata.",nb:"Reelle PaintLab-prosjekter; eiernes bosted er ikke oppgitt.",fi:"PaintLabin todellisia töitä; omistajien asuinpaikkoja ei ilmoiteta.",da:"Virkelige PaintLab-opgaver; ejernes bopæl er ikke angivet.",sv:"Verkliga PaintLab-arbeten; ägarnas bostadsort anges inte.",sk:"Skutočné práce PaintLab; bydlisko majiteľov nie je uvedené.",hu:"Valós PaintLab-munkák; a tulajdonosok lakóhelye nincs feltüntetve.",bg:"Реални работи на PaintLab; местоживеенето на собствениците не е посочено.",pt:"Trabalhos reais da PaintLab; a residência dos proprietários não é indicada.",el:"Πραγματικές εργασίες PaintLab· ο τόπος κατοικίας των ιδιοκτητών δεν αναφέρεται.",cs:"Skutečné práce PaintLab; bydliště majitelů není uvedeno.",
};
export function CityServiceSection({locale,city}:{locale:Locale;city:CityKey}){
  const ui=projectsTranslations[locale],links=getCityServiceLinks(locale);
  const proof=cityProofSlugs[city].map(slug=>{const p=projects.find(p=>p.slug===slug);if(!p)throw new Error(`Missing city proof: ${slug}`);return p;});
  return <section className="border-b border-white/10 py-12 sm:py-16"><Container>
    <details className="border-y border-white/15 py-4"><summary className="min-h-11 cursor-pointer py-2 text-xl font-bold focus-visible:outline">{geoCoverageCopy[locale].links[0]}</summary><ul className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2">{links.map(link=><li key={link.href}><Link href={link.href} className="text-sm font-semibold leading-6 text-[#ff4d4d] underline underline-offset-4">{link.label}</Link></li>)}</ul></details>
    <h2 className="mt-10 text-2xl font-bold">{ui.pageTitle}</h2><p className="mt-3 text-sm leading-6 text-white/70">{proofNotes[locale]}</p>
    <div className="mt-6 grid gap-6 md:grid-cols-2">{proof.map(p=><article key={p.slug} className="min-w-0 overflow-hidden rounded border border-white/15">
      {"beforeImage" in p?<BeforeAfterSlider beforeImage={p.beforeImage} afterImage={p.afterImage} beforeAlt={p.altBefore[locale]} afterAlt={p.altAfter[locale]} beforeLabel={ui.before} afterLabel={ui.after} ariaLabel={p.title[locale]} aspectClassName="aspect-[8/5]" beforeImageClassName="object-contain" afterImageClassName="object-contain" sizes="(min-width:768px) 50vw,100vw"/>:<Image src={p.afterImage} alt={p.altAfter[locale]} width={1200} height={900} className="aspect-[8/5] w-full object-contain"/>}
      <Link href={getProjectPath(locale,p.slug)} className="block p-4 font-bold leading-6 hover:text-redline">{p.title[locale]}</Link><p className="px-4 pb-4 text-sm leading-6 text-white/70">{p.shortDescription[locale]}</p>
      {p.video?<a href={`https://www.youtube.com/watch?v=${p.video.id}`} target="_blank" rel="noopener noreferrer" className="block px-4 pb-4 text-sm font-bold text-[#ff4d4d] underline underline-offset-4">{p.video.watchLabel?.[locale]??p.video.playLabel[locale]}</a>:null}
    </article>)}</div>
  </Container></section>;
}
