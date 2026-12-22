**简体中文** · [English](README.en.md)　/　[练习](https://yuxuan6426.github.io/CircuitDrill/) · [查题指南](https://yuxuan6426.github.io/CircuitDrill/guide/) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/guide/assets/cover-zh-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="public/guide/assets/cover-zh-light.svg">
  <img src="public/guide/assets/cover-zh-light.svg" width="100%" alt="CircuitDrill 电子线路训练 · 8.16 全加器的三路输入时序">
</picture>

# CircuitDrill · 电子线路

**同一个题号，课堂要求可能和教材不同。** 例如 8.16，老师保留了 74138 和与非门，把设计目标改成一位全加器。先看课堂题面，自己画完真值表，再挑一种解答核对。

[打开 8.16](https://yuxuan6426.github.io/CircuitDrill/?q=8.16) 或在「题库模块」搜 `74138`。展开「题源与课程要求」确认版本。想先试一组输入，可以在[互动指南](https://yuxuan6426.github.io/CircuitDrill/guide/)切换 A、B、C，预测和位与进位，再点「核对输出」。

## 把题号交给 AI 助手

把下面这段交给能在本机执行命令的助手。第一次只取题面和出处，做完再要求它核对你卡住的步骤。

> 请使用 https://github.com/yuxuan6426/CircuitDrill 的本地副本。若尚未克隆，使用固定永久目录 `D:/Study/CircuitDrill` 或 `~/Study/CircuitDrill`，保留已有改动。先读 [AGENTS.md](AGENTS.md)，用 Node.js 24 在仓库根目录执行 `node cli.mjs show 8.16`。只给课堂题面、题图路径和出处，标明课堂改动，等我作答。不要提前给提示或解答，也不要读取浏览器记录。附实际命令，无法运行就说明原因。

已有仓库副本时，以下查询完全离线，无需 `npm install`。

```sh
node cli.mjs search "full adder"
node cli.mjs show 8.16
node cli.mjs show 8.16 grading
```

前两条分别定位题号、读取题面。最后一条会显示**标准阅卷答案**。要看课程作业的列式，改用 `homework`。需要逐步推导与阅卷要点时，改用 `solution`。

[命令与预期结果](agent.json) · [无答案目录](public/questions.json) · [短索引](llms.txt) · [完整检索指南](llms-full.txt) · [可复用任务](skills/circuitdrill/SKILL.md)

同时打开多个标签页时，旧标签页会在保存前检查本地记录。看到冲突提示，请先导出本页数据，再刷新读取较新的记录。

## 课程范围

6 个章节，共 20 道编号习题和 1 道单附题。单附题用 `8-extra` 检索。

| 章节 | 题号 |
| --- | --- |
| 1 · 基本半导体器件 | 1.5(a)(c)、1.8(a)(b)、1.9、1.14 |
| 2 · 放大电路基础 | 2.9 |
| 3 · 集成运算放大电路 | 3.2、3.3、3.9、3.12 |
| 7 · 数字电路基础 | 7.2、7.4、7.5、7.7 |
| 8 · 组合逻辑电路 | 8.2、8.6、8.13(a)、8.16、主裁判表决 |
| 9 · 时序逻辑电路 | 9.2、9.5、9.6 |

可以速刷关键结果、纸笔默写、做易错辨析或复习错题。训练记录保存在当前浏览器，「设置与数据」可导出和导入 JSON 备份。离线命令只查仓库随附的公开题库。

<details>
<summary>查看桌面训练页和手机阅卷答案</summary>

![桌面训练页](docs/assets/overview.png)

<img src="docs/assets/mobile-solution.png" width="390" alt="手机查看 8.16 全加器参考答案">
</details>

## 本地运行与维护

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/guide/assets/flow-zh-dark.svg">
  <img src="public/guide/assets/flow-zh-light.svg" width="100%" alt="课程材料生成一份题库，供浏览器、离线命令和检索目录使用">
</picture>

开发网页需要 Node.js 24。在仓库根目录运行 `npm ci`、`npm run dev`，再访问[本地练习页](http://127.0.0.1:5173/CircuitDrill/)。用 `npm run verify` 检查生成文件、测试并构建 `dist/`，用 `npm run preview` 预览[查题指南](http://127.0.0.1:5173/CircuitDrill/guide/)。

- [题源与维护](docs/workspace.md) · 课堂改动、题图出处、生成命令与发布路径。
- [离线查询说明](docs/agent.md) · 输入、返回字段、出处引用和错误处理。
- [参与维护](CONTRIBUTING.md) · 修订问题时如何保护已有学习记录。

训练模式沿用 [MechanicsDrill](https://github.com/yuxuan6426/MechanicsDrill) 和 [ElectromagnetismDrill](https://github.com/yuxuan6426/ElectromagnetismDrill)。应用代码采用 [MIT 许可](LICENSE)。教材题面、原图和课堂材料的权利归各自权利人。
