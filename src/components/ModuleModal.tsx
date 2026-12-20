import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Lightbulb,
  Link2,
  X
} from "lucide-react";
import { PHASE_MAP } from "../data/phases";
import type { AtlasModule, PriorityLevel } from "../types/atlas";
import { ModuleLabRenderer } from "./labs/ModuleLabRenderer";

interface ModuleModalProps {
  item: AtlasModule | null;
  currentIndex: number;
  totalVisible: number;
  completed: boolean;
  onToggleComplete: (id: string) => void;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

function PriorityBadge({ level }: { level: PriorityLevel }) {
  const styles: Record<PriorityLevel, { bg: string; color: string }> = {
    P0: { bg: "var(--accent-blue-fill)", color: "var(--accent-blue-text)" },
    P1: { bg: "var(--accent-amber-fill)", color: "var(--accent-amber-text)" },
    P2: { bg: "var(--surface-subtle)", color: "var(--muted)" }
  };
  return (
    <span
      className="rounded px-1.5 py-0.5 font-mono text-[10.5px]"
      style={{ backgroundColor: styles[level].bg, color: styles[level].color }}
    >
      {level}
    </span>
  );
}

export function ModuleModal({
  item,
  currentIndex,
  totalVisible,
  completed,
  onToggleComplete,
  onClose,
  onNavigate
}: ModuleModalProps) {
  const [copiedPromptIdx, setCopiedPromptIdx] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setCopiedPromptIdx(null);
    setCopiedLink(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onNavigate]);

