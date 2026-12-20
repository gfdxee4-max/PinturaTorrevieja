# Mobile usability against 30cc426

| 320 × 568 | Before A | After B |
|---|---|---|
| Russian | ![](a-ru-320-1.jpg) | ![](b-ru-320-1.jpg) |
| Spanish | ![](a-es-320-1.jpg) | ![](b-es-320-1.jpg) |
| Logo at 390 DPR 2 | ![](a390-2.png) | ![](b390-2.png) |

[Functional matrix](functional.csv) covers 19 locales at ten widths from 320 to 1920. Moving WhatsApp into the sticky header eliminated observed interception of links at 320 in 15 locales and at 375 in Russian. At nine additional scroll positions per page, affected samples fell from 459/1710 to zero. Hit tests exclude content behind the sticky header. Russian primary CTA visibility at 320 rose from 10 to 74 of 74 pixels. Checked menu, language switching, simulated contact taps, consent, gallery and review flows. No live leads sent.

[Logo samples](logo.csv) at 320 and 390 show savings of 14,955 bytes at DPR 2 and 5,214 at DPR 3. DPR 1 unchanged. Native crops retain readable lettering on visual review.

[Measurements](measurements.csv) and [pairs](paired.csv) cover 228 pairs of local production page loads in fresh Chromium contexts, balanced order, CPU ×4, CDP 150 ms and 1.6/0.75 Mbps. Three runs at 390, one elsewhere. Median LCP 1264 → 1254 ms, CLS 0 → 0, TTFB 73.05 → 70.35 ms and blocking time during five seconds from FCP 406.5 → 397 ms. Median paired changes +12 ms LCP and −6 ms blocking time. No reliable speedup established.

Both builds passed. TypeScript, lint, seven tests, local SEO audits and Q1–Q3 regression checks passed. All 874 SSR pages matched for metadata, H1, structured data, text, internal link order and link inventory. Sitemap byte identical with 703 image entries.
