import { useState } from "react";

export function Lab07Subagent() {
  const [step, setStep] = useState(0);

  const singleUsage = Math.min(100, 18 + step * 21);
  const isolatedMainUsage = Math.min(34, 14 + step * 5);

  const stageDescriptions = [
    "初始状态：两条泳道都刚拿到清晰的需求与验收清单。",
    "第 3 步（检索 30 个文件）：单窗口开始堆满搜索日志；双角色把杂活派给独立 Executor 舱。",
    "第 7 步（编写与调试）：单窗口爆红挤出初始规则；Executor 只向主控回传精简交付摘要。",
    "第 10 步（验收交付）：单窗口自评漏掉 2 个隐藏 Bug；独立 Reviewer 舱抓出问题并打回修复，绿灯通过！"
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            className="ds-pill"
            data-active={step < 3}
            onClick={() => setStep((s) => (s >= 3 ? 0 : s + 1))}
          >
            {step >= 3 ? "重新演示" : `推进复杂任务（${step + 1}/4 阶段）`}
          </button>
          {step > 0 && (
            <button
              type="button"
              className="ds-btn-ghost"
              data-variant="bordered"
              onClick={() => setStep(0)}
            >
              重置
            </button>
          )}
        </div>
        <span className="ds-section-label">
          主窗口占用：单窗口 {singleUsage}% vs Subagent {isolatedMainUsage}%
        </span>
      </div>

      <div className="ds-frame ds-svg-canvas p-3">
        <svg
          viewBox="0 0 640 204"
          className="h-auto w-full"
          role="img"
          aria-label="单窗口污染与 Subagent 执行审核隔离对比图"
        >
          {/* Lane A: Single Window */}
          <rect
            x="16"
            y="14"
            width="608"
            height="64"
            rx="8"
            fill="var(--surface)"
            stroke={singleUsage >= 80 ? "var(--accent-rose-stroke)" : "var(--hairline-edge)"}
            strokeWidth="1"
          />
          <text x="28" y="34" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">
            泳道 A · 单窗口硬扛（边搜边改 + 自己给自己打分）
          </text>
          <rect x="28" y="44" width="440" height="16" rx="4" fill="var(--surface-subtle)" />
          <rect
            x="28"
            y="44"
            width={Math.round((440 * singleUsage) / 100)}
            height="16"
            rx="4"
            fill={singleUsage >= 80 ? "var(--accent-rose-solid)" : "var(--accent-amber-solid)"}
          />
          <text x="482" y="56" fontSize="10.5" fill={step === 3 ? "var(--accent-rose-text)" : "var(--body)"}>
            {step === 3 ? "漏检 2 个隐藏 Bug ×" : `上下文占用 ${singleUsage}%`}
          </text>

          {/* Lane B: Coordinator + Executor + Reviewer */}
          <rect
            x="16"
            y="92"
            width="608"
            height="84"
            rx="8"
            fill="var(--surface)"
            stroke="var(--accent-emerald-stroke)"
            strokeWidth="1"
          />
          <text x="28" y="112" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent-emerald-text)">
            泳道 B · 主控清爽 + Executor / Reviewer 隔离舱
          </text>

          {/* Coordinator bar */}
          <rect x="28" y="122" width="164" height="40" rx="6" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="0.9" />
          <text x="38" y="139" fontSize="10" fontWeight="500" fill="var(--ink)">
            主控窗口 ({isolatedMainUsage}%)
          </text>
          <text x="38" y="154" fontSize="9" fill="var(--body)">
            只留大纲与简短结论
          </text>

          <line x1="192" y1="142" x2="226" y2="142" stroke="var(--accent-blue-stroke)" strokeWidth="1.2" className="ai-flow-line" />

          {/* Executor Pod */}
          <rect
            x="226"
            y="122"
            width="174"
            height="40"
            rx="6"
            fill={step >= 1 ? "var(--accent-blue-fill)" : "var(--surface-subtle)"}
            stroke={step >= 1 ? "var(--accent-blue-stroke)" : "var(--line-strong)"}
            strokeDasharray="3 2"
            strokeWidth="1"
          />
          <text x="236" y="139" fontSize="10" fontWeight="500" fill="var(--ink)">
            Executor Subagent
          </text>
          <text x="236" y="154" fontSize="9" fill="var(--body)">
            {step >= 1 ? "消化 30 份文件过程 → 交摘要" : "待命：独立上下文执行"}
          </text>

          <line x1="400" y1="142" x2="434" y2="142" stroke="var(--accent-violet-stroke)" strokeWidth="1.2" className="ai-flow-line" />

          {/* Reviewer Pod */}
          <rect
            x="434"
            y="122"
            width="178"
            height="40"
            rx="6"
            fill={step >= 3 ? "var(--accent-emerald-fill)" : "var(--accent-violet-fill)"}
            stroke={step >= 3 ? "var(--accent-emerald-stroke)" : "var(--accent-violet-stroke)"}
            strokeDasharray="3 2"
            strokeWidth="1"
          />
          <text x="444" y="139" fontSize="10" fontWeight="500" fill="var(--ink)">
            Reviewer / Eval
          </text>
          <text x="444" y="154" fontSize="9" fill={step >= 3 ? "var(--accent-emerald-text)" : "var(--body)"}>
            {step >= 3 ? "抓出 Bug → 打回修复 → 通过 ✓" : "不看辩解，只按清单验收"}
          </text>

          <text x="16" y="196" fontSize="10.5" fill="var(--body)">
            {stageDescriptions[step]}
          </text>
        </svg>
      </div>
    </div>
  );
}
