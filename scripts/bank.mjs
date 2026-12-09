import { createHash } from "node:crypto";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";

const file = (path) => new URL("../" + path, import.meta.url);
const read = async (path) =>
  (await readFile(file(path), "utf8")).replaceAll("\r\n", "\n");
const categories = [
  { id: "ch01", name: "第 1 章 · 基本半导体器件" },
  { id: "ch02", name: "第 2 章 · 放大电路基础" },
  { id: "ch03", name: "第 3 章 · 集成运算放大电路" },
  { id: "ch07", name: "第 7 章 · 数字电路基础" },
  { id: "ch08", name: "第 8 章 · 组合逻辑电路" },
  { id: "ch09", name: "第 9 章 · 时序逻辑电路" },
];
const rows = JSON.parse(await read("sources/questions.json"));
if (!rows.length || new Set(rows.map((row) => row.id)).size !== rows.length) {
  throw Error("题库需包含唯一题号");
}
const questions = await Promise.all(
  rows.map(async ({ id, sourcePage, categoryId, figure, ...fields }) => {
    if (!/^(?:[1-9]\.\d+|[1-9]-extra)$/.test(id))
      throw Error("题号无效：" + id);
    const category = categories.find(({ id }) => id === categoryId);
    if (!category || !sourcePage) throw Error("缺少题源：" + id);
    const [solution, grading, homework] = await Promise.all(
      ["solutions", "grading", "homework"].map(async (kind) =>
        (await read(`sources/${kind}/${id}.md`)).trim(),
      ),
    );
    if (!grading) throw Error(id + " 缺少标准阅卷答案");
    if (!homework) throw Error(id + " 缺少课程作业版");
    for (const heading of ["依据", "推导", "结果", "阅卷要点"]) {
      if (!solution.includes("### " + heading + "\n"))
        throw Error(id + " 缺少 " + heading);
    }
    if (
      /\\(?:mathbf|boldsymbol|bm)\b/.test(
        [
          solution,
          grading,
          homework,
          fields.prompt,
          fields.result,
          fields.judgment.correct,
          fields.judgment.incorrect,
          fields.judgment.reason,
        ].join("\n"),
      )
    ) {
      throw Error(id + " 的矢量书写需要使用上标箭头");
    }
    const paths = [
      ...[fields.prompt, solution, grading, homework]
        .join("\n")
        .matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g),
    ].map((m) => m[1]);
    for (const path of [
      ...paths.map((p) => p.replace(/^\.\.\/\.\.\/public\//, "")),
      ...(figure ? [figure] : []),
    ]) {
      if (!/^figures\/[\w.-]+\.(?:svg|png)$/.test(path)) {
        throw Error(id + " 题图须为 figures 下的 SVG 或 PNG：" + path);
      }
      await access(file("public/" + path));
    }
    return {
      id,
      ...fields,
      prompt: fields.prompt.replaceAll("../../public/figures/", "./figures/"),
      categoryId,
      figure,
      source: {
        section: category.name,
        page: sourcePage,
        identity: createHash("sha256")
          .update(id + "\n" + fields.prompt)
          .digest("hex"),
      },
      variants: [
        {
          id: "common",
          revision: 1,
          solution: solution.replaceAll("../../public/figures/", "./figures/"),
          grading: grading.replaceAll("../../public/figures/", "./figures/"),
          homework: homework.replaceAll("../../public/figures/", "./figures/"),
        },
      ],
    };
  }),
);
const bank = {
  bankVersion: 4,
  categories,
  rules: (await read("sources/rules.md")).trim(),
  questions,
};
await mkdir(file("src/data/"), { recursive: true });
await writeFile(
  file("src/data/bank.json"),
  JSON.stringify(bank, null, 2) + "\n",
);
