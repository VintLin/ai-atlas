import type { PhaseId, PhaseMeta } from "../types/atlas";

export const PHASES: PhaseMeta[] = [
  {
    id: "phase-1",
    index: "01",
    name: "Day 1 上手与心智",
    englishName: "Day 1 & Mental Models",
    description: "15 分钟搭好最小可用环境，打通从 LLM 到 Harness 的全景名词",
    accent: "blue"
  },
  {
    id: "phase-2",
    index: "02",
    name: "Vibe Coding 必备工程常识",
    englishName: "Web & Engineering Basics",
    description: "看懂前后端、IP 端口、GitHub 与 Markdown，扫清动手路上的高频卡点",
    accent: "emerald"
  },
  {
    id: "phase-3",
    index: "03",
    name: "Vibe Coding 与多 Agent 实战",
    englishName: "Vibe Coding & Multi-Agent",
    description: "选对工具阶梯、善用 Skill 与参考站，用执行/审核 Subagent 闭环稳稳交付",
    accent: "violet"
  }
];

export const PHASE_MAP: Record<PhaseId, PhaseMeta> = PHASES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<PhaseId, PhaseMeta>
);
