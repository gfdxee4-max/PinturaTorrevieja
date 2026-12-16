# Q3 · Route cache audit

Baseline `9dcc7d58f77adb5f8ab843438e5500797ffad736`. Local production builds in the same cloud workspace using Next.js 15.5.20, Node 24 and pnpm 11.7.0. All review data came from an isolated HTTP fixture on loopback. No production traffic, provider cache logs, billing data or field performance measurements were used.

## Decision

Use `revalidate = false` on three route modules. The 414 generated pages under `/[lang]/[serviceSlug]` (services, panel repair, frame straightening and information pages), the Spanish project index and sitemap read versioned source data. The sitemap uses explicit editorial dates and project timestamps. Content changes are delivered by a new build. Revisit this policy if runtime data is introduced.

An initial experiment also changed the three project templates with open fallback. Unknown projects still returned 404, but their shared cache lifetime rose from 86,400 to 31,536,000 seconds. That experiment was discarded. Spanish project details, translated project details and translated project indexes keep their original TTL. The changed localized service template already has dynamicParams disabled. No global headers, middleware, review logic or private routes changed.

## Route inventory

[All 912 prerender entries and initial response headers](routes.csv) · [Fallback, redirect and private route probes](edge.csv)

| Set | Build | Static without timed ISR | ISR 300 s | ISR 86,400 s | Dynamic |
|---|---|---:|---:|---:|---:|
| Sitemap | Base | 232 | 19 | 623 | 0 |
| Sitemap | Q3 | 647 | 19 | 208 | 0 |
| Other prerender entries | Base | 37 | 0 | 1 | 0 |
| Other prerender entries | Q3 | 38 | 0 | 0 | 0 |
| Other request-time endpoints | Both | 0 | 0 | 0 | 3 |

Each locale has 46 sitemap URLs. In Q3 Spanish has 35 static, one 300-second home and ten daily project pages. Each other locale has 34 static, one home and eleven daily project routes. The separate 38 entries cover 19 privacy pages, nine blog routes, five redirected legacy pages, three metadata endpoints, sitemap and the internal not-found page. Responses were 32 × 200, five × 308 and one × 404. The three dynamic endpoints are the personalized root, reviews admin and reviews API. Middleware is separate. The 14 parameterized templates (three fallback false, eleven null) are patterns, not extra URLs.

## Reproduction and interpretation

1. Build each revision with an empty loopback review fixture, start Next.js bound to loopback, and join the sitemap paths to the prerender manifest. Record the build route summary, dynamic template fallback fields and each concrete response. Compare the public response HTML and link graph before mutating test data.
2. On disposable local builds only, stop the server. Select the same sorted 624 paths whose baseline initialRevalidateSeconds equals 86400. Set the modification times of their generated HTML and sitemap body files to 86,460 seconds ago. Restart the server. Verify that no target changed before the first requests.
3. Issue one GET per target, five workers, identity encoding, redirects disabled. Record time to response headers, body length and x-nextjs-cache. Observe completed Node filesystem writes after writeFile resolves. Wait six seconds after the pass. Compare mtimes, repeat requests, and check mtimes again. Count one completed HTML or sitemap body write per route. Exclude RSC and metadata companion files.
4. Use Chromium 156 at 1320 × 900, DPR 1, fresh contexts, browser cache disabled, local requests only, CDP latency 25 ms and 4/1 MB/s download/upload. Wait for network idle plus 600 ms. Record navigation and resource timing and largest-contentful-paint before interaction. Warm up each path once. Take three measured loads per path per build and a separate four-load alternating comparison.

An expired TTL only makes an object eligible for refresh. The next request can return old HTML while regeneration proceeds. A cache header alone does not establish a completed regeneration. Next.js chooses response headers separately from the page policy. For example, the sitemap keeps public, max-age=0, must-revalidate. The static localized pages report s-maxage=31536000 on this local server. No prediction of production traffic, costs or regional invalidation latency follows from this workload.

## Local cache results

[Per-path measurements and completed body writes](events.csv)

The initial 874 sitemap GETs on each build were 874 HTTP 200 responses with HIT and 144,244,041 uncompressed HTML bytes. No HTML regeneration was observed during those fresh scans. The separate aged-object workload includes the sitemap itself. No object was rewritten between aging and the start of the workload. Timings are local medians from separate runs across a cloud session interruption. Host load can differ. The primary evidence is the completed-write count.

| Pass | GETs | HIT | STALE | MISS | Regenerated bodies | TTFB ms | Body bytes |
|---|---:|---:|---:|---:|---:|---:|---:|
| Base aged | 624 | 0 | 624 | 0 | 624 | 145.63 | 101,676,558 |
| Q3 aged | 624 | 416 | 208 | 0 | 208 | 65.91 | 101,676,558 |
| Base repeat | 624 | 624 | 0 | 0 | 0 | 28.05 | 101,659,114 |
| Q3 repeat | 624 | 624 | 0 | 0 | 0 | 36.94 | 101,670,734 |

