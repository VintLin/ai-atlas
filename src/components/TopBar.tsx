import { BookOpen, Github, Moon, Sun } from "lucide-react";

export type Theme = "light" | "dark";

interface TopBarProps {
  theme: Theme;
  onToggleTheme: () => void;
  completedCount: number;
  totalCount: number;
}

export function TopBar({
  theme,
  onToggleTheme,
  completedCount,
  totalCount
}: TopBarProps) {
  return (
    <header className="border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px]">
          <a
            href="https://vintlin.com/"
            className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            vintlin.com
          </a>
          <span aria-hidden="true" className="text-[var(--subtle)]">
            /
          </span>
          <a
            href="./"
            className="text-[15px] font-medium tracking-[-0.01em] text-[var(--ink)]"
          >
            AI Atlas
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <span className="ds-section-label hidden text-[11.5px] md:inline">
            3 阶段 · 已学 {completedCount}/{totalCount}
          </span>
          <a
            href="https://vintlin.com/dev-atlas/"
            className="hidden items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--line)] px-2 py-1 text-[12px] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] sm:inline-flex"
          >
            <BookOpen size={12} strokeWidth={1.6} />
            <span>DevAtlas</span>
          </a>
          <a
            href="./llms.txt"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-[var(--radius-sm)] border border-[var(--line)] px-2 py-1 font-mono text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] sm:inline-flex"
          >
            llms.txt
          </a>
          <a
            href="https://github.com/VintLin/ai-atlas"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 仓库"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
          >
            <Github size={14} strokeWidth={1.5} />
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "切换到浅色主题" : "切换到深色主题"}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
          >
            {theme === "dark" ? (
              <Sun size={14} strokeWidth={1.5} />
            ) : (
              <Moon size={14} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
