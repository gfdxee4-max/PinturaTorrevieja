import type { Locale } from "@/config/locales";
import type { TranslatedServiceKey } from "@/config/service-translation-paths";

export type ServiceTranslationLocale = Exclude<Locale, "es">;
export type ServiceTranslation = {
  name: string;
  lead: string;
  scope: readonly [string, string, string];
  finish: readonly [string, string, string];
};
export type ServiceFaqKey = "cost" | "single" | "colour" | "photos" | "repair" | "clear" | "phone" | "includes" | "polish" | "moisture" | "bumper" | "body";
export type ServiceLocaleCopy = {
  baseNames?: readonly [string, string, string];
  location: string;
  service: string;
  scope: string;
  preparation: string;
  finish: string;
  processTitle: string;
  process: readonly [string, string, string];
  costTitle: string;
  cost: string;
  finishingCost: string;
  geoTitle: string;
  geo: string;
  cta: string;
  quote: string;
  message: string;
  faq: Record<ServiceFaqKey, readonly [string, string]>;
  services: Partial<Record<TranslatedServiceKey, ServiceTranslation>>;
};
