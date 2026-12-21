const fs = require("node:fs");
const { auditCatalog, catalogCards, loadServiceRoutes } = require("./audit-catalog-links.cjs");
const base = process.env.AUDIT_BASE || "http://localhost:3000";
const site = "https://www.pinturatorrevieja.com";
const languages = "es en ru uk de fr pl nl it nb fi da sv sk hu bg pt el cs".split(" ");
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
const decode = (s) => s.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');
const clean = (s) => decode(s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim());
const pathOf = (url) => new URL(url, site).pathname;
const fetchPage = (path) => fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(20000) });

async function main() {
  const response = await fetchPage("/sitemap.xml");
  if (!response.ok) throw new Error("Sitemap unavailable");
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
  if (urls.length !== 912 || new Set(urls).size !== urls.length) throw new Error("Unexpected or duplicate sitemap URLs");
  const errors = [], rows = {}, externalTargets = new Set(), queue = urls.slice();
  await Promise.all(Array.from({ length: 10 }, async () => {
    while (queue.length) {
      const url = queue.shift(), path = pathOf(url), result = await fetchPage(path), html = await result.text();
      const lang = attr(html.match(/<html\b[^>]*>/i)?.[0] || "", "lang");
      const expected = languages.includes(path.split("/")[1]) ? path.split("/")[1] : "es";
      const headLinks = [...html.matchAll(/<link\b[^>]*>/gi)].map(item => item[0]);
      const canonical = headLinks.filter(tag => attr(tag, "rel") === "canonical").map(tag => attr(tag, "href"));
      const alternates = Object.fromEntries(headLinks.filter(tag => attr(tag, "rel") === "alternate" && attr(tag, "hreflang")).map(tag => [attr(tag, "hreflang"), attr(tag, "href")]));
      const main = html.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1] || "";
      if (result.status !== 200 || canonical.length !== 1 || canonical[0] !== url || lang !== expected || (main.match(/<h1\b/g) || []).length !== 1 || /noindex/i.test(result.headers.get("x-robots-tag") || "") || /<meta name="robots" content="[^"]*noindex/i.test(html)) errors.push(`HTTP/canonical/SSR/language: ${path}`);
      if (Object.keys(alternates).length !== languages.length + 1 ||
          !languages.every(key => alternates[key]?.startsWith(site + "/")) ||
          alternates[lang] !== url) errors.push(`Incomplete hreflang: ${path}`);
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
      if (!schemas.length) errors.push(`Missing JSON-LD: ${path}`);
      for (const match of schemas) JSON.parse(match[1]);
      let whatsapp = 0, phone = 0;
      const anchors = [], languageLinks = [];
      for (const [, tag, content] of html.matchAll(/(<a\b[^>]*>)(.*?)<\/a>/gs)) {
        const href = decode(attr(tag, "href") || "");
        if (href.startsWith("https://wa.me/")) {
          const chat = new URL(href);
          if (chat.pathname !== "/34610960974" || !chat.searchParams.get("text")?.trim()) errors.push(`Invalid WhatsApp: ${path}`);
          whatsapp++;
        }
        if (href.startsWith("tel:")) {
          if (href.replace(/\s/g, "") !== "tel:+34610960974") errors.push(`Invalid phone: ${path}`);
          phone++;
        }
        if (!href.startsWith("/") || href.startsWith("//")) continue;
        const target = pathOf(href);
        externalTargets.add(target);
        if (attr(tag, "data-language-option")) languageLinks.push([attr(tag, "hreflang"), target]);
        else anchors.push({ target, label: clean(content), href });
      }
      if (!whatsapp || (!phone && /data-lead-type="(?:contact|service|city)"/.test(html))) errors.push(`Missing contact action: ${path}`);
      rows[path] = { lang, status: result.status, alternates, anchors, languageLinks, incoming: 0, depth: null };
      if (path === "/servicios" || path === `/${expected}/servicios`) rows[path].catalogCards = catalogCards(main);
    }
  }));
  const targetQueue = [...externalTargets].filter(path => !rows[path]);
  await Promise.all(Array.from({length: 8}, async () => {
    while (targetQueue.length) {
      const path = targetQueue.shift(), response = await fetchPage(path);
      if (response.status !== 200) errors.push(`Broken or redirected internal link: ${path} (${response.status})`);
      await response.body?.cancel();
    }
  }));
  for (const [path, row] of Object.entries(rows)) {
    const { alternates, lang } = row;
    if (alternates.es && alternates["x-default"] !== alternates.es) errors.push(`x-default: ${path}`);
    for (const [locale, url] of Object.entries(alternates)) {
      const target = rows[pathOf(url)];
      if (!target || (locale !== "x-default" && (target.lang !== locale || target.alternates[lang] !== site + path))) errors.push(`hreflang: ${path} → ${url}`);
    }
    if (row.languageLinks.length !== 19) errors.push(`Incomplete language menu: ${path}`);
    for (const [locale, target] of row.languageLinks) if (rows[target]?.lang !== locale || (alternates[locale] && alternates[locale] !== site + target)) errors.push(`Language menu: ${path} → ${target}`);
    for (const target of new Set(row.anchors.map(link => link.target))) if (target !== path && rows[target]) rows[target].incoming++;
  }
  const serviceRoutes = loadServiceRoutes();
  let catalogCount = 0, cardCount = 0;
  for (const locale of languages) {
    const path = locale === "es" ? "/servicios" : `/${locale}/servicios`;
    const cards = rows[path]?.catalogCards;
    if (cards) { catalogCount++; cardCount += cards.length; }
    for (const error of auditCatalog(path, locale, cards ?? [], rows, serviceRoutes)) {
      errors.push(`Catalog: ${JSON.stringify(error)}`);
    }
  }
  const stats = {};
  for (const locale of languages) {
    const home = `/${locale}`, pending = [home];
    rows[home].depth = 0;
    for (const source of pending) for (const { target } of rows[source].anchors) {
      if (rows[target]?.lang !== locale || rows[target].depth !== null) continue;
      rows[target].depth = rows[source].depth + 1;
      pending.push(target);
    }
    const group = Object.values(rows).filter(row => row.lang === locale);
    stats[locale] = { pages: group.length, links: group.reduce((n, row) => n + row.anchors.length, 0), unreachable: group.filter(row => row.depth === null).length, maxDepth: Math.max(...group.map(row => row.depth ?? 0)) };
  }
  if (process.env.AUDIT_REPORT) fs.writeFileSync(process.env.AUDIT_REPORT, JSON.stringify({ urls, stats, rows, errors }, null, 2));
  console.log({ urls: urls.length, targets: externalTargets.size, catalogs: catalogCount, cards: cardCount, errors: errors.length });
  if (errors.length) { console.error(errors.slice(0, 30)); process.exitCode = 1; }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
