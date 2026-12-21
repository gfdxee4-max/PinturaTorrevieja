# PaintLab quality checks

Use the existing Site audit workflow on pull requests, main and manual dispatch. Tests run on the runner's local production build. Keep the existing read-only permissions. No scheduled production crawl or paid tools.

| Signal | Evidence and response |
|---|---|
| HTTP, sitemap, indexability | audit-service-topics parses XML and requires 874 unique pages, 703 image entries and 380 service pages. audit-internal-links checks HTTP 200 without redirects, canonical, H1, robots meta and X-Robots-Tag. Update counts deliberately when the catalogue changes. |
| Languages and links | Require 19 localized alternates and x-default, self and reciprocal links, menu and internal destinations. Review intentional exceptions before changing assertions. |
| Responsive | Existing audit-responsive checks overflow on 11 routes at 8 widths. Manual dispatch expands to the full local sitemap. Inspect typography separately when changing copy. |
| Accessibility | Browser sample checks five axe rules for title, document language, alt and named buttons/links. It cannot certify contrast, voice control, focus order or WCAG compliance. |
| Performance | Step summary records LCP, CLS and encoded JS on six fresh local Chromium contexts after load and a 1.2 s observation window. Missing measurements fail. Treat timings as diagnostic. Confirm suspicious changes in controlled repeated runs before making release decisions. |
| Contact | Validate WhatsApp destination and draft across HTML, phone format and phone presence on service, city and contact routes. The approved recipient is intentionally pinned independently of site config. Never open external applications. |
| JavaScript | Fail on uncaught page exceptions or React hydration errors on the sample. External requests, analytics, APIs and non-GET traffic blocked in browser samples. |
| Deployment | Check the existing Vercel GitHub status on the exact commit separately from Site audit. Preview success does not confirm production. After an authorized merge inspect the production deployment for that main SHA and require Ready. Missing or pending remains unverified. No deploy hook, credentials, permissions or production requests added. |

For local reproduction use Node 24, pnpm 11.7.0 and the Playwright/axe versions in site-audit.yml. Start the production build on localhost:3000 and set PLAYWRIGHT_MODULE and AXE_PATH to the installed Playwright directory and axe.min.js. Run node scripts/audit-browser.cjs.
