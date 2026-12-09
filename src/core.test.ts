import { describe, expect, it } from "vitest";
import { renderToString } from "katex";
import {
  answer,
  bank,
  compare,
  eligible,
  importData,
  initial,
  rate,
  start,
  submitAnswer,
  type Config,
} from "./core";

const config: Config = {
  profile: "primary",
  mode: "input",
  filter: "all",
  category: "",
  tag: "",
  order: "source",
  length: 1,
};

describe("electronic circuits training", () => {
  it("loads only the assigned exercise IDs in six chapters", () => {
    expect(bank.questions.map((q) => q.id)).toEqual([
      "1.5",
      "1.8",
      "1.9",
      "1.14",
      "2.9",
      "3.2",
      "3.3",
      "3.9",
      "3.12",
      "7.2",
      "7.4",
      "7.5",
      "7.7",
      "8.2",
      "8.6",
      "8.13",
      "8.16",
      "8-extra",
      "9.2",
      "9.5",
      "9.6",
    ]);
    expect(bank.categories).toHaveLength(6);
    expect(
      bank.categories.map(
        (category) =>
          bank.questions.filter((q) => q.categoryId === category.id).length,
      ),
    ).toEqual([4, 1, 4, 4, 5, 3]);
  });

  it("renders all authored formulas", () => {
    for (const q of bank.questions) {
      const variant = answer(q, "primary");
      expect(variant.grading, q.id).toBeTruthy();
      expect(variant.homework, q.id).toBeTruthy();
      expect(variant.homework, q.id).not.toBe(variant.grading);
      expect(variant.homework, q.id).not.toBe(variant.solution);
      expect(variant.grading!.length, q.id).toBeLessThan(
        variant.solution.length,
      );
      const body = [
        q.prompt,
        q.check,
        q.result,
        q.judgment.correct,
        q.judgment.incorrect,
        q.judgment.reason,
        variant.solution,
        variant.grading,
        variant.homework,
      ].join("\n");
      for (const formula of body.matchAll(
        /\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g,
      )) {
        expect(
          () =>
            renderToString(formula[1] ?? formula[2], {
              displayMode: formula[1] !== undefined,
              throwOnError: true,
              strict: "ignore",
            }),
          q.id,
        ).not.toThrow();
      }
    }
  });

  it("accepts typographic variants without erasing symbol boundaries", () => {
    expect(compare(" 4 × a ÷ (3 × π) ", "4*a/(3*pi)")).toBe(true);
    expect(compare("m × a² / 2", "m*a^2/2")).toBe(true);
    expect(compare("G 1", "G1")).toBe(false);
    expect(compare("4 × a", "4*a", true)).toBe(false);
  });

  it("records a match once and leaves a differing expression for self-assessment", () => {
    const started = start(initial(), config, "1.8");
    const matched = submitAnswer({
      ...started,
      session: { ...started.session!, draft: "４，３" },
    });
    expect(matched.attempts).toHaveLength(1);
    expect(matched.session?.finished).toBe(true);
    expect(submitAnswer(matched)).toBe(matched);
    const unmatched = submitAnswer({
      ...started,
      session: { ...started.session!, draft: "1" },
    });
    expect(unmatched.attempts).toHaveLength(0);
    expect(unmatched.session?.revealed).toBe(true);
    const wrong = rate(unmatched, "wrong", new Date(2026, 10, 10, 12));
    expect(
      eligible(wrong, { ...config, filter: "wrong" }).map((q) => q.id),
    ).toEqual(["1.8"]);
    expect(wrong.progress["1.8:common"].due).toBe("2026-11-10");
  });

  it.each([1, 2, 3])(
    "upgrades bank version %i while preserving progress and a draft",
    (version) => {
      const legacy = initial();
      legacy.bank = {
        ...bank,
        bankVersion: version,
        categories: bank.categories.filter(({ id }) => id !== "ch09"),
        questions: bank.questions
          .filter((q) => q.categoryId !== "ch09")
          .map((q) => ({
            ...q,
            variants: q.variants.map(
              ({ id, solution, grading, homework, revision }) => ({
                id,
                solution,
                ...(version >= 2 ? { grading } : {}),
                ...(version >= 3 ? { homework } : {}),
                revision,
              }),
            ),
          })),
      };
      const practiced = rate(start(legacy, config, "1.8"), "wrong");
      const started = start(practiced, config, "8.16");
      const saved = {
        ...started,
        session: { ...started.session!, draft: "3,5" },
      };
      const restored = importData(JSON.stringify(saved));
      expect(restored.type).toBe("backup");
      expect(restored.data).toEqual({ ...saved, bank });
      expect(
        eligible({ ...saved, bank }, { ...config, category: "ch09" }).map(
          (q) => q.id,
        ),
      ).toEqual(["9.2", "9.5", "9.6"]);

      const custom = {
        ...legacy.bank,
        questions: legacy.bank.questions.slice(0, 1),
      };
      expect(importData(JSON.stringify(custom))).toEqual({
        type: "bank",
        data: custom,
      });
    },
  );

  it("preserves unfinished drafts and rejects unrelated backups", () => {
    const started = start(initial(), config, "8.16");
    const draft = { ...started, session: { ...started.session!, draft: "2" } };
    expect(importData(JSON.stringify(draft))).toEqual({
      type: "backup",
      data: draft,
    });
    expect(() =>
      importData(JSON.stringify({ ...draft, app: "PhysDrill" })),
    ).toThrow();
  });
});
