import { readFileSync, statSync } from "node:fs";
import assert from "node:assert/strict";
import { site, repo, catalog } from "./catalog.mjs";
const root = new URL("../", import.meta.url);
const read = (p) =>
  readFileSync(new URL(p, root), "utf8").replaceAll("\r\n", "\n");
const metadata = JSON.parse(read(".github/repository.json"));
const manifest = JSON.parse(read("agent.json"));
assert.equal(metadata.homepage, site);
assert.equal(repo, "https://github.com/" + metadata.repository);
assert.equal(manifest.base, site);
assert.ok(
  metadata.description.length > 0 && metadata.description.length <= 350,
);
assert.ok(metadata.topics.length > 0 && metadata.topics.length <= 20);
assert.equal(new Set(metadata.topics).size, metadata.topics.length);
for (const topic of metadata.topics)
  assert.match(topic, /^[a-z0-9][a-z0-9-]{0,49}$/);
const required = [
  "agent.json",
  "llms.txt",
  "llms-full.txt",
  "questions.json",
  "questions.schema.json",
  "guide/index.html",
  "guide/entries.js",
  "guide/styles.css",
  "guide/app.js",
];
for (const name of required)
  assert.equal(read("dist/" + name), read("public/" + name), name);
for (const name of required.slice(0, 3))
  assert.equal(read(name), read("dist/" + name), name);
for (const name of [
  "AGENTS.md",
  "skills/circuitdrill/SKILL.md",
  "README.md",
  "README.en.md",
  "docs/agent.md",
  "docs/agent.en.md",
  "docs/workspace.md",
  "docs/workspace.en.md",
])
  assert.ok(read(name).trim().length > 0);
const prefix = new URL(site);
const verifyPath = (link, base = site) => {
  const u = new URL(link, base);
  if (u.origin === prefix.origin) {
    assert.ok(u.pathname.startsWith(prefix.pathname), u.href);
    const rel =
      u.pathname.slice(prefix.pathname.length) +
      (u.pathname.endsWith("/") ? "index.html" : "");
    assert.ok(statSync(new URL("dist/" + rel, root)).isFile(), u.href);
    if (u.searchParams.has("q"))
      assert.ok(
        catalog.some((q) => q.id === u.searchParams.get("q")),
        u.href,
      );
  } else {
    const code = [
      repo + "/blob/main/",
      "https://raw.githubusercontent.com/" + metadata.repository + "/main/",
    ].find((b) => u.href.startsWith(b));
    if (code)
      assert.ok(
        statSync(new URL(u.href.slice(code.length), root)).isFile(),
        u.href,
      );
  }
};
for (const file of ["index.html", "guide/index.html"]) {
  const html = read("dist/" + file);
  for (const [, url] of html.matchAll(/\b(?:href|src)="([^"]+)"/gu))
    verifyPath(url, site + file);
}
for (const file of ["README.md", "README.en.md", "llms.txt", "llms-full.txt"]) {
  const doc = read(file);
  for (const [, u] of doc.matchAll(/\]\((https?:\/\/[^)\s]+)\)/gu))
    verifyPath(u);
}
for (const u of Object.values(manifest))
  if (typeof u === "string" && u.startsWith("https://")) verifyPath(u);
for (const item of catalog) verifyPath(item.practice);
for (const lang of ["zh", "en"])
  for (const theme of ["light", "dark"])
    for (const kind of ["cover", "flow"]) {
      const name = "guide/assets/" + kind + "-" + lang + "-" + theme + ".svg";
      assert.equal(read("dist/" + name), read("public/" + name));
    }
assert.ok(read("dist/index.html").includes("/CircuitDrill/agent.json"));
console.log(
  "Pages routes, public mirrors, topic proposal and question links verified.",
);
