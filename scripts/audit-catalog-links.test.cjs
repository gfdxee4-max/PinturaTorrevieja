const assert = require("node:assert/strict");
const { test } = require("node:test");
const { auditCatalog, catalogCards, loadServiceRoutes } = require("./audit-catalog-links.cjs");

const routes = loadServiceRoutes();
const localeOrder = ["paint", "body", "bumper", null, "bodyPaint", "paint", "fullPaint", null,
  "bumper", "body", "scratches", "polish", "headlights", "bodyPaint", "scratches", "polish",
  "headlights", "door", "bonnet", "wing"];
const card = href => `<a class="group rounded border border-white/12 bg-black/30" href="${href}">Service</a>`;

function fixture() {
  const cards = localeOrder.map(key => key ? routes[key].en : "/en/other-service");
  const pages = Object.fromEntries(cards.map(href => [href, { lang: "en", status: 200 }]));
  for (const locale of ["es", "de"]) pages[routes.paint[locale]] = { lang: locale, status: 200 };
  return { cards, pages };
}

function check(cards, pages, registry = routes) {
  return auditCatalog("/en/servicios", "en", catalogCards(cards.map(card).join("")), pages, registry);
}

test("correct localized cards, duplicate destinations and a same-origin absolute href pass", () => {
  const { cards, pages } = fixture();
  cards[0] = "https://www.pinturatorrevieja.com" + cards[0];
  assert.deepEqual(check(cards, pages), []);
});

test("language switcher and intentional non-card navigation are ignored", () => {
  const { cards, pages } = fixture();
  const languageSwitch = card("/es").replace("<a ", '<a data-language-option="true" ');
  const ordinaryLink = '<a href="/es">Español</a>';
  assert.deepEqual(auditCatalog("/en/servicios", "en",
    catalogCards(languageSwitch + ordinaryLink + cards.map(card).join("")), pages, routes), []);
});

for (const locale of ["es", "de"]) test(`rejects a ${locale} destination in an English card`, () => {
  const { cards, pages } = fixture();
  cards[0] = routes.paint[locale];
  assert.deepEqual(check(cards, pages), [{
    source: "/en/servicios", locale: "en", card: 1, serviceKey: "paint",
    actualHref: routes.paint[locale], expectedHref: routes.paint.en,
    reason: `target language is ${locale}, not en`,
  }]);
});

test("detects paint and fullPaint swapped without inspecting anchor text", () => {
  const { cards, pages } = fixture();
  [cards[5], cards[6]] = [cards[6], cards[5]];
  assert.deepEqual(check(cards, pages).map(error => [error.serviceKey, error.reason]),
    [["paint", "wrong localized service route"], ["fullPaint", "wrong localized service route"]]);
});

test("fails if the expected localized route is absent or not HTTP 200", () => {
  const { cards, pages } = fixture();
  delete pages[routes.fullPaint.en];
  assert.equal(check(cards, pages)[0].reason, "target route missing or not HTTP 200");
  pages[routes.fullPaint.en] = { lang: "en", status: 404 };
  assert.equal(check(cards, pages)[0].expectedHref, routes.fullPaint.en);
  assert.equal(check(cards, pages)[0].reason, "target route missing or not HTTP 200");
});

test("fails closed for missing href or missing registry entry", () => {
  const { cards, pages } = fixture();
  cards[6] = "";
  assert.equal(check(cards, pages)[0].reason, "missing card or href");
  assert.equal(check(cards, pages, { ...routes, fullPaint: {} })[0].reason,
    "missing localized route in serviceTranslationPaths");
});
