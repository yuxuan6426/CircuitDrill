import { stats, type State, type Config } from "./core";
import { streak } from "./StatsDetails";
const descriptions: Record<string, string> = {
  ch01: "二极管限幅、稳压与三极管判型。",
  ch02: "晶体管小信号模型、双路增益与输出电阻。",
  ch03: "加法器、比较器、跟随器和级联波形。",
  ch07: "数制转换、反函数、分配律与最小项。",
  ch08: "门电路分析、比较器、选择器、全加器与表决。",
  ch09: "基本 R-S、同步 R-S 和主从 J-K 触发器波形。",
};
export function Overview({
  state,
  onStart,
  onResume,
  onBrowse,
}: {
  state: State;
  onStart: (config?: Partial<Config>) => void;
  onResume: () => void;
  onBrowse: () => void;
}) {
  const t = stats(state),
    resume = state.session && !state.session.finished;
  const extras = state.bank.questions.filter((question) =>
    question.id.endsWith("-extra"),
  ).length;
  return (
    <>
      <div className="page-heading">
        <h1>电子线路作业训练</h1>
        <p>从二极管、运算放大器到组合逻辑和时序电路，按作业章节练习。</p>
        <div className="heading-meta">
          {state.bank.categories.length} 个章节 <span>/</span>
          {extras
            ? `${t.total - extras} 道习题 + ${extras} 道单附题`
            : `${t.total} 道习题`}
        </div>
      </div>
      <div className="start-actions">
        <button className="primary" onClick={onBrowse}>
          查阅题目与答案
        </button>
        <button onClick={() => (resume ? onResume() : onStart())}>
          {resume ? "继续练习" : "开始速刷"}
        </button>
        <button onClick={() => onStart({ mode: "paper" })}>纸笔默写</button>
      </div>
      <div className="metrics">
        {[
          ["已练习", t.seen],
          ["今日练习", t.today],
          [
            "正确率",
            t.attempts ? Math.round((t.correct / t.attempts) * 100) + "%" : "—",
          ],
          ["已掌握", t.mastered],
        ].map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="section-heading">
        <h2>按模块巩固</h2>
      </div>
      <div className="directory">
        {state.bank.categories.map((c) => {
          const summary = stats(state, c.id);
          return (
            <details className="directory-group" key={c.id}>
              <summary>
                <span className="group-title">
                  <span>{c.name}</span>
                  <small>{descriptions[c.id] || c.name}</small>
                </span>
                <span className="group-count">{summary.total} 题</span>
              </summary>
              <div className="group-body">
                <p>
                  已练习 {summary.seen} 题 · 已掌握 {summary.mastered} 题 ·
                  待复习 {summary.due} 题
                </p>
                <div className="actions">
                  <button
                    className="primary"
                    onClick={() =>
                      onStart({ category: c.id, tag: "", filter: "all" })
                    }
                  >
                    练习本模块
                  </button>
                  <button
                    onClick={() =>
                      onStart({
                        category: c.id,
                        tag: "",
                        filter: "all",
                        mode: "paper",
                      })
                    }
                  >
                    本模块默写
                  </button>
                </div>
              </div>
            </details>
          );
        })}
      </div>
      <div className="study-summary">
        <span>连续练习 {streak(state)} 天</span>
        <button
          className="text-button"
          onClick={() => onStart({ filter: "wrong", category: "", tag: "" })}
        >
          错题 {t.wrong} 道
        </button>
        <button
          className="text-button"
          onClick={() => onStart({ filter: "due", category: "", tag: "" })}
        >
          待复习 {t.due} 道
        </button>
      </div>
    </>
  );
}
