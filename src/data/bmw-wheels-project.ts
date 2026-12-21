import { locales, type Locale } from "@/config/locales";
import { bmwWheelsCopy } from "@/data/bmw-wheels-i18n";
import type { Project } from "@/data/projects";

function localized<T>(select: (copy: (typeof bmwWheelsCopy)[Locale]) => T): Record<Locale, T> {
  return Object.fromEntries(locales.map(locale => [locale, select(bmwWheelsCopy[locale])])) as Record<Locale, T>;
}

const root = "/images/projects/bmw-wheel-restoration";

export const bmwWheelsProject: Project = {
  slug: "restauracion-llantas-bmw-torrevieja",
  vehicle: "BMW",
  publishedAt: "2026-12-21T00:00:00+01:00",
  publishedOrder: 11,
  title: localized(c => c.title),
  headline: localized(c => c.title),
  category: localized(c => c.category),
  shortDescription: localized(c => c.paragraphs[0]),
  fullDescription: localized(c => c.paragraphs),
  services: localized(c => c.services),
  seoTitle: localized(c => `${c.title} | PaintLab`),
  seoDescription: localized(c => c.description),
  beforeImage: `${root}/bmw-alloy-wheel-kerb-damage-before.webp`,
  beforeImageWidth: 1239,
  beforeImageHeight: 2048,
  afterImage: `${root}/bmw-alloy-wheel-silver-powder-coated-after.webp`,
  afterImageWidth: 2048,
  afterImageHeight: 1536,
  altBefore: localized(c => c.images[0]),
  altAfter: localized(c => c.images[5]),
  comparisonLayout: "portrait",
  cardMedia: "after",
  cardDetails: true,
  imageQuality: 90,
  location: "PaintLab, Torrevieja",
  galleryTitle: localized(c => c.gallery),
  gallery: [
    { src: `${root}/bmw-wheel-rim-scratches-detail-before.webp`, width: 1246, height: 2048, alt: localized(c => c.images[1]) },
    { src: `${root}/bmw-silver-wheel-on-car-after.webp`, width: 1267, height: 2048, alt: localized(c => c.images[2]) },
    { src: `${root}/bmw-silver-spokes-detail-after.webp`, width: 1236, height: 2048, alt: localized(c => c.images[3]) },
    { src: `${root}/bmw-restored-alloy-wheel-sunlight-after.webp`, width: 2048, height: 1536, alt: localized(c => c.images[4]) },
  ],
  ctaText: localized(c => c.cta),
  whatsappMessage: localized(c => c.whatsapp),
};
