import { useCallback, useEffect, useMemo, useState } from "react";
import { FilterBar } from "./components/FilterBar";
import { ModuleCard } from "./components/ModuleCard";
import { ModuleModal } from "./components/ModuleModal";
import { TopBar, type Theme } from "./components/TopBar";
import { MODULES } from "./data/modules";
import { PHASES, PHASE_MAP } from "./data/phases";
import {
  countByPhase,
  filterModules,
  getAdjacentModuleId,
  parseInitialUrlState
} from "./lib/filter";
import { loadCompletedModules, saveCompletedModules } from "./lib/progress";
import type { PhaseId } from "./types/atlas";

function getInitialTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

const VALID_PHASES = new Set<string>(PHASES.map((p) => p.id));
const VALID_MODULE_IDS = new Set<string>(MODULES.map((m) => m.id));

export function App() {
  const initialUrl = useMemo(
    () => parseInitialUrlState(VALID_PHASES, VALID_MODULE_IDS),
    []
  );

  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedPhase, setSelectedPhase] = useState<PhaseId | "all">(
    initialUrl.phase
  );
  const [query, setQuery] = useState<string>(initialUrl.query);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialUrl.selectedId
  );
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    loadCompletedModules(VALID_MODULE_IDS)
  );

  const phaseCounts = useMemo(() => countByPhase(MODULES), []);

  const visibleItems = useMemo(
    () => filterModules(MODULES, { phase: selectedPhase, query }),
    [selectedPhase, query]
  );

  const selectedItem = useMemo(
    () =>
      selectedId ? MODULES.find((item) => item.id === selectedId) ?? null : null,
    [selectedId]
  );

  const selectedVisibleIndex = useMemo(() => {
    if (!selectedId) return -1;
    return visibleItems.findIndex((item) => item.id === selectedId);
  }, [visibleItems, selectedId]);

  // Sync URL query & hash cleanly for sharing
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (selectedPhase === "all") {
      url.searchParams.delete("phase");
    } else {
      url.searchParams.set("phase", selectedPhase);
    }
    if (query.trim()) {
      url.searchParams.set("q", query.trim());
    } else {
      url.searchParams.delete("q");
    }
    url.hash = selectedId ? `#${selectedId}` : "";
    window.history.replaceState(null, "", url.toString());
  }, [selectedPhase, query, selectedId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, "").trim();
      setSelectedId(id && VALID_MODULE_IDS.has(id) ? id : null);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      if (typeof document !== "undefined") {
        document.documentElement.dataset.theme = next;
        document.documentElement.classList.toggle("dark", next === "dark");
      }
      try {
        localStorage.setItem("aiatlas:theme", next);
      } catch {
        // Ignore private browsing storage restrictions
      }
      return next;
    });
  }, []);

  const handleToggleComplete = useCallback((id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveCompletedModules(next);
      return next;
    });
  }, []);

  const handleNavigate = useCallback(
    (direction: -1 | 1) => {
      const pool = selectedVisibleIndex >= 0 ? visibleItems : MODULES;
      const nextId = getAdjacentModuleId(pool, selectedId, direction);
      if (nextId) {
        setSelectedId(nextId);
      }
    },
    [selectedVisibleIndex, visibleItems, selectedId]
  );

  const activePhaseMeta =
    selectedPhase === "all" ? null : PHASE_MAP[selectedPhase];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--body)]">
      <TopBar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        completedCount={completedIds.length}
        totalCount={MODULES.length}
      />

      <main className="mx-auto max-w-[1080px] space-y-6 px-5 pt-8 pb-16 sm:px-8 sm:pt-10">
        {/* Editorial Intro */}
        <section className="space-y-2">
          <h1 className="m-0 text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--ink)] sm:text-[26px]">
            AI 通识图谱
          </h1>
          <p className="m-0 max-w-[46rem] text-[14.5px] leading-[1.75] text-[var(--body)]">
            Vibe Coding 时代的交互式 AI 素养通识地图——按{" "}
            <span className="ds-marker-inline">3 大进阶阶段 · 8 个核心模块</span>{" "}
            组织，每节内嵌 1 个 15 秒纯前端 SVG 微实验、生活类比、避坑清单与可复制提示词。按{" "}
            <kbd className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[11.5px] text-[var(--ink)]">
              /
            </kbd>{" "}
            随时检索。
          </p>
        </section>

        {/* Single-card Filter, Search & Progress */}
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          selectedPhase={selectedPhase}
          onPhaseChange={setSelectedPhase}
          counts={phaseCounts}
          visibleCount={visibleItems.length}
          totalCount={MODULES.length}
          completedCount={completedIds.length}
        />

        {/* Active phase caption */}
        {activePhaseMeta && (
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-0.5">
            <div className="flex items-baseline gap-2">
              <span className="ds-section-label text-[12px]">
                PHASE {activePhaseMeta.index}
              </span>
              <span className="text-[14px] font-medium text-[var(--ink)]">
                {activePhaseMeta.name}
              </span>
              <span className="ds-section-label hidden text-[11.5px] sm:inline">
                {activePhaseMeta.englishName}
              </span>
            </div>
            <p className="m-0 text-[13px] text-[var(--muted)]">
              {activePhaseMeta.description}
            </p>
          </div>
        )}

        {/* Responsive module grid */}
        {visibleItems.length > 0 ? (
          <section
            aria-label="AI 通识模块列表"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleItems.map((item) => (
              <ModuleCard
                key={item.id}
                item={item}
                completed={completedIds.includes(item.id)}
                onSelect={setSelectedId}
              />
            ))}
          </section>
        ) : (
          <section className="ds-frame px-6 py-14 text-center">
            <p className="m-0 text-[15px] font-medium text-[var(--ink)]">
              未找到匹配的科普模块
            </p>
            <p className="mt-1.5 mb-4 text-[13.5px] text-[var(--muted)]">
              尝试切换关键词（如“localhost”“Token”“Markdown”“Subagent”）或重置阶段筛选。
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedPhase("all");
                setQuery("");
              }}
              className="ds-btn-ghost"
              data-variant="bordered"
            >
              查看全部 8 个模块
            </button>
          </section>
        )}

        {/* Quiet Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-5 text-[12.5px] text-[var(--muted)]">
          <span>
            AI Atlas · 规划部署于{" "}
            <a
              href="https://vintlin.com/ai-atlas/"
              className="text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-[var(--ink)]"
            >
              vintlin.com/ai-atlas/
            </a>
          </span>
          <div className="flex items-center gap-3">
            <a
              href="https://vintlin.com/posts/a-brief-explanation-of-various-ai-terms/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--ink)]"
            >
              AI 名词（上）
            </a>
            <a
              href="https://vintlin.com/posts/a-brief-explanation-of-various-ai-terms-2/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--ink)]"
            >
              AI 名词（续）
            </a>
            <a
              href="https://vintlin.com/dev-atlas/"
              className="hover:text-[var(--ink)]"
            >
              DevAtlas
            </a>
          </div>
        </footer>
      </main>

      <ModuleModal
        item={selectedItem}
        currentIndex={selectedVisibleIndex >= 0 ? selectedVisibleIndex : -1}
        totalVisible={
          selectedVisibleIndex >= 0 ? visibleItems.length : MODULES.length
        }
        completed={selectedItem ? completedIds.includes(selectedItem.id) : false}
        onToggleComplete={handleToggleComplete}
        onClose={() => setSelectedId(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;
