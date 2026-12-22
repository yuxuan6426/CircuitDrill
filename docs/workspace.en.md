# Sources and maintenance

[简体中文](workspace.md) · [Practice guide](../README.en.md) · [Offline retrieval](agent.en.md)

Question numbering follows the assignment list and classroom board. The textbook is Liang Mingli, Sun Jinyao et al., *Electronic Circuits* (6th edition), Higher Education Press. [Publisher catalogue](https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=5c4752eef18f967ee7f37dea)

- **Chapter 1** — local transcriptions of pp. 40–42 with redrawn figures. Exercise 1.5 includes (a) and (c).
- **Chapter 2** — p. 92, including a crop of Fig. P2.9 and a separate AC equivalent diagram.
- **Chapter 3** — handwritten assignments 3.2, 3.3, 3.9 and 3.12. For 3.2 the circuit appears in the answer.
- **Chapter 7** — pp. 217–218 and confirmed classroom numbering. Negation scope and subparts are preserved.
- **Chapter 8** — pp. 247–248, classroom board and handwritten supplement. Exercise 8.2 uses a crop of Fig. P8.2. The task in 8.6 is limited to `x > y`, 8.13 uses (a), and 8.16 requires a full adder using a 74138 and NAND gates. The supplement uses the class voting rules.
- **Chapter 9** — pp. 288–289. Exercises 9.2, 9.5 and 9.6 use redrawings checked against P9.1, P9.2, P9.5 and P9.6.

Keep complete scans, classroom photographs and personal notes out of the repository. Rights to textbook questions and images remain with their respective owners. The application code uses [MIT](../LICENSE).

## Rebuild an exercise

1. Update `sources/questions.json` and `sources/index.en.json`. Store the marking, worked and detailed versions in `sources/grading/`, `sources/homework/` and `sources/solutions/`, using the string ID as the Markdown basename. Keep figure files in `public/figures/`.
2. On Node.js 24 run `npm ci`, `npm run bank` and `npm run agent:sync`. The first generator writes `src/data/bank.json`. The second refreshes the answer-free directory and machine guides. Run `npm run art:sync` after changing `scripts/art.mjs`.
3. Run `npm run verify`, inspect the generated diff and test `npm run preview`. Preserve the storage key, IDs, source attribution and unfinished practice sessions. The answer-free index is a discovery aid. The public practice app still contains all reference answers.
4. CI on `main` checks the practice app. Preview it with `npm run preview` after verification. In a separate checkout of `gh-pages`, update the root from the contents of `dist/`, preserving `.nojekyll`, the license and `guide/`. Run `node scripts/guide-index.mjs` from the source checkout. Save stdout as UTF-8 in `guide/entries.js` on the site branch. Mirror any changed SVGs from `docs/reuse/` to `guide/assets/`. Preview `guide/?lang=en`, 8.16 and 9.2. Check search, figures and JSON before committing to the publication branch. [Metadata](../.github/repository.json) records the intended settings.
