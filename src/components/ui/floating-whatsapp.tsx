import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { defaultLocale, type Locale } from "@/config/i18n";
import { interfaceTranslations } from "@/config/interface-i18n";

type FloatingWhatsAppProps = {
  whatsappUrl: string;
  locale?: Locale;
};

export function FloatingWhatsApp({ whatsappUrl, locale = defaultLocale }: FloatingWhatsAppProps) {
  return (
    <Link
      href={whatsappUrl}
      data-lead-position="floating"
      target="_blank"
      rel="noreferrer"
      aria-label={interfaceTranslations[locale].whatsappLabel}
      className="inline-flex size-11 shrink-0 sm:size-12 items-center justify-center rounded-full bg-signal text-black transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
    >
      <MessageCircle className="size-6 sm:size-7" aria-hidden="true" />
    </Link>
  );
}
