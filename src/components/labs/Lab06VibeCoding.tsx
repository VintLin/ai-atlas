import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface BlockSpec {
  id: string;
  label: string;
  snippet: string;
}

const BLOCKS: BlockSpec[] = [
  {
    id: "scope",
    label: "+ 首版仅做 3 个核心功能",
    snippet: "- 首版范围：仅做“新增支出、按月统计、导出 CSV”，其余功能全部不做。"
  },
  {
    id: "style",
    label: "+ 视觉锚点与禁止项",
    snippet: "- 视觉风格：浅色极简细线卡片，禁止大面积霓虹渐变和多余弹窗。"
  },
  {
    id: "tech",
    label: "+ 纯静态免后端约束",
    snippet: "- 技术约束：纯静态 React + localStorage 持久化，不建后端与数据库。"
  },
  {
    id: "verify",
    label: "+ 先出方案再编码",
    snippet: "- 协作节奏：先输出 1 页方案与文件清单，待我确认后再写第一步代码。"
  }
];

export function Lab06VibeCoding() {
  const [selected, setSelected] = useState<string[]>(["scope", "style"]);
  const [copied, setCopied] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const count = selected.length;
  const riskLabel =
    count <= 1 ? "高返工风险（AI 全靠盲猜）" : count <= 3 ? "中等可控（仍有部分模糊点）" : "低返工风险（边界清晰可一次命中）";
  const riskColor =
    count <= 1
      ? "var(--accent-rose-text)"
      : count <= 3
        ? "var(--accent-amber-text)"
        : "var(--accent-emerald-text)";

  const assembledPrompt = [
    "帮我做一个个人极简记账网页。",
    ...BLOCKS.filter((b) => selected.includes(b.id)).map((b) => b.snippet)
  ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(assembledPrompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {BLOCKS.map((block) => (
          <button
            key={block.id}
            type="button"
            className="ds-pill"
            data-active={selected.includes(block.id)}
            onClick={() => toggle(block.id)}
          >
            {block.label}
          </button>
        ))}
      </div>

      <div className="ds-frame ds-svg-canvas p-3">
        <svg viewBox="0 0 640 120" className="h-auto w-full" role="img" aria-label="Prompt 约束收敛图">
          {/* Start Idea */}
          <rect x="16" y="38" width="136" height="44" rx="8" fill="var(--surface)" stroke="var(--hairline-hi)" strokeWidth="1" />
          <text x="84" y="64" textAnchor="middle" fontSize="11" fontWeight="500" fill="var(--ink)">
            “做个记账网页”
          </text>

          {/* Divergent guess branches (fade as constraints are added) */}
          <path
            d="M 152 60 C 240 60, 270 20, 390 20"
            fill="none"
            stroke="var(--accent-rose-stroke)"
            strokeDasharray="4 3"
            opacity={count >= 1 ? 0.18 : 0.9}
          />
          <path
            d="M 152 60 C 240 60, 270 40, 390 40"
            fill="none"
            stroke="var(--accent-amber-stroke)"
            strokeDasharray="4 3"
            opacity={count >= 2 ? 0.18 : 0.9}
          />
          <path
            d="M 152 60 C 240 60, 270 84, 390 84"
            fill="none"
            stroke="var(--accent-amber-stroke)"
            strokeDasharray="4 3"
            opacity={count >= 3 ? 0.18 : 0.9}
          />
          <path
            d="M 152 60 C 240 60, 270 102, 390 102"
            fill="none"
            stroke="var(--accent-rose-stroke)"
            strokeDasharray="4 3"
            opacity={count >= 4 ? 0.18 : 0.9}
          />

          {/* Main converged path */}
          <line
            x1="152"
            y1="60"
            x2="450"
            y2="60"
            stroke={count === 4 ? "var(--accent-emerald-stroke)" : "var(--accent-blue-stroke)"}
            strokeWidth={1 + count * 0.35}
            className="ai-flow-line"
          />

          {/* Target Deliverable */}
          <rect
            x="450"
            y="34"
            width="174"
            height="52"
            rx="8"
            fill={count === 4 ? "var(--accent-emerald-fill)" : "var(--surface)"}
            stroke={count === 4 ? "var(--accent-emerald-stroke)" : "var(--hairline-edge)"}
            strokeWidth="1.1"
          />
          <text x="537" y="56" textAnchor="middle" fontSize="11" fontWeight="500" fill="var(--ink)">
            精准交付原型
          </text>
          <text x="537" y="73" textAnchor="middle" fontSize="9.5" fill={riskColor}>
            已消去 {count}/4 条盲猜岔路
          </text>
        </svg>
      </div>

      <div className="ds-frame space-y-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-medium" style={{ color: riskColor }}>
            {riskLabel}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="ds-btn-ghost"
            data-variant="bordered"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? "已复制 Prompt" : "复制组装结果"}</span>
          </button>
        </div>
        <pre className="m-0 whitespace-pre-wrap font-mono text-[11.5px] leading-[1.6] text-[var(--ink)]">
          {assembledPrompt}
        </pre>
      </div>
    </div>
  );
}
