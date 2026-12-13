const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const site = "https://www.pinturatorrevieja.com";
const keys = ["body", "paint", "bumper", "bodyPaint", "fullPaint", "scratches", "polish", "headlights", "door", "bonnet", "wing"];

// SSR card positions in display order, independent of href and translated copy.
// Update these expectations when intentionally reordering the service cards.
const layouts = [
  ["es", [[4],[1],[3],[0],[2],[5],[6],[7],[9],[8],[10]]],
  ["en", [[1,9],[0,5],[2,8],[4,13],[6],[10,14],[11,15],[12,16],[17],[18],[19]]],
  ["ru uk", [[4],[0,1],[3],[10],[2,11],[7,12],[8,13],[9,14],[15],[16],[17]]],
  ["de pl", [[1],[0],[2],[5],[6],[7],[8],[9],[10],[11],[12]]],
  ["fr nl it nb fi da sv sk hu bg pt el cs", [[6],[7],[8],[9],[10],[11],[12],[13],[14],[15],[16]]],
];
const cardLayouts = Object.fromEntries(layouts.flatMap(([locales, slots]) =>
  locales.split(" ").map(locale => [locale, Object.fromEntries(
    slots.flatMap((positions, i) => positions.map(position => [position, keys[i]])),
  )])));

function loadServiceRoutes() {
  const loadConfig = (file, imports = {}) => {
    const source = fs.readFileSync(path.join(__dirname, "../src/config", file), "utf8");
    const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } });
    const exports = {};
    // Load only the two local, trusted config modules, not application code or HTML.
    new Function("exports", "require", outputText)(exports, name => {
      if (!Object.hasOwn(imports, name)) throw new Error(`Unexpected catalog config import: ${name}`);
      return imports[name];
    });
    return exports;
  };
  const localeConfig = loadConfig("locales.ts");
  return loadConfig("service-translation-paths.ts", { "@/config/locales": localeConfig }).serviceTranslationPaths;
}

function catalogCards(main) {
  const cards = [];
  for (const [tag] of main.matchAll(/<a\b[^>]*>/gi)) {
    const classes = new Set((tag.match(/\sclass="([^"]*)"/i)?.[1] || "").split(/\s+/));
    if (/\sdata-language-option(?:[\s=>])/i.test(tag) || !classes.has("group") || !classes.has("rounded") ||
      !classes.has("border-white/12") || !(classes.has("bg-black/30") || classes.has("bg-white/[0.035]"))) continue;
    cards.push(tag.match(/\shref="([^"]*)"/i)?.[1].replaceAll("&amp;", "&") ?? "");
  }
  return cards;
}

function auditCatalog(pathname, locale, cards, pages, routes) {
  const layout = cardLayouts[locale];
  if (!layout) throw new Error(`No catalog card expectations for ${locale}`);
  const errors = [];
  const count = Math.max(cards.length, ...Object.keys(layout).map(Number).map(index => index + 1));
  for (let i = 0; i < count; i++) {
    const key = layout[i];
    const expected = key ? routes[key]?.[locale] : null;
    const actual = cards[i] || null;
    let url;
    try { if (actual) url = new URL(actual, site + pathname); } catch { /* Report malformed href below. */ }
    const target = url?.origin === site ? pages[url.pathname] : null;
    let reason;
    if (key && !expected) reason = "missing localized route in serviceTranslationPaths";
    else if (!actual) reason = "missing card or href";
    else if (!url || url.origin !== site) reason = "catalog card must point to an internal route";
    else if (!target || target.status !== 200) reason = "target route missing or not HTTP 200";
    else if (target.lang !== locale) reason = `target language is ${target.lang}, not ${locale}`;
    else if (expected && url.pathname !== expected) reason = "wrong localized service route";
    if (reason) errors.push({
      source: pathname, locale, card: i + 1, serviceKey: key ?? null,
      actualHref: actual, expectedHref: expected ?? null, reason,
    });
  }
  return errors;
}

module.exports = { auditCatalog, catalogCards, loadServiceRoutes };
