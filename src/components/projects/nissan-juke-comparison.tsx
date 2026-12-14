import Image from "next/image";
import type { Locale } from "@/config/locales";
import { projectsTranslations } from "@/config/projects-i18n";
import { nissanJukeProject } from "@/data/nissan-juke-project";

export function NissanJukeComparison({ locale, sizes }: { locale: Locale; sizes: string }) {
  const { before, after } = projectsTranslations[locale];
  const project = nissanJukeProject;
  if (!("beforeImage" in project)) return null;
  const photos = [
    { src: project.beforeImage, alt: project.altBefore[locale], width: project.beforeImageWidth, height: project.beforeImageHeight, label: before },
    { src: project.afterImage, alt: project.altAfter[locale], width: project.afterImageWidth, height: project.afterImageHeight, label: after },
  ];

  return (
    <div data-nissan-juke-comparison className="grid gap-3 border-b border-white/12 bg-black p-3 sm:grid-cols-2">
      {photos.map(({ label, alt, ...image }) => (
        <figure key={image.src} className="min-w-0">
          <Image {...image} alt={alt} className="h-auto w-full" loading="lazy" sizes={sizes} />
          <figcaption className="px-1 pt-2 text-sm font-medium text-white/80">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
