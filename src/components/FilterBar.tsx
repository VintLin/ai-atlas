import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { PHASES } from "../data/phases";
import type { PhaseId } from "../types/atlas";

interface FilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  selectedPhase: PhaseId | "all";
  onPhaseChange: (phase: PhaseId | "all") => void;
  counts: Record<PhaseId, number>;
  visibleCount: number;
  totalCount: number;
  completedCount: number;
}

const QUICK_JUMPS = [
  { label: "AGENTS.md", query: "AGENTS.md" },
  { label: "Agent Skill", query: "Agent Skill" },
  { label: "Ghostty / Mac 必装", query: "Ghostty" },
  { label: "localhost 端口", query: "localhost" },
  { label: "Git Commit 回档", query: "Commit" },
  { label: "Subagent 审核", query: "Subagent" }
];

export function FilterBar({
  query,
  onQueryChange,
  selectedPhase,
  onPhaseChange,
  counts,
  visibleCount,
  totalCount,
  completedCount
}: FilterBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section className="ds-frame space-y-3 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            size={14}
            strokeWidth={1.6}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="搜索模块、软件或名词（如 AGENTS.md、Skill、Ghostty、localhost）…"
            aria-label="搜索 AI 通识模块"
            className="w-full rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface-subtle)] py-1.5 pr-8 pl-8 text-[13.5px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--line-strong)] focus:bg-[var(--surface)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="清空搜索"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="ds-section-label whitespace-nowrap">
            学习进度 {completedCount}/{totalCount}
          </span>
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[var(--surface-muted)]">
            <div
              className="h-full rounded-full bg-[var(--accent-emerald-solid)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="font-mono text-[11px] text-[var(--muted)]">
            {progressPct}%
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="阶段筛选">
          <button
            type="button"
            role="tab"
            aria-selected={selectedPhase === "all"}
            className="ds-pill"
            data-active={selectedPhase === "all"}
            onClick={() => onPhaseChange("all")}
          >
            全部路径 ({totalCount})
          </button>
          {PHASES.map((phase) => (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={selectedPhase === phase.id}
              className="ds-pill"
              data-active={selectedPhase === phase.id}
              onClick={() => onPhaseChange(phase.id)}
            >
              <span>
                {phase.index} · {phase.name}
              </span>
              <span className="opacity-65">({counts[phase.id]})</span>
            </button>
          ))}
        </div>

        <span className="ds-section-label">
          显示 {visibleCount} / {totalCount}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--line)] pt-2.5">
        <span className="ds-section-label mr-1">高频直达：</span>
        {QUICK_JUMPS.map((jump) => (
          <button
            key={jump.label}
            type="button"
            onClick={() => onQueryChange(query === jump.query ? "" : jump.query)}
            className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--body)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] cursor-pointer"
          >
            {jump.label}
          </button>
        ))}
      </div>
    </section>
  );
}