There were 416 fewer completed writes (66.67%) in this deliberately aged pass. Base wrote 623 HTML bodies and one XML body. Q3 wrote 208 HTML bodies. All logged routes had matching modification-time changes. The repeat pass was slower for Q3 and served 11,620 extra body bytes relative to the baseline repeat. There is no evidence here of a general bandwidth or warm-cache speed improvement.

| Subset in first aged pass | GETs per build | Base TTFB ms | Q3 TTFB ms | Base writes | Q3 writes |
|---|---:|---:|---:|---:|---:|
| Changed routes | 416 | 145.83 | 46.67 | 416 | 0 |
| Unchanged project routes | 208 | 145.00 | 160.59 | 208 | 208 |

## Review freshness

The 19 localized home pages have a 300-second route TTL. ReviewsSection calls listApprovedReviews for the requested locale. Stored approved rows use a locale-specific force-cache fetch with a 300-second TTL, then merge with curated reviews from source. Moderation reads, submissions, status updates and deletion use no-store. There is no runtime review dependency in the three changed modules.

A loopback mock accepted the repository's REST requests without connecting to Supabase. Each test submitted a new review through the real POST handler, requested its home, then invoked the actual admin form for approval and deletion. The admin action invalidates the admin path and the locale path from the form. Tests used the correct locale for each record. The selected home should miss on the next request while other language feeds must not expose that review. The harness checked rendered HTML and foreign markers on the sampled pages. This tests each locale in sequence, not every possible concurrent request or regional cache.

A separate lost-invalidation test changed a pending Spanish fixture directly to approved without calling the action. The existing HIT still omitted it. After aging both local HTML and the corresponding fetch entry by 310 seconds and restarting, the first GET was STALE without the review. The next GET after a 600 ms pause was HIT with it. These are simulated ages. An absolute publication deadline during faults or low traffic is unmeasured. Both review TTLs remain 300 seconds.

[All 19 locale results per revision](reviews.csv). Pending reviews were hidden in 19/19 cases. Approval and deletion each produced 19/19 correct first responses with MISS on each build. Median elapsed time from admin action start through reading that first home response was 73/63 ms for approval/deletion on base and 107/83 ms on Q3. The timings include local HTTP and rendering. There were no observed cross-locale markers.

## Browser results

[Three-run samples](browser.csv) · [Alternating samples](paired.csv). Each pair below gives base then Q3. The alternating comparison used a fresh build of the exact base SHA from a temporary source archive on the same machine after resuming. Local transfer totals include resource timing estimates. Different build outputs and cache state can affect bytes. The browser request count includes navigation and same-origin resource timing entries.

| Page | Three-run TTFB ms | Three-run LCP ms | Requests | Three-run transfer B |
|---|---:|---:|---:|---:|
| Spanish home | 10.6 / 11.2 | 320 / 424 | 16 / 16 | 238877 / 238877 |
| English body repair | 13.8 / 26.1 | 284 / 460 | 16 / 16 | 227213 / 227242 |
| Spanish BMW E46 | 14.3 / 21.2 | 328 / 464 | 23 / 23 | 681228 / 681228 |

| Page | Alternating TTFB ms | Alternating LCP ms | Requests | Alternating transfer B |
|---|---:|---:|---:|---:|
| Spanish home | 17.2 / 12 | 446 / 408 | 16 / 16 | 239472 / 238877 |
| English body repair | 11.65 / 13.9 | 336 / 320 | 16 / 16 | 227851 / 227242 |
| Spanish BMW E46 | 18.5 / 15.15 | 386 / 436 | 23 / 23 | 681852 / 681228 |

The first comparison had higher LCP on all three pages. In the alternating comparison, LCP was lower on the changed English service and the unchanged home but remained higher on the unchanged BMW detail. Small samples and variation on controls preclude a general LCP conclusion.

## Regression evidence

- The [fallback manifest subset](fallback.json) matched. All 19 edge cases agreed on both passes for status, location, cache result, Cache-Control and Vary. Ten unknown or noncanonical paths returned 404 including unknown project slugs, unsupported locales and Spanish aliases. Project fallback retained 86400 seconds. The closed service route kept its private no-store 404.
- Cookie, language header, unsupported cookie and crawler requests returned 307, preserved the query, varied on Cookie and Accept-Language and stayed private/no-store. Admin returned 401 anonymously and 200 with fixture access, both private/no-store. Review POST returned 201 pending, 400 on invalid input, 415 on unsupported media and 403 on foreign origin. All used no-store.
- All 874 pages matched on language, title, meta including description, canonical, hreflang, JSON-LD, H1 and full anchor markup. The graph matched across 904 targets, 19 catalogs and 603 cards. The sitemap matched byte-for-byte, with 874 URLs and 703 image locations. SHA-256 of the XML was `0d4d61336c22d2774991548a307f45bbf01ecbbcec041089e28dc36355d084d7`.
- Both builds passed topic checks on 380 service pages and 88 responsive checks. The browser found 5, 4 and 3 valid WhatsApp links respectively, without sending messages. The language menu added zero prefetch requests. Switching to English set the locale cookie and served the right language. The BMW poster reused a gallery URL. Typecheck, lint, production build and seven catalog tests passed.
