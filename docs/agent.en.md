# Offline retrieval and citations

[简体中文](agent.md) · [Agent entry](../AGENTS.md) · [Examples](../agent.json) · [Provenance](workspace.en.md)

Run Node.js 24 at the repository root. The public bank ships with the checkout. Lookup needs no web dependencies, network, student files or browser data.

## Identify the assignment

```sh
node cli.mjs list
node cli.mjs list ch08
node cli.mjs search 触发器
node cli.mjs search "full adder"
node cli.mjs show 8.16
```

Filter `list` by `ch01`, `ch02`, `ch03`, `ch07`, `ch08` or `ch09`. Search matches every space-separated term across IDs, chapters, bilingual titles and tags. Zero matches is valid. Ask for a selection when multiple results fit. IDs are strings, including the supplemental `8-extra`.

The question view returns the prompt, source and figure references only. In 8.16 the class assigned a full adder using the components on textbook page 248. For 9.2 inspect both `public/figures/p9-1-rs-latch.svg` and `public/figures/p9-2-input.svg`. Report missing figures explicitly.

## Retrieve one answer on request

| Purpose | Command |
| --- | --- |
| Marking answer | `node cli.mjs show 8.16 grading` |
| Worked assignment | `node cli.mjs show 8.16 homework` |
| Derivation | `node cli.mjs show 8.16 solution` |

Read `answer.markdown` and `answer.origin`. Markdown image paths beginning with `./figures/` are site-relative. For local files use `figures[].file`. Automatic key-result checks cover selected values. Review the marking points separately for a full derivation.

## Programmatic reuse

- Exit 0 produces one JSON object on stdout. Search returns `count` and `items`. A lookup gives `question`, `figures` and an optional `answer`.
- Exit 2 indicates a request error and exit 1 a bank error. Parse `code` and `message` on stderr. Report `NOT_FOUND` without guessing a neighboring ID.
- Start with the [answer-free directory](../public/questions.json) and its [schema](../public/questions.schema.json). Use [llms.txt](../llms.txt) for discovery or [llms-full.txt](../llms-full.txt) for all IDs and source notes. The project defines its command interface in `agent.json`.
- Cite the ID, `question.source.page`, actual command and files read, including `answer.origin` when applicable. For reproducibility add `git rev-parse HEAD` and note any local changes. The question identity covers the prompt only. Mark your translations of Chinese material.

Example citation — Exercise 8.16 follows the classroom full-adder assignment with the components from textbook page 248. Retrieved from `sources/questions.json` using `node cli.mjs show 8.16`.
