# 参与维护 · Contributing

[中文题源](docs/workspace.md) · [Source notes](docs/workspace.en.md) · [Agent entry](AGENTS.md)

## 修订一道题

先说明题号、出处和课堂要求，再给出要改的步骤及核对依据。用相同 ID 维护阅卷、作业与解析版本，核对公式、图号和图中端口。新增题目时补充英文检索名、题库测试、题数与章节预期。保留原学习记录和用户导入的自定义题库。请勿提交完整教材扫描、带姓名的作业照片、浏览器备份或本机配置。

```sh
npm ci
npm run bank
npm run agent:sync
npm run verify
```

改图时执行 `npm run art:sync`，复核中文与英文、浅色与深色。运行 `npm run preview` 检查练习主页、`?q=9.2` 两张题图、`agent.json`。在 `gh-pages` 单独测试 `guide/?lang=en` 的搜索与复制。项目路径区分大小写。提交前核对实际差异，附用例和验证结果。

## Review a change

Identify the exercise, its source, any classroom adaptation and the specific step you changed. Keep the three answer views, IDs, figures and English search titles aligned. Update chapter and count tests when adding exercises. Protect active sessions, imported banks and browser backups. Exclude private scans, names and machine-specific files.

Use the commands above with Node.js 24. Regenerate artwork with `npm run art:sync` after editing the generator. Check both themes and languages. Preview the practice root, 9.2 with two figures and the JSON endpoint. Check the English guide separately on `gh-pages`. Describe the observed result and any untested prerequisites.
