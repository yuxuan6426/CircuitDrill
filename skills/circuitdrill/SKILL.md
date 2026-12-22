---
name: circuitdrill
description: Retrieve one CircuitDrill exercise by ID or bilingual topic, cite its classroom source and reveal only a requested answer view. 按题号或知识点查电子线路作业、核对课堂出处并按需取一种解答。
---

Use the CircuitDrill checkout. In this bundled layout the root is two directories above this file. For a detached copy, locate a checkout containing cli.mjs and agent.json first. Source repository is https://github.com/yuxuan6426/CircuitDrill.

1. Read [AGENTS.md](../../AGENTS.md) and [machine examples](../../agent.json). Run from the checkout root with Node.js 24. Lookup is offline and needs no installation.
2. Use `node cli.mjs search "full adder"` for a topic or `node cli.mjs list ch08` for a chapter. Preserve the ID string. If there are several plausible exercises, present their IDs and titles for selection.
3. Start with `node cli.mjs show 8.16`, substituting the selected ID. Check the classroom source and relevant local figures. Give only the prompt and provenance by default. Pause for the learner's attempt.
4. On explicit request, append `grading` for the concise answer, `homework` for worked steps or `solution` for the derivation. Give the narrowest requested view and its source path.
5. Respond in the learner's language with the exercise ID, source note and actual command. Mark translations. Report errors or unavailable figures. Keep student history and backups private.

`node cli.mjs show 9.2` must return two input figures and no answer field. The 8.16 classroom adaptation calls for a full adder.
