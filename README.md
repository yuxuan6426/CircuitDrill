# CircuitDrill

《电子线路》课程作业的原题、参考答案与复习工具。

[在线查题与练习](https://yuxuan6426.github.io/CircuitDrill/) · [题源与维护](docs/workspace.md) · [English](README.en.md)

| 章节 | 习题 |
| --- | --- |
| 第 1 章 · 基本半导体器件 | 1.5(a)(c)、1.8(a)(b)、1.9、1.14 |
| 第 2 章 · 放大电路基础 | 2.9 |
| 第 3 章 · 集成运算放大电路 | 3.2、3.3、3.9、3.12 |
| 第 7 章 · 数字电路基础 | 7.2、7.4、7.5、7.7 |
| 第 8 章 · 组合逻辑电路 | 8.2、8.6、8.13(a)、8.16、主裁判表决单附题 |

共 **17 道编号习题和 1 道单附题**。8.16 采用课堂板书要求，用 74138 和与非门构成一位全加器。

在「题库模块」输入题号，打开题面后选择「查看参考答案」。继续展开可查看各小问的推导、真值表、接线和阅卷要点。也可用输入速刷核对指定结果，或用纸笔默写和易错辨析练习。练习记录保存在当前浏览器，可在「设置与数据」导出和导入 JSON 备份。

![CircuitDrill 桌面总览](docs/assets/overview.png)

<img src="docs/assets/mobile-solution.png" width="390" alt="手机查看 8.16 全加器参考答案">

## 本地运行

使用 Node.js 24。

```sh
npm ci
npm run dev
```

打开 [本地训练站](http://127.0.0.1:5173/CircuitDrill/)。运行 `npm run build` 生成静态站点。

应用代码沿用 [MechanicsDrill](https://github.com/yuxuan6426/MechanicsDrill) 和 [ElectromagnetismDrill](https://github.com/yuxuan6426/ElectromagnetismDrill) 的训练模式，采用 [MIT 许可](LICENSE)。教材题与课堂作业按原件整理，出处见 [题源与维护](docs/workspace.md)。
