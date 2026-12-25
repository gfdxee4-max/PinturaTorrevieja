import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { getCookieInterface } from "@/config/cookie-consent-copy";
import { KeyboardNavigation } from "./keyboard-navigation";
import { isSupportedLocale, type Locale } from "@/config/locales";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { getDefaultMetadata, getLocalBusinessStructuredData } from "@/lib/seo";
import { leadAnalyticsScript } from "@/lib/lead-analytics";

const iconVersion = "20260715-210907";
const defaultMetadata = getDefaultMetadata();
const localBusinessStructuredData = getLocalBusinessStructuredData();

export const rootMetadata: Metadata = {
  ...defaultMetadata,
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  verification: {
    yandex: "cb6cbfb4bc58267c",
  },
  icons: {
    icon: [
      { url: `/favicon.ico?v=${iconVersion}`, sizes: "any" },
      { url: `/favicon-16x16.png?v=${iconVersion}`, sizes: "16x16", type: "image/png" },
      { url: `/favicon-32x32.png?v=${iconVersion}`, sizes: "32x32", type: "image/png" },
      { url: `/icon.png?v=${iconVersion}`, sizes: "512x512", type: "image/png" },
    ],
    shortcut: `/favicon.ico?v=${iconVersion}`,
    apple: [
      { url: `/apple-touch-icon.png?v=${iconVersion}`, sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: `/manifest.webmanifest?v=${iconVersion}`,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

const skipLabels: Record<Locale, string> = {
  es: "Saltar al contenido principal", en: "Skip to main content", ru: "Перейти к основному содержанию",
  uk: "Перейти до основного вмісту", de: "Zum Hauptinhalt", fr: "Aller au contenu principal",
  pl: "Przejdź do głównej treści", nl: "Ga naar de hoofdinhoud", it: "Vai al contenuto principale",
  nb: "Gå til hovedinnholdet", fi: "Siirry pääsisältöön", da: "Gå til hovedindholdet",
  sv: "Gå till huvudinnehållet", sk: "Prejsť na hlavný obsah", hu: "Ugrás a fő tartalomra",
  bg: "Към основното съдържание", pt: "Saltar para o conteúdo principal",
  el: "Μετάβαση στο κύριο περιεχόμενο", cs: "Přejít na hlavní obsah",
};

type RootDocumentProps = Readonly<{
  lang: string;
  children: React.ReactNode;
}>;

export function RootDocument({ lang, children }: RootDocumentProps) {
  return (
    <html lang={lang}>
      <body className="font-sans">
        {isSupportedLocale(lang) && <KeyboardNavigation label={skipLabels[lang]} />}
        {children}
        <script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessStructuredData),
          }}
        />
        {isSupportedLocale(lang) && <CookieConsent locale={lang} copy={getCookieInterface(lang)} />}
        <script id="paintlab-lead-events" dangerouslySetInnerHTML={{ __html: leadAnalyticsScript }} />
      </body>
    </html>
  );
}
