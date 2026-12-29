const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const ts = require("typescript");

function load(file, modules = {}) {
  const code = ts.transpileModule(readFileSync(join(__dirname, "..", file), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const exports = {};
  new Function("require", "exports", code)((id) => {
    if (id in modules) return modules[id];
    throw new Error(`Unexpected import: ${id}`);
  }, exports);
  return exports;
}

const site = load("lib/public-site.ts");

test("the public origin prefers the configured address, then Vercel's production domain", () => {
  assert.equal(site.publicSiteOrigin({ NEXT_PUBLIC_SITE_URL: "https://aurvit.example/", VERCEL_PROJECT_PRODUCTION_URL: "other.example" }), "https://aurvit.example");
  assert.equal(site.publicSiteOrigin({ VERCEL_PROJECT_PRODUCTION_URL: "aurvit.example" }), "https://aurvit.example");
  assert.equal(site.publicSiteOrigin({}), "http://localhost:5173");
});

test("robots and sitemap use the public origin and list only public pages", () => {
  const modules = { "@/lib/public-site": { ...site, publicSiteOrigin: () => "https://aurvit.example" } };
  const robots = load("app/robots.ts", modules).default();
  assert.equal(robots.sitemap, "https://aurvit.example/sitemap.xml");
  assert.deepEqual(robots.rules, { userAgent: "*", allow: "/", disallow: ["/api/", "/auth/"] });
  const urls = load("app/sitemap.ts", modules).default().map((entry) => entry.url);
  assert.deepEqual(urls, ["https://aurvit.example", ...["demo", "help", "privacy", "signup", "login"].map((path) => `https://aurvit.example/${path}`)]);
  for (const path of site.publicPages) {
    const folder = path === "/" ? "app" : ["/login", "/signup"].includes(path) ? `app/(auth)${path}` : `app${path}`;
    assert.ok(existsSync(join(__dirname, "..", folder, "page.tsx")), path);
  }
});
