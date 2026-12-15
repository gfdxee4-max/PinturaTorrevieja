# Q2 image delivery audit

Base 3124d8a7d42eeb1ca453fea99ca71dbdead75544. The BMW E46 gallery and video poster both show after-2.webp at quality 95. At 1320 CSS px the 387 px gallery slot selected 640w and the 382 px poster selected 384w. Sharing the wide gallery hint from 1200 px up lets Chromium use the existing 640w response. At 390 px both poster versions use 750w. The improvement depends on browser selection and whether the gallery image has been requested.

## Local production measurements

Two Next.js 15.5.20 builds on Node 24.22.3. Chromium 156, one warm-up and three fresh contexts per page per build. Desktop 1320×900 DPR 1 and mobile 390×844 DPR 2. Disabled browser cache, warm image optimizer, local origin only, CDP latency 25 ms and 4/1 MB/s down/up. Initial navigation through network idle plus 600 ms, before scrolling. Medians count Next image requests including preloads. Transfer uses Resource Timing transferSize, which includes estimated overhead. Encoded counts body bytes. LCP is in milliseconds. There were no qualifying layout shifts. LCP varied on unchanged controls too. These results cannot establish an LCP improvement or estimate Vercel usage.

| Build | Width | Page | Requests | Transfer B | Encoded B | LCP ms | CLS |
|---|---:|---|---:|---:|---:|---:|---:|
| before | 1320 | es | 2 | 38591 | 37991 | 428 | 0 |
| before | 1320 | polnaya-pokraska-bmw-e46-cabriolet-torrevieja | 8 | 502777 | 500377 | 396 | 0 |
| before | 1320 | reparacion-aleta-delantera-nissan-qashqai | 4 | 434014 | 432814 | 428 | 0 |
| before | 1320 | reparacion-pintura-aleta-trasera-tesla-model-3 | 4 | 376857 | 375657 | 368 | 0 |
| before | 390 | es | 2 | 47748 | 47148 | 288 | 0 |
| before | 390 | polnaya-pokraska-bmw-e46-cabriolet-torrevieja | 5 | 348772 | 347272 | 272 | 0 |
| before | 390 | reparacion-aleta-delantera-nissan-qashqai | 4 | 160638 | 159438 | 256 | 0 |
| before | 390 | reparacion-pintura-aleta-trasera-tesla-model-3 | 4 | 143802 | 142602 | 328 | 0 |
| after | 1320 | es | 2 | 38591 | 37991 | 348 | 0 |
| after | 1320 | polnaya-pokraska-bmw-e46-cabriolet-torrevieja | 7 | 473395 | 471295 | 328 | 0 |
| after | 1320 | reparacion-aleta-delantera-nissan-qashqai | 4 | 434014 | 432814 | 516 | 0 |
| after | 1320 | reparacion-pintura-aleta-trasera-tesla-model-3 | 4 | 376857 | 375657 | 424 | 0 |
| after | 390 | es | 2 | 47748 | 47148 | 276 | 0 |
| after | 390 | polnaya-pokraska-bmw-e46-cabriolet-torrevieja | 5 | 348772 | 347272 | 268 | 0 |
| after | 390 | reparacion-aleta-delantera-nissan-qashqai | 4 | 160638 | 159438 | 252 | 0 |
| after | 390 | reparacion-pintura-aleta-trasera-tesla-model-3 | 4 | 143802 | 142602 | 260 | 0 |

[Response table](responses.csv) · [Baseline samples](before.json) · [Q2 samples](after.json)

The JSON includes optimized src, currentSrc, sizes, layout and LCP. The response table uses the requested width and dimensions decoded from matching local AVIF responses after checking byte counts and MIME type. The BMW hero requested 1920w but decoded at its source width of 1086.

## Asset inventory

[Baseline](inventory-before.csv) · [Q2](inventory-after.csv). Each file has one row per distinct SSR image configuration, with an example page. Count source bytes once per file. Preload indicates a matching page-level image preload, including when a second lazy instance shares the URL. The ICO entry reports its first frame.

| Classification | Files |
|---|---:|
| Rendered img on sitemap pages | 44 |
| Other HTML or RSC reference | 7 |
| Code reference, possibly dynamic | 3 |
| Usage unconfirmed | 32 |

The 86 source assets cover public and the app icon. Unconfirmed does not establish that an asset is safe to remove. Documentation screenshots are outside the application.

| Asset | Finding and decision |
|---|---|
| Tesla Model 3 | The 12,115,417 B and 12,179,190 B JPEGs reached desktop as 75,126 B and 85,581 B AVIF. |
| Nissan Qashqai | The 9,515,322 B original and 5,872,444 B WebP were not found in rendered img tags. The page uses the smaller enhanced and privacy-blurred sources. |
| Both sliders | At 1320 px the 1190 px image selected 1920w. The hint subtracts 96 px instead of 128 px plus borders. Dropping to 1200w could lose fine detail. Deferred. |
| BMW E46 | Desktop saves one response, 29,082 encoded bytes, 29,382 transfer bytes. Mobile unchanged. |
| Hero and logo | Home hero 924 px selected 1080w. The 272 px desktop logo advertises 240 px and selects 256w. Other templates also preload logos. No global change without template-level LCP checks. |

## Visual inspection

[Desktop before](before1320.png) · [Desktop after](after1320.png) · [Mobile, identical PNGs](before390.png) · [Poster detail at 1:1, 384w left and 640w right](poster-detail.png)

The desktop poster retained framing, paint colour and reflection edges. The headlight and grille appear sharper. The mobile screenshots were byte-identical.

[750 px details](details750.png) · [1200 px details](details1200.png) · [40 local codec trials](codecs.json)

Rows show Tesla damage, Nissan reflections, BMW fender, homepage tail light and workshop hero. Columns show resized reference, WebP 85/95 and AVIF 65/80. Sharp 0.34.5 effort 3, no enlargement (BMW capped at 1086 px). The second BMW sample is offset due to that cap. Only review sheets use detail windows. PSNR compares RGB against the resized reference. At mobile display widths differences were subtle. At 1:1 lower settings softened paint texture, the Tesla damage edge and Nissan reflections. The samples cannot establish preservation of every crack or orange-peel detail. No trial encoding ships as a site image.

## Regression checks

Both builds passed the link, topic and responsive audits (874 URLs, 19 languages, 380 service pages, 603 catalog cards, 88 viewport checks). Sitemap bytes including 703 image locations matched. SSR language, title, meta, canonical, alternates, H1 and JSON-LD matched. Link graphs matched. The 19 BMW gallery pages had different sizes attributes inside anchors. Restoring that one hint for comparison gave identical anchor hashes.

On both viewports and builds, all five BMW gallery images decoded, the first link opened the original in a new tab, video click inserted the iframe, and both sliders responded to ArrowRight. External playback was excluded. Below-fold images were lazy in all measured contexts. The measured LCP matched the non-lazy hero. Q2 passed typecheck, lint, production build and seven catalog regression tests.
