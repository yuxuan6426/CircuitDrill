# 离线查题与引用

[English](agent.en.md) · [Agent 入口](../AGENTS.md) · [命令样例](../agent.json) · [题源说明](workspace.md)

在仓库根目录用 Node.js 24 运行。使用仓库自带的公开题库，不读浏览器、真实学生资料或网络。查题无须安装网页依赖。

## 先确定题目

```sh
node cli.mjs list
node cli.mjs list ch08
node cli.mjs search 触发器
node cli.mjs search "full adder"
node cli.mjs show 8.16
```

`list` 可按 `ch01`、`ch02`、`ch03`、`ch07`、`ch08`、`ch09` 过滤。`search` 在题号、章节、中英文标题和标签中匹配，空格分开的词需要同时出现。找不到时返回空数组。多条结果不足以确定题目时，先让学习者选题。用字符串保留题号，课堂单附题是 `8-extra`。

`show 8.16` 只返回题面、来源和题图引用。8.16 以课堂板书的全加器为准，教材第 248 页提供器件要求。9.2 还需要查看 `public/figures/p9-1-rs-latch.svg` 与 `public/figures/p9-2-input.svg`。题图不可见时要说明缺项。

## 按需取一种解答

| 目的 | 命令 |
| --- | --- |
| 核对答题卡 | `node cli.mjs show 8.16 grading` |
| 检查作业步骤 | `node cli.mjs show 8.16 homework` |
| 追查推导依据 | `node cli.mjs show 8.16 solution` |

返回 `answer.markdown` 和 `answer.origin`。插图中的 `./figures/` 以站点根为基准，本地路径以 `figures[].file` 为准。自动核对只覆盖特定结果，完整推导仍需对照阅卷要点。

## 交给另一个程序

- 成功时退出码为 0，标准输出只有一个 JSON 对象。检索读 `count` 和 `items`，取题读 `question`、`figures` 和可选的 `answer`。
- 请求错误返回 2，题库读取失败返回 1。只解析标准错误中的 `code` 和 `message`。未知题号返回 `NOT_FOUND`，不能用相近题号替代。
- 先取[无答案目录](../public/questions.json)和[字段定义](../public/questions.schema.json)。用 [llms.txt](../llms.txt) 定位入口，或用 [llms-full.txt](../llms-full.txt) 一次读完题号与出处。`agent.json` 是本项目的命令约定。
- 引用时列题号、`question.source.page`、实际命令和读取的文件。有解答时列 `answer.origin`。需要可复现引用时记录 `git rev-parse HEAD` 与本地改动状态。`source.identity` 标识题面，无法替代整份解答的版本。

可核对的答复示例为“8.16，课堂板书改为一位全加器，器件要求沿用教材第 248 页。题面见 `sources/questions.json`，查题命令为 `node cli.mjs show 8.16`。”
