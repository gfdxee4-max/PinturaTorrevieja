const fs = require("node:fs");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = new URL(process.env.AUDIT_BASE || "http://localhost:3000");
if (!["localhost", "127.0.0.1"].includes(base.hostname)) throw new Error("Local build required");
const axe = process.env.AXE_PATH || require.resolve("axe-core/axe.min.js");
const samples = [
  ["/es", 390], ["/ru", 320], ["/en", 1440],
  ["/en/car-body-repair-torrevieja", 390], ["/trabajos-realizados", 1440],
  ["/contacto", 390],
  ["/trabajos-realizados/restauracion-llantas-bmw-torrevieja", 1440],
  ["/ru/trabajos-realizados/restauracion-llantas-bmw-torrevieja", 390],
  ["/trabajos-realizados/reparacion-pintura-paragolpes-trasero-bmw-x5-torrevieja", 1440],
  ["/ru/trabajos-realizados/reparacion-pintura-paragolpes-trasero-bmw-x5-torrevieja", 390],
];

async function main() {
  const browser = await chromium.launch();
  const failures = [];
  const report = ["### Local browser samples", "Route | Width | LCP ms | CLS | JS KiB | axe violations",
    "---|---:|---:|---:|---:|---:"];
  try {
    for (const [path, width] of samples) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: "block" });
      const page = await context.newPage();
      await context.route("**/*", route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.origin !== base.origin || request.method() !== "GET" || /^\/(api|_vercel|analytics)\//.test(url.pathname)) return route.abort();
        return route.continue();
      });
      page.on("pageerror", error => failures.push(`${path}: ${error.name}`));
      page.on("console", msg => {
        if (msg.type() === "error" && /hydration|Minified React error/i.test(msg.text())) failures.push(`${path}: React error`);
      });
      await page.addInitScript(() => {
        window.metrics = { lcp: null, cls: 0 };
        let start = -Infinity, last = -Infinity, score = 0;
        new PerformanceObserver(list => {
          for (const e of list.getEntries()) window.metrics.lcp = Math.round(e.startTime);
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver(list => {
          for (const e of list.getEntries()) {
            if (e.hadRecentInput) continue;
            if (e.startTime - last >= 1000 || e.startTime - start >= 5000) {
              score = 0;
              start = e.startTime;
            }
            last = e.startTime;
            score += e.value;
            window.metrics.cls = Math.max(window.metrics.cls, score);
          }
        }).observe({ type: "layout-shift", buffered: true });
      });
      const res = await page.goto(new URL(path, base).href);
      if (res.status() !== 200) failures.push(`${path}: HTTP ${res.status()}`);
      await page.waitForFunction(() => window.paintLabAnalyticsAllowed === false);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1200);
      const metrics = await page.evaluate(() => ({
        ...window.metrics,
        js: Math.round(performance.getEntriesByType("resource")
          .filter(e => new URL(e.name).pathname.endsWith(".js"))
          .reduce((n, e) => n + e.encodedBodySize, 0) / 1024),
      }));
      await page.addScriptTag({ path: axe });
      const issues = await page.evaluate(async () => {
        const result = await window.axe.run(document, { runOnly: {
          type: "rule", values: ["image-alt", "button-name", "link-name", "html-has-lang", "document-title"],
        } });
        return result.violations.map(v => v.id);
      });
      if (issues.length) failures.push(`${path}: ${issues.join(", ")}`);
      if (!metrics.lcp || !metrics.js) failures.push(`${path}: incomplete sample`);
      report.push(`${path} | ${width} | ${metrics.lcp} | ${metrics.cls.toFixed(4)} | ${metrics.js} | ${issues.length}`);
      await context.close();
    }
  } finally {
    await browser.close();
    console.log(report.join("\n"));
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report.join("\n") + "\n");
  }
  if (failures.length) throw new Error(failures.join("\n"));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
