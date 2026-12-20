import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { PHASE_MAP } from "../data/phases";
import type { AtlasModule } from "../types/atlas";
import { ModuleMiniGraphic } from "./labs/ModuleLabRenderer";

interface ModuleCardProps {
  item: AtlasModule;
  completed: boolean;
  onSelect: (id: string) => void;
}

export function ModuleCard({ item, completed, onSelect }: ModuleCardProps) {
  const phase = PHASE_MAP[item.phaseId];

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(item.id);
        }
      }}
      aria-label={`打开模块 ${item.index}：${item.title}`}
      className="ds-frame ds-card-interactive group flex flex-col justify-between text-left"
    >
      {/* Top hairline graphic preview */}
      <div className="ds-svg-canvas relative h-[108px] border-b border-[var(--line)] px-4 py-3">
        <ModuleMiniGraphic moduleId={item.id} />
        <div className="absolute top-2.5 left-3 flex items-center gap-1.5">
          <span className="rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--ink)]">
            {item.index}
          </span>
          <span className="rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
            {phase.index} · {phase.name.slice(0, 6)}
          </span>
        </div>
        {completed && (
          <span
            className="absolute top-2.5 right-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px]"
            style={{
              backgroundColor: "var(--accent-emerald-fill)",
              color: "var(--accent-emerald-text)"
            }}
          >
            <CheckCircle2 size={11} />
            已学
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="m-0 text-[15.5px] font-medium leading-[1.35] text-[var(--ink)]">
                {item.title}
              </h2>
              <p className="m-0 font-mono text-[11px] text-[var(--muted)]">
                {item.englishTitle}
              </p>
            </div>
            <ArrowUpRight
              size={15}
              className="mt-0.5 shrink-0 text-[var(--subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]"
            />
          </div>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--body)]">
            {item.tagline}
          </p>
          <div className="flex flex-wrap gap-1 pt-1">
            {item.keywords.slice(0, 3).map((kw) => (
              <span
                key={kw}
                className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[var(--line)] pt-2.5 text-[11.5px] text-[var(--muted)]">
          <span className="inline-flex items-center gap-1 truncate">
            <Sparkles size={12} className="shrink-0 text-[var(--accent-blue-text)]" />
            <span className="truncate">{item.labTitle}</span>
          </span>
          <span className="shrink-0 font-mono">{item.readTime}</span>
        </div>
      </div>
    </article>
  );
}
