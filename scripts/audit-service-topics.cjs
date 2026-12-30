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
    assert.equal(routes.length, 931);
    assert.equal(new Set(routes).size, routes.length);
    assert.equal(images, 950);

    const rows = [];
    for (let i = 0; i < routes.length; i += 24) {
      const batch = routes.slice(i, i + 24).map(route => [route, fs.readFileSync(path.join(app, route + ".html"), "utf8")]);
      rows.push(...await page.evaluate(batch => batch.map(([route, source]) => {
        const doc = new DOMParser().parseFromString(source, "text/html");
        const main = doc.querySelector("main");
        if (!main) throw new Error(route + ": missing SSR main");
        const text = nodes => [...nodes].map(node => node.textContent.trim()).filter(Boolean);
        const sectionLabels = text([...main.querySelectorAll("h2, p")].filter(node =>
          node.tagName === "H2" || node.classList.contains("uppercase")));
        const estimate = main.querySelector('a[data-lead-position="estimate"]');
        const cta = text(estimate?.closest("section")?.querySelectorAll("h2") ?? []);
        const messages = [...main.querySelectorAll('a[href^="https://wa.me/"]')].map(link => {
          const url = new URL(link.href);
          return [url.pathname, url.searchParams.get("text")];
        });
        return { route, key: main.dataset.leadType === "service" ? main.dataset.leadService : undefined,
          locale: doc.documentElement.lang, sectionLabels, cta, messages,
          headings: text(main.querySelectorAll("h1")),
          steps: text(main.querySelectorAll("ol li")),
          faq: text(main.querySelectorAll("#faq h3, #faq p, details")),
          images: [...main.querySelectorAll("img")].map(img => [img.getAttribute("src"), img.getAttribute("alt")]),
          links: [...main.querySelectorAll('a[href^="/"]')].map(a => [a.getAttribute("href"), a.textContent.trim()]),
          video: [...doc.querySelectorAll('script[type="application/ld+json"]')].reduce((n, script) =>
            n + (script.textContent.match(/"@type"\s*:\s*"VideoObject"/g) ?? []).length, 0) };
      }), batch));
    }

    assert.equal(rows.length, 931);
    assert.equal(rows.reduce((n, row) => n + row.video, 0), 38);
    const services = rows.filter(row => row.key);
    assert.equal(services.length, 380);
    assert.equal(new Set(services.map(row => row.key)).size, 20);
    // A real portfolio project must be discoverable from its matching service
    // in the same language, and retain all six original images in SSR.
    const wheelProjectSlug = "restauracion-llantas-bmw-torrevieja";
    const wheelProjects = rows.filter(row => row.route.endsWith("/" + wheelProjectSlug));
    assert.equal(wheelProjects.length, 19);
    for (const project of wheelProjects) {
      assert.match(project.headings[0], /BMW/, project.route);
      const projectImages = project.images.filter(([src]) => src && decodeURIComponent(src).includes("/images/projects/bmw-wheel-restoration/"));
      assert.equal(new Set(projectImages.map(([src]) => src)).size, 6, project.route + ": project photographs");
      assert(projectImages.every(([, alt]) => alt?.trim()), project.route + ": localized project image captions");
      const service = services.find(row => row.key === "wheels" && row.locale === project.locale);
      assert(service, project.route + ": corresponding wheel service");
      assert(service.links.some(([href]) => href === project.route), service.route + ": link to BMW case");
      assert(project.links.some(([href]) => href === service.route), project.route + ": link back to wheel service");
    }
    const bumperProjectSlug = "reparacion-pintura-paragolpes-trasero-bmw-x5-torrevieja";
    const bumperProjects = rows.filter(row => row.route.endsWith("/" + bumperProjectSlug));
    assert.equal(bumperProjects.length, 19);
    for (const project of bumperProjects) {
      assert.match(project.headings[0], /BMW X5/, project.route);
      const projectImages = project.images.filter(([src]) => src && decodeURIComponent(src).includes("/images/projects/bmw-x5-rear-bumper/"));
      assert.equal(new Set(projectImages.map(([src]) => src)).size, 4, project.route + ": project photographs");
      assert(projectImages.every(([, alt]) => alt?.trim()), project.route + ": localized project image captions");
      const service = services.find(row => row.key === "bumper" && row.locale === project.locale);
      assert(service, project.route + ": corresponding bumper service");
      assert(service.links.some(([href]) => href === project.route), service.route + ": link to BMW X5 case");
      assert(project.links.some(([href]) => href === service.route), project.route + ": link back to bumper service");
    }
    const touranProjectSlug = "reparacion-pintura-puerta-volkswagen-touran-torrevieja";
    const touranProjects = rows.filter(row => row.route.endsWith("/" + touranProjectSlug));
    assert.equal(touranProjects.length, 19);
    for (const project of touranProjects) {
      assert.match(project.headings[0], /Volkswagen Touran/, project.route);
      const projectImages = project.images.filter(([src]) => src && decodeURIComponent(src).includes("/images/projects/vw-touran-door/"));
      assert.equal(new Set(projectImages.map(([src]) => src)).size, 3, project.route + ": project photographs");
      assert(projectImages.every(([, alt]) => alt?.trim()), project.route + ": localized project image captions");
      const service = services.find(row => row.key === "door" && row.locale === project.locale);
      assert(service, project.route + ": corresponding door service");
      assert(service.links.some(([href]) => href === project.route), service.route + ": link to Volkswagen Touran case");
      assert(project.links.some(([href]) => href === service.route), project.route + ": link back to door service");
    }
    const byLocale = {};
    for (const { route, key, locale, sectionLabels, cta, messages, headings, images } of rows) {
      if (key) byLocale[locale] = (byLocale[locale] ?? 0) + 1;
      const prefix = route.split("/")[1];
      assert.equal(locale, wheelTerms[prefix] ? prefix : "es", route + ": HTML language");
      assert(headings.length === 1 && headings[0], route + ": localized H1");
      assert(images.every(([, alt]) => alt !== null), route + ": missing ALT attribute");
      assert((!key || messages.length) && messages.every(([number, text]) => number === "/34610960974" && text?.trim()), route + ": WhatsApp");
      if (key === "wheels") continue;
      const pattern = wheelTerms[locale];
      assert(pattern, route + ": missing locale-specific vocabulary");
      const labels = key ? sectionLabels : sectionLabels.filter(label =>
        /^(?:Il lavoro parte dalle condizioni del cerchio|Arbeid tilpasset felgens tilstand|Kunnostus vanteen kunnon mukaan|Åtgärder efter fälgens skick|Recuperação de acordo com o estado da jante|Εργασία ανάλογα με την κατάσταση της ζάντας|Zo verloopt de velgenrenovatie|Invia le foto dei cerchi)$/iu.test(label));
      const wrongLabel = [...labels, ...cta, ...(key ? messages.map(([, message]) => message) : [])]
        .find(label => pattern.test(label.replace(/\bwheel arches?\b/gi, "").replace(/\bwheel arch\b/gi, "")));
      assert(!wrongLabel, route + ": wheel-specific interface copy: " + wrongLabel);
    }
    assert.equal(Object.keys(byLocale).length, 19);
    assert(Object.values(byLocale).every(count => count === 20));
    if (process.env.AUDIT_TOPIC_REPORT) fs.writeFileSync(process.env.AUDIT_TOPIC_REPORT, JSON.stringify(rows));
    console.log({ pages: rows.length, servicePages: services.length, locales: Object.keys(byLocale).length, sitemapUrls: routes.length, imageLocations: images });
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
