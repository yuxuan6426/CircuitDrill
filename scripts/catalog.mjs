import bank from "../src/data/bank.json" with { type: "json" };
import titles from "../sources/index.en.json" with { type: "json" };

export const site = "https://yuxuan6426.github.io/CircuitDrill/";
export const repo = "https://github.com/yuxuan6426/CircuitDrill";
export const views = ["question", "grading", "homework", "solution"];
export const bankVersion = bank.bankVersion;
const questions = new Map(bank.questions.map((q) => [q.id, q]));
if (questions.size !== Object.keys(titles).length)
  throw new Error("Update sources/index.en.json");
export const catalog = bank.questions.map(
  ({ id, title, categoryId, tags, source }) => {
    if (!Object.hasOwn(titles, id) || !titles[id].trim())
      throw new Error("Missing English title for " + id);
    return {
      id,
      title,
      titleEn: titles[id],
      chapter: categoryId,
      tags,
      source,
      practice: site + "?q=" + encodeURIComponent(id),
    };
  },
);

export class RequestError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
function fail(code, message) {
  throw new RequestError(code, message);
}
function fold(text) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s·–—-]/gu, "");
}
function show(id, view) {
  const item = catalog.find((r) => r.id === id);
  if (!item) fail("NOT_FOUND", "Unknown exercise ID. Run node cli.mjs list.");
  if (!views.includes(view))
    fail("BAD_VIEW", "Choose question, grading, homework or solution.");
  const q = questions.get(id);
  const out = {
    view,
    question: { ...item, prompt: q.prompt, origin: "sources/questions.json" },
  };
  const figures = new Set(q.figure ? [q.figure] : []);
  if (view !== "question") {
    const variant = q.variants.find((v) => v.id === "common");
    if (!variant?.[view])
      fail(
        "UNAVAILABLE",
        "This answer is not available in the common edition.",
      );
    const folder = view === "solution" ? "solutions" : view;
    out.answer = {
      markdown: variant[view],
      origin: "sources/" + folder + "/" + id + ".md",
    };
  }
  for (const text of [q.prompt, out.answer?.markdown || ""]) {
    for (const m of text.matchAll(/!\[[^\]]*\]\(\.\/(figures\/[\w.-]+)\)/gu))
      figures.add(m[1]);
  }
  out.figures = Array.from(figures, (path) => ({
    file: "public/" + path,
    url: site + path,
  }));
  return out;
}

export function query(argv) {
  const [op, a, b] = argv;
  const base = { ok: true, bankVersion };
  if (
    argv.length === 0 ||
    (argv.length === 1 && ["help", "--help", "-h"].includes(op))
  ) {
    return {
      ...base,
      usage: [
        "node cli.mjs list [ch08]",
        "node cli.mjs search <words>",
        "node cli.mjs show <id> [question|grading|homework|solution]",
      ],
      defaultView: "question",
      language: "zh-CN",
      guide: "AGENTS.md",
    };
  }
  if (op === "show" && [2, 3].includes(argv.length))
    return { ...base, ...show(a, b === undefined ? "question" : b) };
  let items;
  if (op === "list" && argv.length <= 2) {
    if (a !== undefined && !bank.categories.some((c) => c.id === a))
      fail("BAD_CHAPTER", "Use a listed chapter code, e.g. ch08.");
    items = a ? catalog.filter((r) => r.chapter === a) : catalog;
  } else if (op === "search" && argv.length >= 2) {
    const input = argv.slice(1).join(" ").trim();
    if (!fold(input) || input.length > 160)
      fail("BAD_QUERY", "Provide a search term of 1–160 characters.");
    const words = input.split(/\s+/u).map(fold).filter(Boolean);
    items = catalog.filter((r) => {
      const haystack = fold(
        [r.id, r.chapter, r.title, r.titleEn, r.source.section, ...r.tags].join(
          " | ",
        ),
      );
      return words.every((term) => haystack.includes(term));
    });
  } else fail("USAGE", "Invalid arguments. Run node cli.mjs help.");
  return { ...base, count: items.length, items };
}
