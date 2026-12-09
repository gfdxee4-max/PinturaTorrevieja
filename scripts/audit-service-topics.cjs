const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

const app = path.resolve(".next/server/app");
const wheelTerms = {
  es: /llantas?\b/i, en: /\b(?:wheels?|powder coat)/i, ru: /(?:^|\s)диск(?:ов|и|а)?(?!\p{L})/iu,
  uk: /(?:^|\s)диск(?:ів|и|а)?(?!\p{L})/iu, de: /felgen?/i, fr: /jantes?\b/i, pl: /felg/i,
  nl: /velg/i, it: /\bcerch(?:io|i)\b/i, nb: /felg/i, fi: /vante/i, da: /fælg/i,
  sv: /fälg/i, sk: /diskov/i, hu: /felni/i, bg: /джант/i, pt: /jantes?\b/i,
  el: /ζ[άα]ντ/i, cs: /disků/i,
};

async function main() {
  const browser = await chromium.launch(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {});
  try {
    const page = await browser.newPage();
    const xml = fs.readFileSync(path.join(app, "sitemap.xml.body"), "utf8");
    const { routes, images } = await page.evaluate(source => {
      const doc = new DOMParser().parseFromString(source, "text/xml");
      if (doc.querySelector("parsererror")) throw new Error("Invalid sitemap XML");
      return {
        routes: [...doc.getElementsByTagNameNS("http://www.sitemaps.org/schemas/sitemap/0.9", "loc")]
          .map(node => new URL(node.textContent).pathname),
        images: doc.getElementsByTagNameNS("http://www.google.com/schemas/sitemap-image/1.1", "loc").length,
      };
    }, xml);
    assert.equal(routes.length, 874);
    assert.equal(new Set(routes).size, routes.length);
    assert.equal(images, 703);

    const rows = [];
    for (let i = 0; i < routes.length; i += 24) {
      const batch = routes.slice(i, i + 24).map(route => [route, fs.readFileSync(path.join(app, route + ".html"), "utf8")]);
      rows.push(...await page.evaluate(batch => batch.flatMap(([route, source]) => {
        const doc = new DOMParser().parseFromString(source, "text/html");
        const main = doc.querySelector('main[data-lead-type="service"][data-lead-service]');
        if (!main) return [];
        const text = nodes => [...nodes].map(node => node.textContent.trim()).filter(Boolean);
        const sectionLabels = text([...main.querySelectorAll("h2, p")].filter(node =>
          node.tagName === "H2" || node.classList.contains("uppercase")));
        const estimate = main.querySelector('a[data-lead-position="estimate"]');
        const cta = text(estimate?.closest("section")?.querySelectorAll("h2") ?? []);
        const messages = [...main.querySelectorAll('a[href^="https://wa.me/"]')].map(link => {
          const url = new URL(link.href);
          return [url.pathname, url.searchParams.get("text")];
        });
        return [{ route, key: main.dataset.leadService, locale: doc.documentElement.lang, sectionLabels, cta, messages }];
      }), batch));
    }

    assert.equal(rows.length, 380);
    assert.equal(new Set(rows.map(row => row.key)).size, 20);
    const byLocale = {};
    for (const { route, key, locale, sectionLabels, cta, messages } of rows) {
      byLocale[locale] = (byLocale[locale] ?? 0) + 1;
      assert(messages.length && messages.every(([number, text]) => number === "/34610960974" && text?.trim()), route + ": WhatsApp");
      if (key === "wheels") continue;
      const pattern = wheelTerms[locale];
      assert(pattern, route + ": missing locale-specific vocabulary");
      const wrongLabel = [...sectionLabels, ...cta, ...messages.map(([, message]) => message)]
        .find(label => pattern.test(label.replace(/\bwheel arches?\b/gi, "").replace(/\bwheel arch\b/gi, "")));
      assert(!wrongLabel, route + ": wheel-specific interface copy: " + wrongLabel);
    }
    assert.equal(Object.keys(byLocale).length, 19);
    assert(Object.values(byLocale).every(count => count === 20));
    console.log({ servicePages: rows.length, locales: Object.keys(byLocale).length, sitemapUrls: routes.length, imageLocations: images });
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
