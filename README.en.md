# CircuitDrill

A reference answer and practice site for electronic circuits coursework.

[Open CircuitDrill](https://yuxuan6426.github.io/CircuitDrill/) · [Sources and maintenance](docs/workspace.md) · [简体中文](README.md)

| Chapter | Exercises |
| --- | --- |
| 1 · Semiconductor devices | 1.5(a)(c), 1.8(a)(b), 1.9, 1.14 |
| 2 · Amplifier fundamentals | 2.9 |
| 3 · Operational amplifiers | 3.2, 3.3, 3.9, 3.12 |
| 7 · Digital circuits | 7.2, 7.4, 7.5, 7.7 |
| 8 · Combinational logic | 8.2, 8.6, 8.13(a), 8.16, supplemental referee voting circuit |
| 9 · Sequential logic | 9.2, 9.5, 9.6 |

The site contains **20 numbered exercises and one supplemental problem**.

Search by exercise number. Open the marking answer for exam-length steps, the homework version for a self-contained solution, or the detailed explanation for fuller derivations and common mistakes. The training modes cover key-result checks, written practice, and common misconceptions. Progress is stored in the current browser. Use Settings to export or restore a JSON backup.

![CircuitDrill desktop overview](docs/assets/overview.png)

<img src="docs/assets/mobile-solution.png" width="390" alt="Full-adder solution on mobile">

## Development

With Node.js 24, run `npm ci` and `npm run dev`, then open the [local training site](http://127.0.0.1:5173/CircuitDrill/). Run `npm run build` for a static build.

The training interface builds on [MechanicsDrill](https://github.com/yuxuan6426/MechanicsDrill) and [ElectromagnetismDrill](https://github.com/yuxuan6426/ElectromagnetismDrill). The application code uses the [MIT license](LICENSE). See the [source notes](docs/workspace.md) for course materials and attribution.
