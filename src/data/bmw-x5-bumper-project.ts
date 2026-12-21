import { locales, type Locale } from "@/config/locales";
import { bmwX5BumperCopy } from "@/data/bmw-x5-bumper-i18n";
import type { Project } from "@/data/projects";

function localized<T>(select: (copy: (typeof bmwX5BumperCopy)[Locale]) => T): Record<Locale, T> {
  return Object.fromEntries(locales.map(locale => [locale, select(bmwX5BumperCopy[locale])])) as Record<Locale, T>;
}
const root = "/images/projects/bmw-x5-rear-bumper";

export const bmwX5BumperProject: Project = {
  slug: "reparacion-pintura-paragolpes-trasero-bmw-x5-torrevieja",
  vehicle: "BMW X5",
  publishedAt: "2026-12-21T00:00:00+01:00",
  publishedOrder: 12,
  title: localized(c => c.title),
  headline: localized(c => c.title),
  category: localized(c => c.category),
  shortDescription: localized(c => c.paragraphs[0]),
  fullDescription: localized(c => c.paragraphs),
  services: localized(c => c.services),
  seoTitle: localized(c => `${c.title} | PaintLab`),
  seoDescription: localized(c => c.description),
  beforeImage: `${root}/bmw-x5-rear-bumper-broken-before.webp`,
  beforeImageWidth: 946,
  beforeImageHeight: 436,
  afterImage: `${root}/bmw-x5-rear-bumper-repaired-painted-after.webp`,
  afterImageWidth: 1536,
  afterImageHeight: 2048,
  altBefore: localized(c => c.images[0]),
  altAfter: localized(c => c.images[2]),
  // The photographs use different viewpoints; crop only the display of the
  // portrait after photo in the slider so the repaired area remains prominent.
  beforeImageClassName: "object-contain",
  afterImageClassName: "object-cover",
  afterObjectPosition: "50% 49%",
  cardMedia: "after",
  cardDetails: true,
  imageQuality: 90,
  location: "PaintLab, Torrevieja",
  galleryTitle: localized(c => c.gallery),
  gallery: [
    { src: `${root}/bmw-x5-cracked-bumper-trim-detail-before.webp`, width: 946, height: 460, alt: localized(c => c.images[1]) },
    { src: `${root}/bmw-x5-rear-bumper-gloss-black-detail-after.webp`, width: 1536, height: 2048, alt: localized(c => c.images[3]) },
  ],
  ctaText: localized(c => c.cta),
  whatsappMessage: localized(c => c.whatsapp),
};
