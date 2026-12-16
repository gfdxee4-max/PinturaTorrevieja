import { ReviewsClient } from "@/components/reviews/reviews-client";
import type { Locale } from "@/config/i18n";
import { interfaceTranslations } from "@/config/interface-i18n";
import { reviewTranslations } from "@/config/review-i18n";
import { getRepairEvidence } from "@/config/repair-evidence-copy";
import { listApprovedReviews } from "@/lib/reviews/repository";

export async function ReviewsSection({ locale }: { locale: Locale }) {
  const reviews = await listApprovedReviews(locale);
  const { dateLocale, ratingOutOfFive, ratingAction } = interfaceTranslations[locale];
  const copy = reviewTranslations[locale];
  const trust = getRepairEvidence(locale)?.trust;
  return <ReviewsClient copy={trust ? {
    ...copy,
    trustItems: [trust[0], trust[2], trust[4]],
    trustDescriptions: [trust[1], trust[3], trust[5]],
  } : copy}
    initialReviews={reviews}
    locale={locale}
    ui={{ dateLocale, ratingOutOfFive, ratingAction }}
  />;
}
