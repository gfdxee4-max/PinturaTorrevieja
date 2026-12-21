const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = process.env.AUDIT_BASE || "http://localhost:3000";
const widths = [320, 360, 375, 390, 414, 768, 1024, 1440];

async function main() {
  const xml = await (await fetch(base + "/sitemap.xml")).text();
  const all = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  const paths = process.env.AUDIT_FULL === "1" ? all : [
    "/ru", "/es", "/de/servicios", "/fi/servicios", "/el/servicios", "/faq",
    "/pl/naprawa-blacharska-torrevieja", "/en/ciudades/alicante", "/es/privacy",
    "/trabajos-realizados", "/de/marcas",
    ...all.filter(path => path.endsWith("/restauracion-llantas-bmw-torrevieja")),
    ...all.filter(path => path.endsWith("/reparacion-pintura-paragolpes-trasero-bmw-x5-torrevieja")),
  ];
  const errors = [];
  let checks = 0;
  const browser = await chromium.launch(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {});
  try {
    await Promise.all(Array.from({ length: 6 }, async () => {
      const page = await browser.newPage({ javaScriptEnabled: false, reducedMotion: "reduce" });
      await page.route("**/*", route => /^(image|media)$/.test(route.request().resourceType()) ? route.abort() : route.continue());
      while (paths.length) {
        const path = paths.shift();
        const response = await page.goto(base + path, { waitUntil: "load" });
        if (response.status() !== 200) errors.push(`${path}: HTTP ${response.status()}`);
        await page.evaluate(() => document.fonts.ready);
        for (const width of widths) {
          await page.setViewportSize({ width, height: 900 });
          const scroll = await page.evaluate(() => document.documentElement.scrollWidth);
          if (scroll > width) errors.push(`${path} at ${width}px: scroll width ${scroll}px`);
          checks++;
        }
      }
      await page.close();
    }));
  } finally { await browser.close(); }
  console.log({ checks, overflowsOrHttpErrors: errors.length });
  if (errors.length) throw new Error(errors.join("\n"));
}
main().catch(error => {
  console.error(error);
  if (process.env.GITHUB_ACTIONS) {
    // Limit annotations to local layout diagnostics and avoid multi-line workflow commands.
    const lines = error.message.split("\n").filter(line => /^\/[a-z0-9/-]+(?: at \d+px: scroll width \d+px|: HTTP \d+)$/i.test(line));
    const summary = lines.length ? lines.slice(0, 6).join(", ") : error.name;
    console.log(`::error::Responsive check failed (${lines.length} layout or HTTP failures). ${summary}`);
  }
  process.exitCode = 1;
});
