"use strict";
const $ = (id) => document.getElementById(id);
const base = "https://github.com/yuxuan6426/CircuitDrill";
const url = new URL(location.href);
const params = url.searchParams;
let lang = params.get("lang") === "en" ? "en" : "zh";
let dark = params.get("theme")
  ? params.get("theme") === "dark"
  : matchMedia("(prefers-color-scheme: dark)").matches;
const texts = [...document.querySelectorAll("[data-i18n]")];
const items = window.exerciseIndex;
let current =
  items.find((q) => q.id === params.get("q")) ||
  items.find((q) => q.id === "8.16");
let view = "question";
const bits = [1, 0, 1];
let revealed = false;
const messages = {
  zh: {
    ...Object.fromEntries(texts.map((el) => [el.dataset.i18n, el.textContent])),
    title: "CircuitDrill · 查题与 Agent 指南",
    light: "浅色",
    hide: "隐藏输出",
    flow: "同一份题库生成练习页、离线查询与检索目录",
    selected: "已选中",
    count: " 道",
    none: "没有匹配项，请换个题号或关键词。",
    copied: "已复制",
    fallback: "已选中文本，请按 Ctrl+C 或使用系统复制。",
    questionNote: "只取题面、题图和出处。先自己做，保留推理空间。",
    gradingNote: "查看答题卡上必须写出的步骤与结论。",
    homeworkNote: "按作业格式，核对中间列式、图表和计算。",
    solutionNote: "阅读详细推导，逐项对照依据与阅卷要点。",
  },
  en: {
    title: "CircuitDrill · Exercise and agent guide",
    skip: "Skip to lookup",
    practice: "Practice",
    dark: "Dark",
    light: "Light",
    eyebrow: "Electronics / Study guide",
    head1: "Try it first.",
    head2: "Then check your steps.",
    lead: "Find the version assigned in class. Read the question first, then choose a marking answer, a worked assignment or the full derivation.",
    select: "Choose an exercise ↓",
    first: "Copy 8.16 prompt",
    hint: "Give the prompt to an AI assistant with local shell access.",
    experiment: "8.16　One-bit full adder",
    toggle: "Change A, B and carry-in C. Predict the sum and carry-out.",
    check: "Check",
    hide: "Hide",
    assume: "Decoder enabled. The selected output is low.",
    open: "Open 8.16 ↗",
    section1: "Exercise lookup",
    query: "Give your agent one exercise",
    lookupHelp:
      "Search by ID, component or topic in either language. Copy an offline command or the complete prompt.",
    filter: "Search the bank",
    item: "Exercise",
    view: "What to retrieve",
    question: "Question",
    grading: "Marking",
    homework: "Worked",
    solution: "Derivation",
    visit: "Open in practice ↗",
    command: "Offline command",
    copyCmd: "Copy command",
    prompt: "AI prompt",
    copyPrompt: "Copy prompt",
    section2: "Reuse and sources",
    resources: "Trace the classroom version",
    why: "Exercise 8.16 keeps the component constraints on textbook page 248. The instructor changed the task to a full adder. Cite the exercise ID, classroom requirement and chosen view together.",
    setup:
      "Use Node.js 24 at the repository root. The offline CLI needs no packages or network. Questions and answers remain in Chinese. The CLI never reads browser progress.",
    manual: "Read the agent guide ↗",
    rights:
      "MIT covers the code. Textbook and class materials retain their original rights.",
    notes: "Source notes ↗",
    flow: "One bank supplies the practice app, offline CLI and discovery index.",
    selected: "Selected",
    count: " matches",
    none: "No match. Try another ID or keyword.",
    copied: "Copied",
    fallback: "Text selected. Press Ctrl+C or use your device’s copy action.",
    questionNote: "Get the prompt, figures and source only. Work it out first.",
    gradingNote: "Check only the essential steps for a short exam answer.",
    homeworkNote: "Compare intermediate equations, tables and calculations.",
    solutionNote: "Trace a derivation and check the marking points.",
  },
};
function t(key) {
  return messages[lang][key];
}
function saveState() {
  params.set("lang", lang);
  params.set("theme", dark ? "dark" : "light");
  if (current) params.set("q", current.id);
  else params.delete("q");
  url.hash = location.hash;
  if (location.protocol !== "file:") history.replaceState(null, "", url);
}
function draw() {
  const address = bits[0] * 4 + bits[1] * 2 + bits[2];
  const total = bits.reduce((a, b) => a + b, 0);
  document.querySelectorAll("[data-pin]").forEach((button, i) => {
    button.setAttribute("aria-pressed", String(Boolean(bits[i])));
    button.querySelector("b").textContent = String(bits[i]);
  });
  // Only these eight numeric pin numbers and fixed SVG elements are drawn.
  const pins = $("pins");
  pins.replaceChildren();
  const svg = (tag, attrs, parent, label) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs))
      el.setAttribute(key, String(value));
    if (label !== undefined) el.textContent = String(label);
    parent.append(el);
    return el;
  };
  for (let i = 0; i < 8; i++) {
    const y = 21 + i * 21;
    const g = svg(
      "g",
      { class: i === address ? "trace active" : "trace" },
      pins,
    );
    svg("text", { x: 168, y: y + 4 }, g, i);
    svg(
      "circle",
      {
        cx: 193,
        cy: y,
        r: 4,
        fill: "var(--paper)",
        stroke: "currentColor",
        "stroke-width": 1.5,
      },
      g,
    );
    svg(
      "path",
      {
        d: "M197 " + y + "h94",
        stroke: "currentColor",
        "stroke-width": i === address ? 3 : 1.2,
      },
      g,
    );
    svg(
      "circle",
      { cx: 291, cy: y, r: i === address ? 4.5 : 2.5, fill: "currentColor" },
      g,
    );
    svg("text", { x: 306, y: y + 5 }, g, i === address ? 0 : 1);
  }
  $("pin-label").textContent =
    "ABC " + bits.join("") + " → /Y" + address + " = 0";
  $("bits-out").textContent = revealed
    ? "S = " + (total % 2) + "　Cₒ = " + Math.floor(total / 2)
    : "S = ?　Cₒ = ?";
  $("reveal").textContent = t(revealed ? "hide" : "check");
  $("reveal").setAttribute("aria-pressed", String(revealed));
}
function command(id, mode) {
  return "node cli.mjs show " + id + (mode === "question" ? "" : " " + mode);
}
function promptText(id, mode) {
  const cmd = command(id, mode);
  const request = mode === "question";
  if (lang === "zh")
    return (
      "请在 " +
      base +
      " 的本地副本中先读 AGENTS.md。若尚未克隆，用固定目录 D:/Study/CircuitDrill 或 ~/Study/CircuitDrill，保留已有改动。用 Node.js 24 在仓库根目录离线运行 " +
      cmd +
      "。" +
      (request
        ? "只给题面、题图路径和出处，等我作答后再继续。不要给提示、答案或推导。"
        : "按课堂版本，只解释本次请求的" +
          {
            grading: "标准阅卷答案",
            homework: "课程作业版",
            solution: "详细推导",
          }[mode] +
          "，列出引用文件。") +
      "附题号、实际命令与题源。不要读取学习记录。执行失败请报告原因。"
    );
  return (
    "Use a local checkout of " +
    base +
    ". If needed, clone to a permanent D:/Study/CircuitDrill or ~/Study/CircuitDrill and preserve existing changes. Read AGENTS.md. With Node.js 24 at the root, run " +
    cmd +
    " offline. " +
    (request
      ? "Return only the prompt, figure paths and source. Wait for my attempt without hints or answers."
      : "Explain only the requested " +
        {
          grading: "marking answer",
          homework: "worked assignment",
          solution: "derivation",
        }[mode] +
        " for the class version. Cite the file used.") +
    " Include the ID, actual command and source. Label any translation. Do not read student history. Report errors."
  );
}
function renderResult() {
  $("receipt").textContent = "";
  $("source").textContent = current
    ? (lang === "en" ? "Original source · " : "") + current.page
    : t("none");
  $("view-note").textContent = current ? t(view + "Note") : "";
  $("visit").hidden = !current;
  if (current) $("visit").href = "../?q=" + encodeURIComponent(current.id);
  $("cmd").textContent = current ? command(current.id, view) : "—";
  $("prompt").textContent = current ? promptText(current.id, view) : t("none");
  for (const el of document.querySelectorAll("[data-view]")) {
    el.setAttribute("aria-pressed", String(el.dataset.view === view));
    el.disabled = !current;
  }
  for (const id of ["copy-cli", "copy-text", "exercise"])
    $(id).disabled = !current;
}
const fold = (s) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s·–—-]/gu, "");
function filter() {
  const terms = $("filter")
    .value.trim()
    .split(/\s+/u)
    .map(fold)
    .filter(Boolean);
  const found = items.filter((q) => {
    const haystack = fold(
      [q.id, q.chapter, q.title, q.titleEn, ...q.tags].join("|"),
    );
    return terms.every((term) => haystack.includes(term));
  });
  if (!found.includes(current)) current = found[0];
  $("exercise").replaceChildren(
    ...found.map(
      (q) =>
        new Option(q.id + " · " + (lang === "en" ? q.titleEn : q.title), q.id),
    ),
  );
  if (current) $("exercise").value = current.id;
  $("match").textContent =
    found.length +
    (lang === "en" && found.length === 1 ? " match" : t("count"));
  renderResult();
}
function render() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.title = t("title");
  for (const el of texts) el.textContent = t(el.dataset.i18n);
  $("lang").textContent = lang === "zh" ? "EN" : "中文";
  $("theme").textContent = t(dark ? "light" : "dark");
  $("flow").src =
    "assets/flow-" + lang + "-" + (dark ? "dark" : "light") + ".svg";
  $("flow").alt = t("flow");
  $("full-diagram").href = $("flow").getAttribute("src");
  $("filter").placeholder =
    lang === "en"
      ? "full adder / 74138 / op amp"
      : "全加器 / 74138 / full adder";
  $("credits").href =
    base + "/blob/main/docs/workspace" + (lang === "en" ? ".en" : "") + ".md";
  draw();
  filter();
}
async function copy(text, element, notice) {
  try {
    await navigator.clipboard.writeText(text);
    notice.textContent = t("copied");
  } catch {
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    notice.textContent = t("fallback");
    element.scrollIntoView({ block: "center" });
  }
}
$("lang").onclick = () => {
  lang = lang === "zh" ? "en" : "zh";
  render();
  saveState();
};
$("theme").onclick = () => {
  dark = !dark;
  render();
  saveState();
};
document.querySelectorAll("[data-pin]").forEach((el, i) => {
  el.onclick = () => {
    bits[i] = 1 - bits[i];
    draw();
  };
});
$("reveal").onclick = () => {
  revealed = !revealed;
  draw();
};
$("filter").oninput = () => {
  view = "question";
  filter();
  saveState();
};
$("exercise").onchange = () => {
  current = items.find((q) => q.id === $("exercise").value);
  view = "question";
  renderResult();
  saveState();
};
document.querySelectorAll("[data-view]").forEach((el) => {
  el.onclick = () => {
    view = el.dataset.view;
    renderResult();
  };
});
$("copy-cli").onclick = () =>
  copy($("cmd").textContent, $("cmd"), $("receipt"));
$("copy-text").onclick = () =>
  copy($("prompt").textContent, $("prompt"), $("receipt"));
$("copy-first").onclick = async () => {
  const text = promptText("8.16", "question");
  const note = $("first-note");
  try {
    await navigator.clipboard.writeText(text);
    note.textContent = t("copied") + " · 8.16";
  } catch {
    note.textContent = text;
    await copy(text, note, $("receipt"));
  }
};
render();