  const handleCopyPrompt = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPromptIdx(idx);
      window.setTimeout(() => setCopiedPromptIdx(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCopyLink = async () => {
    if (!item || typeof window === "undefined") return;
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#${item.id}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const phase = item ? PHASE_MAP[item.phaseId] : null;

  return (
    <Dialog.Root
      open={Boolean(item)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 flex max-h-[90vh] w-[min(860px,calc(100vw-24px))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--line-strong)] bg-[var(--bg)] shadow-2xl">
          {item && phase && (
            <>
              {/* Sticky Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--surface)] px-5 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="ds-section-label">
                      MODULE {item.index} · {phase.name}
                    </span>
                    {currentIndex >= 0 && (
                      <span className="font-mono text-[11px] text-[var(--subtle)]">
                        ({currentIndex + 1}/{totalVisible})
                      </span>
                    )}
                  </div>
                  <Dialog.Title className="m-0 truncate text-[17px] font-medium text-[var(--ink)]">
                    {item.title}
                  </Dialog.Title>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="ds-btn-ghost"
                    data-variant="bordered"
                    title="复制直达链接"
                  >
                    {copiedLink ? <Check size={13} /> : <Link2 size={13} />}
                    <span className="hidden sm:inline">{copiedLink ? "已复制" : "直链"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(-1)}
                    aria-label="上一个模块"
                    className="ds-btn-ghost"
                    data-variant="bordered"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(1)}
                    aria-label="下一个模块"
                    className="ds-btn-ghost"
                    data-variant="bordered"
                  >
                    <ChevronRight size={14} />
                  </button>
                  <Dialog.Close
                    aria-label="关闭弹窗"
                    className="ds-btn-ghost"
                    data-variant="bordered"
                  >
                    <X size={14} />
                  </Dialog.Close>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
                <Dialog.Description className="m-0 text-[14px] text-[var(--body)]">
                  {item.tagline}
                </Dialog.Description>

                {/* 1. Interactive SVG Micro-Lab */}
                <section className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                      15 秒交互微实验：{item.labTitle}
                    </h3>
                    <span className="text-[12px] text-[var(--muted)]">{item.labHint}</span>
                  </div>
                  <ModuleLabRenderer moduleId={item.id} />
                </section>

                {/* 2. Life Analogy */}
                <section
                  className="rounded-[var(--radius-md)] border p-4"
                  style={{
                    backgroundColor: "var(--accent-blue-fill)",
                    borderColor: "var(--accent-blue-stroke)"
                  }}
                >
                  <div className="mb-1 flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)]">
                    <Lightbulb size={14} style={{ color: "var(--accent-blue-text)" }} />
                    <span>生活类比：{item.analogy.headline}</span>
                  </div>
                  <p className="m-0 text-[13.5px] leading-[1.7] text-[var(--body)]">
                    {item.analogy.detail}
                  </p>
                </section>

                {/* 3. Concept Tiers */}
                <section className="space-y-3">
                  <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                    概念层级（按认知顺序递进）
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {item.conceptTiers.map((tier) => (
                      <div key={tier.level} className="ds-frame space-y-2 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] text-[var(--muted)]">
                              {tier.level}
                            </span>
                            <span className="text-[13.5px] font-medium text-[var(--ink)]">
                              {tier.title}
                            </span>
                          </div>
                          <PriorityBadge level={tier.priority} />
                        </div>
                        <ul className="m-0 space-y-1.5 pl-0">
                          {tier.items.map((concept) => (
                            <li
                              key={concept.term}
                              className="list-none text-[13px] leading-[1.65] text-[var(--body)]"
                            >
                              <strong className="font-medium text-[var(--ink)]">
                                {concept.term}
                              </strong>
                              ：{concept.summary}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 4. Pitfalls */}
                <section className="space-y-3">
                  <h3 className="m-0 flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)]">
                    <AlertTriangle size={14} style={{ color: "var(--accent-amber-text)" }} />
                    <span>推荐优先级与新手避坑点</span>
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {item.pitfalls.map((pitfall) => (
                      <div key={pitfall.dimension} className="ds-frame space-y-1.5 p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-medium text-[var(--ink)]">
                            {pitfall.dimension}
                          </span>
                          <PriorityBadge level={pitfall.priority} />
                        </div>
                        <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--body)]">
                          <span style={{ color: "var(--accent-rose-text)" }}>踩坑：</span>
                          {pitfall.pitfall}
                        </p>
                        <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--body)]">
                          <span style={{ color: "var(--accent-emerald-text)" }}>解法：</span>
                          {pitfall.solution}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 5. Copyable Prompts */}
                <section className="space-y-3">
                  <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                    可直接复制的实战提示词清单
                  </h3>
                  <div className="space-y-2.5">
                    {item.prompts.map((promptItem, idx) => (
                      <div key={promptItem.title} className="ds-frame space-y-2 p-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="text-[13px] font-medium text-[var(--ink)]">
                              {promptItem.title}
                            </span>
                            <span className="ml-2 text-[12px] text-[var(--muted)]">
                              {promptItem.scenario}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyPrompt(promptItem.prompt, idx)}
                            className="ds-btn-ghost"
                            data-variant="bordered"
                          >
                            {copiedPromptIdx === idx ? <Check size={13} /> : <Copy size={13} />}
                            <span>{copiedPromptIdx === idx ? "已复制" : "复制提示词"}</span>
                          </button>
                        </div>
                        <pre className="m-0 whitespace-pre-wrap rounded-[var(--radius-sm)] bg-[var(--surface-subtle)] p-3 font-mono text-[12px] leading-[1.65] text-[var(--ink)]">
                          {promptItem.prompt}
                        </pre>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 6. References */}
                {item.references.length > 0 && (
                  <section className="space-y-2">
                    <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                      延伸深读与参考站
                    </h3>
                    <div className="space-y-1.5">
                      {item.references.map((ref) => (
                        <a
                          key={ref.url}
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="ds-frame flex items-center justify-between gap-3 px-3.5 py-2.5 transition-colors hover:border-[var(--line-strong)]"
                        >
                          <div className="min-w-0">
                            <div className="truncate text-[13px] font-medium text-[var(--ink)]">
                              {ref.title}
                            </div>
                            <div className="truncate text-[12px] text-[var(--muted)]">
                              {ref.note}
                            </div>
                          </div>
                          <ExternalLink size={13} className="shrink-0 text-[var(--muted)]" />
                        </a>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Sticky Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-[var(--surface)] px-5 py-3">
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  快捷键：← / → 切换相邻模块 · Esc 关闭
                </span>
                <button
                  type="button"
                  onClick={() => onToggleComplete(item.id)}
                  className="ds-pill"
                  data-active={completed}
                >
                  <CheckCircle2 size={13} />
                  <span>{completed ? "已标记完成（点击取消）" : "标记本模块已学完"}</span>
                </button>
              </div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
