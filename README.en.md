**English** · [简体中文](README.md)　/　[Practice](https://yuxuan6426.github.io/CircuitDrill/) · [Interactive guide](https://yuxuan6426.github.io/CircuitDrill/guide/?lang=en) · [Agent instructions](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/reuse/cover-en-light.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="CircuitDrill · Three input traces for the full adder in exercise 8.16">
</picture>

# CircuitDrill · Electronic circuits practice

**An exercise number alone can lead you to the wrong problem.** For 8.16 the instructor kept the 74138 decoder and NAND gates from the textbook, but asked for a one-bit full adder. Start with the assigned prompt, draw your truth table and pick the answer format you need.

[Open exercise 8.16](https://yuxuan6426.github.io/CircuitDrill/?q=8.16) or search for `74138` under 题库模块. Expand 题源与课程要求 to check the assignment. In the [interactive guide](https://yuxuan6426.github.io/CircuitDrill/guide/?lang=en), change A, B and C, predict the sum and carry, then choose **Check**. The guide and search titles are bilingual. The practice app, original questions and answers are in Chinese.

## Ask an AI assistant for one exercise

Give this prompt to an assistant with local shell access. Ask for feedback on a specific step after your own attempt.

> Use a local checkout of https://github.com/yuxuan6426/CircuitDrill. If needed, clone it to a permanent directory such as `D:/Study/CircuitDrill` or `~/Study/CircuitDrill`. Preserve existing changes. Read [AGENTS.md](AGENTS.md), then run `node cli.mjs show 8.16` with Node.js 24 at the repository root. Return only the assigned prompt, figure paths, classroom changes and source. Label translations. Wait for my attempt without giving hints or answers. Leave browser data alone. Report the actual command or explain why it could not run.

Once you have the checkout, these queries run offline without installing packages.

```sh
node cli.mjs search "full adder"
node cli.mjs show 8.16
node cli.mjs show 8.16 grading
```

The first two commands locate the exercise and retrieve its prompt. The third reveals the **short marking answer**. Choose `homework` for intermediate work or `solution` for a full derivation and marking points.

[Command examples](agent.json) · [Answer-free index](public/questions.json) · [Short guide](llms.txt) · [Complete retrieval guide](llms-full.txt) · [Reusable task](skills/circuitdrill/SKILL.md)

When another tab has saved a newer draft, export the unsaved data from the older tab before refreshing it. This keeps both versions available.

## Course coverage

Six chapters contain 20 numbered exercises and one supplemental problem. Use `8-extra` for the referee voting circuit.

| Chapter | Exercises |
| --- | --- |
| 1 · Semiconductor devices | 1.5(a)(c), 1.8(a)(b), 1.9, 1.14 |
| 2 · Amplifier fundamentals | 2.9 |
| 3 · Operational amplifiers | 3.2, 3.3, 3.9, 3.12 |
| 7 · Digital circuits | 7.2, 7.4, 7.5, 7.7 |
| 8 · Combinational logic | 8.2, 8.6, 8.13(a), 8.16, 8-extra |
| 9 · Sequential logic | 9.2, 9.5, 9.6 |

Practice key results, work on paper, check misconceptions or revisit mistakes. Progress stays in your browser. Use 设置与数据 to export and import JSON backups. The offline CLI reads only the bundled public bank.

<details>
<summary>Desktop practice and a marking answer on mobile</summary>

![Desktop practice](docs/assets/overview.png)

<img src="docs/assets/mobile-solution.png" width="390" alt="Exercise 8.16 marking answer on a phone">
</details>

## Run and maintain the site

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/flow-en-dark.svg">
  <img src="docs/reuse/flow-en-light.svg" width="100%" alt="Course materials feed one bank shared by the browser app, offline CLI and directory">
</picture>

With Node.js 24, run `npm ci` and `npm run dev` from the root to open [local practice](http://127.0.0.1:5173/CircuitDrill/). Run `npm run verify` to check generated files, test and build `dist/`. Use `npm run preview` for the practice app. The [gh-pages branch](https://github.com/yuxuan6426/CircuitDrill/tree/gh-pages) hosts the guide and the published app.

- [Sources and maintenance](docs/workspace.en.md) covers classroom changes, figure provenance, generation and deployment.
- [Offline retrieval](docs/agent.en.md) covers commands, response fields, citations and errors.
- [Contributing](CONTRIBUTING.md) explains how to preserve existing learning records.

The practice interface builds on [MechanicsDrill](https://github.com/yuxuan6426/MechanicsDrill) and [ElectromagnetismDrill](https://github.com/yuxuan6426/ElectromagnetismDrill). The [MIT license](LICENSE) covers the application code. Textbook questions, original figures and class materials retain their original rights.
