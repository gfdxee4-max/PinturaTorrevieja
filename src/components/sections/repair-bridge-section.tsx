import Link from "next/link";
import type { Locale } from "@/config/i18n";
import { repairBridgeCopy, repairBridgePriorityCopy, repairBridgeWeldingCopy } from "@/config/repair-bridge-i18n";
import { frameStraighteningPaths } from "@/config/frame-straightening-paths";
import { bodyPanelPaths } from "@/config/body-panel-paths";
import { serviceTranslationPaths } from "@/config/service-translation-paths";
import { getArchitectureHubPath } from "@/config/architecture-hub-i18n";
import { getLocalizedServicePath, localizedServicePages } from "@/config/localized-service-pages";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function RepairBridgeSection({ locale }: { locale: Locale }) {
  const copy = repairBridgeCopy[locale];
  const [sentence, fullPaint, frame] = repairBridgePriorityCopy[locale];
  const [weldingIntro, weldingLabel] = repairBridgeWeldingCopy[locale];
  const labels = { ...copy.labels, fullPaint, frame };
  const insurance = localizedServicePages.find((item) => item.locale === locale && item.key === "insurance");
  const paths = {
    body: serviceTranslationPaths.body[locale],
    paint: serviceTranslationPaths.paint[locale],
    fullPaint: serviceTranslationPaths.fullPaint[locale],
    frame: frameStraighteningPaths[locale],
    insurance: insurance ? getLocalizedServicePath(insurance) : undefined,
    services: getArchitectureHubPath(locale, "services"),
  };

  return (
    <Section id="car-repair-specialisation" aria-labelledby="car-repair-specialisation-heading" className="border-b border-white/[0.08] bg-[#050505] py-12 sm:py-16">
      <Container>
        <div className="max-w-5xl [overflow-wrap:anywhere]">
          <h2 id="car-repair-specialisation-heading" className="silver-text max-w-4xl text-2xl font-semibold uppercase leading-tight sm:text-3xl">
            {copy.heading}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-8 text-white/70">
            {copy.paragraphs.map((paragraph, index) => (
              <p key={index}>
                {(index === copy.paragraphs.length - 1 ? `${paragraph} ${sentence}` : paragraph).split(/(\{(?:body|paint|insurance|services|fullPaint|frame)\})/g).map((part, partIndex) => {
                  const token = part.match(/^\{(body|paint|insurance|services|fullPaint|frame)\}$/)?.[1] as keyof typeof paths | undefined;
                  if (!token) return part;
                  const href = paths[token];
                  return href ? <Link key={partIndex} href={href} prefetch={token === "fullPaint" || token === "frame" ? false : undefined} className="font-medium text-white underline decoration-redline/70 underline-offset-4 transition hover:text-[#ff4d4d]">{labels[token]}</Link> : labels[token];
                })}
                {index === copy.paragraphs.length - 1 ? (
                  <> {weldingIntro} <Link href={bodyPanelPaths.metal[locale]} prefetch={false} className="font-medium text-white underline decoration-redline/70 underline-offset-4 transition hover:text-[#ff4d4d]">{weldingLabel}</Link>.</>
                ) : null}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
