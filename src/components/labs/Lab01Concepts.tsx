import { useState } from "react";

type RingLayer = "prompt" | "context" | "harness";

const RING_INFO: Record<RingLayer, { title: string; desc: string; terms: string[] }> = {
  prompt: {
    title: "Prompt Engineering（内圈 · 单次说清楚）",
    desc: "解决单轮提问表达不清的问题，是投入产出比最高的起点。",
    terms: ["角色与目标", "输出格式约束", "少样本示例 (Few-shot)"]
  },
  context: {
    title: "Context Engineering（中圈 · 多轮喂对信息）",
    desc: "在有限的 Context Window 内做保存、选择、压缩与隔离，避免模型失忆。",
    terms: ["Context Window", "RAG 检索增强", "AGENTS.md", "SubAgent 隔离"]
  },
  harness: {
    title: "Harness Engineering（外圈 · 系统级护栏与验收）",
    desc: "Agent = Model + Harness。把工具、安全隔离与独立验收打包成稳定系统。",
    terms: ["MCP / CLI / Skill", "Worktree / Hook / Sandbox", "Eval 独立评测"]
  }
};

export function Lab01Concepts() {
  const [turns, setTurns] = useState(3);
  const [hasLongPdf, setHasLongPdf] = useState(false);
  const [activeRing, setActiveRing] = useState<RingLayer>("context");

  const maxSlots = 6;
  const usedSlots = turns + (hasLongPdf ? 3 : 0);
  const overflow = Math.max(0, usedSlots - maxSlots);
  const tokenEstimate = usedSlots * 18;

  const blocks = [
    { label: "系统规则", dropped: overflow >= 1 },
    { label: "第 1 轮", dropped: overflow >= 2 },
    { label: "第 2 轮", dropped: overflow >= 3 },
    { label: "第 3 轮", dropped: overflow >= 4 },
    ...(hasLongPdf ? [{ label: "长 PDF (3x)", dropped: false }] : []),
    ...(turns >= 4 ? [{ label: "第 4 轮", dropped: false }] : []),
    ...(turns >= 5 ? [{ label: "第 5 轮", dropped: false }] : [])
  ];

  const ringDetail = RING_INFO[activeRing];

  return (
    <div className="space-y-4">
      {/* Sub-lab A: Context Window */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="ds-section-label">实验 A · Context Window 遗忘模拟</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              className="ds-pill"
              onClick={() => setTurns((t) => Math.min(5, t + 1))}
            >
              + 追加一轮对话
            </button>
            <button
              type="button"
              className="ds-pill"
              data-active={hasLongPdf}
              onClick={() => setHasLongPdf((v) => !v)}
            >
              {hasLongPdf ? "移除长 PDF" : "+ 塞入一份长 PDF"}
            </button>
            <button
              type="button"
              className="ds-btn-ghost"
              data-variant="bordered"
              onClick={() => {
                setTurns(3);
                setHasLongPdf(false);
              }}
            >
              重置
            </button>
          </div>
        </div>

        <div className="ds-frame ds-svg-canvas p-3">
          <svg
            viewBox="0 0 640 120"
            className="h-auto w-full"
            role="img"
            aria-label="Context Window 上下文窗口模拟器"
          >
            {/* Dropped zone */}
            <rect
              x="16"
              y="26"
              width="130"
              height="62"
              rx="8"
              fill="none"
              stroke="var(--accent-rose-stroke)"
              strokeDasharray="4 3"
              strokeWidth="1"
            />
            <text x="24" y="20" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent-rose-text)">
              滑出窗口（已遗忘）
            </text>

            {/* Active Window */}
            <rect
              x="160"
              y="26"
              width="464"
              height="62"
              rx="8"
              fill="var(--surface)"
              stroke={overflow > 0 ? "var(--accent-amber-stroke)" : "var(--accent-blue-stroke)"}
              strokeWidth="1.2"
            />
            <text x="168" y="20" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent-blue-text)">
              MODEL CONTEXT WINDOW（当前估算 ~{tokenEstimate}K TOKENS）
            </text>

            {blocks.map((block, idx) => {
              const droppedList = blocks.filter((b) => b.dropped);
              const keptList = blocks.filter((b) => !b.dropped);
              if (block.dropped) {
                const dIdx = droppedList.indexOf(block);
                const x = 22 + dIdx * 38;
                return (
                  <g key={`${block.label}-${idx}`} opacity="0.55">
                    <rect
                      x={x}
                      y="38"
                      width="34"
                      height="38"
                      rx="5"
                      fill="var(--accent-rose-fill)"
                      stroke="var(--accent-rose-stroke)"
                      strokeWidth="0.9"
                    />
                    <text x={x + 17} y="60" textAnchor="middle" fontSize="8.5" fill="var(--accent-rose-text)">
                      {block.label.slice(0, 3)}
                    </text>
                  </g>
                );
              }
              const kIdx = keptList.indexOf(block);
              const w = Math.min(84, Math.floor(440 / Math.max(keptList.length, 1)) - 6);
              const x = 170 + kIdx * (w + 6);
              return (
                <g key={`${block.label}-${idx}`}>
                  <rect
                    x={x}
                    y="38"
                    width={w}
                    height="38"
                    rx="6"
                    fill={
                      block.label.includes("PDF")
                        ? "var(--accent-amber-fill)"
                        : "var(--accent-blue-fill)"
                    }
                    stroke={
                      block.label.includes("PDF")
                        ? "var(--accent-amber-stroke)"
                        : "var(--accent-blue-stroke)"
                    }
                    strokeWidth="0.9"
                  />
                  <text
                    x={x + w / 2}
                    y="60"
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--ink)"
                  >
                    {block.label}
                  </text>
                </g>
              );
            })}

            <text x="16" y="108" fontSize="10" fill={overflow > 0 ? "var(--accent-rose-text)" : "var(--muted)"}>
              {overflow > 0
                ? `窗口已满！最早的 ${overflow} 块信息被挤出，模型会开始“忘记”开头设定的规矩。`
                : "窗口仍有余量：所有规则与历史消息都被打包发给模型。"}
            </text>
          </svg>
        </div>
      </div>

      {/* Sub-lab B: Three Concentric Rings */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="ds-section-label">实验 B · Prompt / Context / Harness 三层演进</span>
          <div className="flex gap-1.5">
            {(["prompt", "context", "harness"] as RingLayer[]).map((layer) => (
              <button
                key={layer}
                type="button"
                className="ds-pill"
                data-active={activeRing === layer}
                onClick={() => setActiveRing(layer)}
              >
                {layer === "prompt" ? "Prompt" : layer === "context" ? "Context" : "Harness"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[210px_1fr]">
          <div className="ds-frame ds-svg-canvas flex items-center justify-center p-2">
            <svg viewBox="0 0 180 150" className="h-[130px] w-auto" role="img" aria-label="三层同心圆">
              <circle
                cx="90"
                cy="75"
                r="66"
                fill={activeRing === "harness" ? "var(--accent-violet-fill)" : "var(--surface)"}
                stroke={activeRing === "harness" ? "var(--accent-violet-stroke)" : "var(--hairline-edge)"}
                strokeWidth={activeRing === "harness" ? "1.4" : "0.9"}
                className="cursor-pointer"
                onClick={() => setActiveRing("harness")}
              />
              <text x="90" y="24" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--muted)">
                HARNESS
              </text>

              <circle
                cx="90"
                cy="75"
                r="45"
                fill={activeRing === "context" ? "var(--accent-blue-fill)" : "var(--surface)"}
                stroke={activeRing === "context" ? "var(--accent-blue-stroke)" : "var(--hairline-edge)"}
                strokeWidth={activeRing === "context" ? "1.4" : "0.9"}
                className="cursor-pointer"
                onClick={() => setActiveRing("context")}
              />
              <text x="90" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--muted)">
                CONTEXT
              </text>

              <circle
                cx="90"
                cy="75"
                r="24"
                fill={activeRing === "prompt" ? "var(--accent-emerald-fill)" : "var(--surface)"}
                stroke={activeRing === "prompt" ? "var(--accent-emerald-stroke)" : "var(--hairline-edge)"}
                strokeWidth={activeRing === "prompt" ? "1.4" : "0.9"}
                className="cursor-pointer"
                onClick={() => setActiveRing("prompt")}
              />
              <text x="90" y="78" textAnchor="middle" fontSize="9" fontWeight="500" fill="var(--ink)">
                Prompt
              </text>
            </svg>
          </div>

          <div className="ds-frame flex flex-col justify-center space-y-2 p-3.5">
            <div className="text-[13.5px] font-medium text-[var(--ink)]">{ringDetail.title}</div>
            <p className="m-0 text-[12.5px] text-[var(--body)]">{ringDetail.desc}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {ringDetail.terms.map((t) => (
                <span
                  key={t}
                  className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
