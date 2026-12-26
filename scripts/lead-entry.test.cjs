// Run after the production build. Only the local inline contact handler runs.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = file => fs.readFileSync(".next/server/app/" + file, "utf8");
const paths = JSON.parse(read("lead-paths.json.body"));
const script = read("es.html").match(/<script id="paintlab-lead-events">([\s\S]*?)<\/script>/)[1];
const origin = "https://www.pinturatorrevieja.com";
const flush = () => new Promise(resolve => setImmediate(resolve));

test("static path list exactly matches the current sitemap", () => {
  const urls = Array.from(read("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
  assert.equal(new Set(paths).size, 912);
  assert.deepEqual(paths.map(path => origin + path).sort(), urls.sort());
});

function fixture(stored, response = Promise.resolve({ ok: true, json: () => paths })) {
  const handlers = {}, events = [];
  const location = new URL(origin + "/es?marker=private#fixture");
  const window = {
    addEventListener: (key, fn) => { handlers[key] = fn; },
    gtag: (_, name, params) => events.push({ name, params }),
  };
  const main = { dataset: { leadType: "home" } };
  const canonical = { getAttribute: () => origin + location.pathname };
  const document = {
    documentElement: { lang: "es" },
    querySelector: key => key.startsWith("main") ? main : canonical,
  };
  const storage = {
    getItem: () => stored,
    setItem: (_, value) => { stored = value; },
    removeItem: () => { stored = null; },
  };
  class Element {
    closest() { return this; }
  }
  const link = Object.assign(new Element(), { href: "tel:123", dataset: { leadPosition: "footer" } });
  vm.runInNewContext(script, {
    URL, Element, window, location, document, sessionStorage: storage, AbortController,
    fetch: () => response,
  });
  return {
    events, location, canonical,
    entry: () => JSON.parse(stored),
    click: () => handlers.click({ target: link }),
    consent(allowed) {
      window.paintLabAnalyticsAllowed = allowed;
      handlers[allowed ? "paintlab:analytics-start" : "paintlab:analytics-stop"]();
    },
  };
}

test("untrusted storage never overrides the first valid page", async () => {
  const invalid = ["/fixture-not-a-catalogue-page", "/es?x=1", "/es#", "/es/", "/reviews-admin",
    "/en/../es", "/%65s", "/ES", "//es", "/es/privacy", "/es/servicios", null, ["/en"]];
  for (const path of invalid) {
    const f = fixture(JSON.stringify({ path, at: Date.now() }));
    f.consent(true);
    f.click();
    await flush();
    assert.equal(f.entry().path, "/es");
    assert.equal(f.events[0].params.consented_entry_path, "/es");
  }
});

test("reject non-catalogue source and canonical mismatch, preserve valid entry across navigation", async () => {
  const f = fixture(null);
  f.click();
  f.location.pathname = "/private-example";
  f.consent(true);
  f.click();
  await flush();
  assert.equal(f.entry(), null);
  f.location.pathname = "/es";
  f.canonical.getAttribute = () => origin + "/en";
  f.click();
  await flush();
  assert.equal(f.events.length, 0);
  f.canonical.getAttribute = () => origin + f.location.pathname;
  f.click();
  await flush();
  f.location.pathname = "/en";
  f.click();
  await flush();
  assert.equal(f.events[1].params.consented_entry_path, "/es");
  assert.equal(f.events[1].params.source_page_path, "/en");
  assert(!JSON.stringify(f.events).includes("marker"));
  f.consent(false);
  assert.equal(f.entry(), null);
});

test("revocation invalidates pending requests and queued clicks", async () => {
  const { promise, resolve } = Promise.withResolvers();
  const f = fixture(null, promise);
  f.consent(true);
  f.click();
  f.consent(false);
  resolve({ ok: true, json: () => paths });
  await flush();
  assert.equal(f.entry(), null);
  assert.equal(f.events.length, 0);
});

test("only a fresh catalogue entry survives reload", async () => {
  for (const [stored, expected] of [
    [JSON.stringify({ path: "/en", at: Date.now() }), "/en"],
    [JSON.stringify({ path: "/en", at: Date.now() - 1800000 }), "/es"],
    [JSON.stringify({ path: "/en", at: Date.now() + 60000 }), "/es"],
    ["broken", "/es"],
  ]) {
    const f = fixture(stored);
    f.consent(true);
    await flush();
    assert.equal(f.entry().path, expected);
  }
});

test("catalogue failure does not release unverified parameters", async () => {
  const f = fixture(null, Promise.resolve({ ok: false }));
  f.consent(true);
  f.click();
  await flush();
  assert.equal(f.entry(), null);
  assert.equal(f.events.length, 0);
});

test("estimate and booking buttons remain distinct across all homepages", () => {
  const homes = paths.filter(path => /^\/[a-z]{2}$/.test(path));
  assert.equal(homes.length, 19);
  for (const path of homes) {
    const page = read(path.slice(1) + ".html");
    for (const position of ["estimate", "booking", "footer"]) {
      assert.equal(page.split('data-lead-position="' + position + '"').length, 2, path + " " + position);
    }
  }
});
