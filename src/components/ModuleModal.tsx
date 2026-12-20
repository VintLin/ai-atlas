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
  Terminal,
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
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setCopiedKey(null);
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

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCopyLink = () => {
    if (!item || typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#${item.id}`;
    void copyText(shareUrl, "share-link");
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
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 flex max-h-[90vh] w-[min(900px,calc(100vw-24px))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--line-strong)] bg-[var(--bg)] shadow-2xl">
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
                    {copiedKey === "share-link" ? <Check size={13} /> : <Link2 size={13} />}
                    <span className="hidden sm:inline">
                      {copiedKey === "share-link" ? "已复制" : "直链"}
                    </span>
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

                {/* 3. Real App Showcase (Module 0) */}
                {item.appShowcase && item.appShowcase.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                        真实在用的常用软件清单（可直接照抄安装）
                      </h3>
                      <span className="text-[12px] text-[var(--muted)]">
                        点击名称直达官网 · P0 第一天必装，P1 进阶补齐
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {item.appShowcase.map((app) => {
                        const cmdKey = `app-cmd-${app.name}`;
                        return (
                          <div key={app.name} className="ds-frame flex flex-col justify-between space-y-2.5 p-3.5">
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  {app.icon ? (
                                    <img
                                      src={app.icon}
                                      alt={`${app.name} 图标`}
                                      width={34}
                                      height={34}
                                      className="h-[34px] w-[34px] shrink-0 rounded-[8px] border border-[var(--line)] bg-[var(--surface-subtle)] object-contain p-0.5"
                                    />
                                  ) : (
                                    <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--surface-subtle)] font-mono text-[12px] font-medium text-[var(--ink)]">
                                      {app.monogram ?? <Terminal size={14} />}
                                    </div>
                                  )}
                                  <div>
                                    <a
                                      href={app.url}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--ink)] hover:underline"
                                    >
                                      <span>{app.name}</span>
                                      <ExternalLink size={11} className="text-[var(--muted)]" />
                                    </a>
                                    <div className="text-[11px] text-[var(--muted)]">{app.category}</div>
                                  </div>
                                </div>
                                <PriorityBadge level={app.priority} />
                              </div>
                              <p className="m-0 text-[12.5px] leading-[1.6] text-[var(--ink)]">
                                {app.oneLiner}
                              </p>
                              <p className="m-0 text-[12px] leading-[1.55] text-[var(--muted)]">
                                为什么装：{app.whyUse}
                              </p>
                            </div>

                            {app.installCmd && (
                              <div className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1.5">
                                <code className="truncate font-mono text-[11px] text-[var(--ink)]">
                                  {app.installCmd}
                                </code>
                                <button
                                  type="button"
                                  onClick={() => void copyText(app.installCmd!, cmdKey)}
                                  className="shrink-0 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
                                  aria-label={`复制 ${app.name} 安装命令`}
                                >
                                  {copiedKey === cmdKey ? <Check size={12} /> : <Copy size={12} />}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* 4. Featured Concepts Spotlight (e.g. AGENTS.md & Agent Skill) */}
                {item.featuredConcepts && item.featuredConcepts.length > 0 && (
                  <section className="space-y-3">
                    <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                      最容易听懵的核心概念（配真实文件示例）
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {item.featuredConcepts.map((concept) => (
                        <div key={concept.name} className="ds-frame space-y-2 p-4">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[14px] font-medium text-[var(--ink)]">
                                {concept.name}
                              </span>
                              <span className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10.5px] text-[var(--muted)]">
                                {concept.badge}
                              </span>
                            </div>
                            <PriorityBadge level={concept.priority} />
                          </div>
                          <p className="m-0 text-[12.5px] leading-[1.65] text-[var(--body)]">
                            {concept.plainMeaning}
                          </p>
                          <p className="m-0 text-[12px] leading-[1.55] text-[var(--ink)]">
                            <span style={{ color: "var(--accent-emerald-text)" }}>何时用：</span>
                            {concept.whenToUse}
                          </p>
                          {concept.exampleCode && (
                            <pre className="m-0 overflow-x-auto whitespace-pre-wrap rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface-subtle)] p-2.5 font-mono text-[11px] leading-[1.55] text-[var(--ink)]">
                              {concept.exampleCode}
                            </pre>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 5. Concrete 1-Glance Comparison / Cheat-Sheet Table */}
                {item.comparisonTable && (
                  <section className="space-y-2.5">
                    <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                      {item.comparisonTable.title}
                    </h3>
                    <div className="ds-frame overflow-x-auto">
                      <table className="w-full border-collapse text-left text-[12.5px]">
                        <thead>
                          <tr className="border-b border-[var(--line)] bg-[var(--surface-subtle)]">
                            {item.comparisonTable.headers.map((header) => (
                              <th
                                key={header}
                                className="px-3.5 py-2.5 font-medium text-[var(--ink)]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {item.comparisonTable.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="border-b border-[var(--line)] last:border-b-0"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3.5 py-2.5 align-top leading-[1.6] ${
                                    cIdx === 0
                                      ? "font-medium whitespace-nowrap text-[var(--ink)]"
                                      : "text-[var(--body)]"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {/* 6. Concept Tiers */}
                <section className="space-y-3">
                  <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                    分步看懂（由浅入深）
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

                {/* 7. Pitfalls */}
                <section className="space-y-3">
                  <h3 className="m-0 flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)]">
                    <AlertTriangle size={14} style={{ color: "var(--accent-amber-text)" }} />
                    <span>新手高频避坑点</span>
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

                {/* 8. Copyable Prompts */}
                <section className="space-y-3">
                  <h3 className="m-0 text-[14px] font-medium text-[var(--ink)]">
                    可直接复制给 AI 用的提示词
                  </h3>
                  <div className="space-y-2.5">
                    {item.prompts.map((promptItem, idx) => {
                      const promptKey = `prompt-${idx}`;
                      return (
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
                              onClick={() => void copyText(promptItem.prompt, promptKey)}
                              className="ds-btn-ghost"
                              data-variant="bordered"
                            >
                              {copiedKey === promptKey ? <Check size={13} /> : <Copy size={13} />}
                              <span>{copiedKey === promptKey ? "已复制" : "复制提示词"}</span>
                            </button>
                          </div>
                          <pre className="m-0 whitespace-pre-wrap rounded-[var(--radius-sm)] bg-[var(--surface-subtle)] p-3 font-mono text-[12px] leading-[1.65] text-[var(--ink)]">
                            {promptItem.prompt}
                          </pre>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 9. References */}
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
