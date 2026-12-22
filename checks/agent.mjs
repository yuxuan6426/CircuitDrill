import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import bank from "../src/data/bank.json" with { type: "json" };
import manifest from "../agent.json" with { type: "json" };
import index from "../public/questions.json" with { type: "json" };
import { query, views, catalog } from "../scripts/catalog.mjs";
const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8").replaceAll(
    "\r\n",
    "\n",
  );
const run = (args) =>
  spawnSync(process.execPath, ["cli.mjs", ...args], {
    cwd: new URL("../", import.meta.url),
    encoding: "utf8",
  });
test("metadata and course sources agree; index contains no answer fields", () => {
  assert.deepEqual(catalog, index.items);
  assert.equal(index.count, bank.questions.length);
  assert.equal(index.bankVersion, bank.bankVersion);
  assert.equal(manifest.bankVersion, bank.bankVersion);
  assert.equal(index.count, 21);
  assert.deepEqual(views, manifest.views);
  for (const item of index.items) {
    assert.deepEqual(Object.keys(item), [
      "id",
      "title",
      "titleEn",
      "chapter",
      "tags",
      "source",
      "practice",
    ]);
    assert.equal(new URL(item.practice).searchParams.get("q"), item.id);
    assert.ok(item.titleEn.length);
  }
});
test("every question-only response omits answers, checks, judgments and answer figures", () => {
  for (const q of bank.questions) {
    const record = query(["show", q.id]);
    assert.deepEqual(record, query(["show", q.id, "question"]));
    assert.equal(record.view, "question");
    assert.equal(record.question.prompt, q.prompt);
    assert.deepEqual(record.question.source, q.source);
    assert.deepEqual(Object.keys(record).sort(), [
      "bankVersion",
      "figures",
      "ok",
      "question",
      "view",
    ]);
    assert.deepEqual(
      Object.keys(record.question).sort(),
      [...Object.keys(catalog[0]), "origin", "prompt"].sort(),
    );
    assert.ok(
      !/\/(?:solutions|grading|homework)\//.test(JSON.stringify(record)),
    );
    for (const img of record.figures)
      assert.ok(
        q.prompt.includes(img.file.slice(7)) || q.figure === img.file.slice(7),
      );
  }
  assert.equal(query(["show", "8.16"]).figures.length, 0);
  assert.equal(query(["show", "9.2"]).figures.length, 2);
  assert.equal(
    query(["show", "2.9"]).figures[0].file,
    "public/figures/p2.9-original.png",
  );
});
test("each answer comes from exactly one authored Markdown file; figures resolve", () => {
  for (const q of bank.questions) {
    for (const view of views.slice(1)) {
      const v = query(["show", q.id, view]);
      assert.equal(v.view, view);
      const filename =
        "sources/" +
        (view === "solution" ? "solutions" : view) +
        "/" +
        q.id +
        ".md";
      assert.equal(v.answer.origin, filename);
      assert.equal(
        v.answer.markdown,
        read(filename).trim().replaceAll("../../public/figures/", "./figures/"),
      );
      for (const image of v.figures) {
        assert.ok(
          existsSync(new URL("../" + image.file, import.meta.url)),
          image.file,
        );
        assert.equal(image.url, manifest.base + image.file.slice(7));
      }
    }
  }
});
test("chapters, aliases, multi-term lookup and empty matches", () => {
  assert.deepEqual(
    bank.categories.map((c) => query(["list", c.id]).count),
    [4, 1, 4, 4, 5, 3],
  );
  for (const phrase of [
    "74138",
    "全加器",
    "Full Adder",
    "８．１６",
    "NAND decoder",
  ]) {
    assert.deepEqual(
      query(["search", phrase]).items.map((i) => i.id),
      ["8.16"],
    );
  }
  assert.equal(query(["search", "op", "amp"]).count, 4);
  assert.equal(query(["search", "8-extra"]).items[0].id, "8-extra");
  assert.deepEqual(query(["search", "nonexistent"]).items, []);
});
test("documented examples replay offline with the advertised fields", () => {
  for (const { argv, expect, absent = [] } of manifest.examples) {
    assert.deepEqual(argv.slice(0, 2), ["node", "cli.mjs"]);
    const r = run(argv.slice(2));
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stderr, "");
    const out = JSON.parse(r.stdout);
    for (const [key, value] of Object.entries(expect))
      assert.equal(
        key.split(".").reduce((a, k) => a[k], out),
        value,
      );
    for (const k of absent) assert.ok(!(k in out));
  }
});
test("invalid requests fail closed with a structured error and no stdout", () => {
  for (const [args, code] of [
    [["show", "9.99"], "NOT_FOUND"],
    [["show", "../README.md"], "NOT_FOUND"],
    [["show", "8.16", "all"], "BAD_VIEW"],
    [["list", "ch88"], "BAD_CHAPTER"],
    [["search", "  "], "BAD_QUERY"],
    [["show", "1.9", "solution", "more"], "USAGE"],
  ]) {
    const r = run(args);
    assert.equal(r.status, 2);
    assert.equal(r.stdout, "");
    assert.equal(JSON.parse(r.stderr).code, code);
  }
});
