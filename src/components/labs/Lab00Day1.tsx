import { useState } from "react";
import { Check, Copy } from "lucide-react";

type OsType = "macos" | "windows";
type GoalType = "daily" | "vibe";

export function Lab00Day1() {
  const [os, setOs] = useState<OsType>("macos");
  const [goal, setGoal] = useState<GoalType>("vibe");
  const [copied, setCopied] = useState(false);

  const stack = {
    model:
      goal === "daily"
        ? "ChatGPT + Raycast + Xnip"
        : "ChatGPT + Claude Code / Codex + Ghostty",
    env:
      os === "macos"
        ? goal === "daily"
          ? "显示文件后缀 + Obsidian/Typora + ~/Workspace"
          : "Homebrew + Node 22 + Git + UGit + ~/code"
        : goal === "daily"
          ? "显示文件后缀 + Obsidian/Typora + C:\\Workspace"
          : "winget + Node 22 + Git + UGit + C:\\code",
    skills:
      goal === "daily"
        ? "humanizer-zh · grill-me"
        : "Skill Flow + humanizer-zh + grill-me + find-skills",
    firstTask:
      goal === "daily"
        ? "用 Xnip 截一张报错图或整理 1 份会议纪要为 .md"
        : "在 Ghostty 里让 Claude Code 写 1 个倒计时静态网页"
  };

  const markdownChecklist = [
    `# 我的 Day 1 AI 起步清单 (${os === "macos" ? "macOS" : "Windows"} · ${goal === "daily" ? "日常办公" : "Vibe Coding"})`,
    `- [ ] 核心软件：${stack.model}`,
    `- [ ] 电脑配置：${stack.env}`,
    `- [ ] 首批 Skill：${stack.skills}`,
    `- [ ] 第一个 5 分钟任务：${stack.firstTask}`
  ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownChecklist);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            className="ds-pill"
            data-active={os === "macos"}
            onClick={() => setOs("macos")}
          >
            macOS
          </button>
          <button
            type="button"
            className="ds-pill"
            data-active={os === "windows"}
            onClick={() => setOs("windows")}
          >
            Windows
          </button>
          <span className="mx-1 text-[var(--subtle)]">|</span>
          <button
            type="button"
            className="ds-pill"
            data-active={goal === "daily"}
            onClick={() => setGoal("daily")}
          >
            日常办公
          </button>
          <button
            type="button"
            className="ds-pill"
            data-active={goal === "vibe"}
            onClick={() => setGoal("vibe")}
          >
            尝试 Vibe Coding
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="ds-btn-ghost"
          data-variant="bordered"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? "已复制清单" : "复制 Markdown 清单"}</span>
        </button>
      </div>

      <div className="ds-frame ds-svg-canvas p-3">
        <svg
          viewBox="0 0 640 190"
          className="h-auto w-full"
          role="img"
          aria-label="Day 1 起步配置架构图"
        >
          <line
            x1="150"
            y1="95"
            x2="180"
            y2="95"
            stroke="var(--accent-blue-stroke)"
            strokeWidth="1.2"
            className="ai-flow-line"
          />
          <line
            x1="310"
            y1="95"
            x2="340"
            y2="95"
            stroke="var(--accent-emerald-stroke)"
            strokeWidth="1.2"
            className="ai-flow-line"
          />
          <line
            x1="470"
            y1="95"
            x2="500"
            y2="95"
            stroke="var(--accent-amber-stroke)"
            strokeWidth="1.2"
            className="ai-flow-line"
          />

          {/* Node 1 */}
          <rect
            x="20"
            y="42"
            width="130"
            height="106"
            rx="10"
            fill="var(--accent-blue-fill)"
            stroke="var(--accent-blue-stroke)"
            strokeWidth="1"
          />
          <text x="32" y="64" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent-blue-text)">
            01 · APPS
          </text>
          <text x="32" y="84" fontSize="12" fontWeight="500" fill="var(--ink)">
            主力软件
          </text>
          <text x="32" y="106" fontSize="10" fill="var(--body)">
            {goal === "daily" ? "ChatGPT + Xnip" : "Claude Code + Ghostty"}
          </text>
          <text x="32" y="124" fontSize="9.5" fill="var(--muted)">
            {os === "macos" ? "+ Raycast 效率启动" : "+ 顺手截图与终端"}
          </text>

          {/* Node 2 */}
          <rect
            x="180"
            y="42"
            width="130"
            height="106"
            rx="10"
            fill="var(--accent-emerald-fill)"
            stroke="var(--accent-emerald-stroke)"
            strokeWidth="1"
          />
          <text x="192" y="64" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent-emerald-text)">
            02 · {os.toUpperCase()}
          </text>
          <text x="192" y="84" fontSize="12" fontWeight="500" fill="var(--ink)">
            电脑与文档
          </text>
          <text x="192" y="106" fontSize="10" fill="var(--body)">
            {os === "macos" ? "~/code 英文目录" : "C:\\code 英文目录"}
          </text>
          <text x="192" y="124" fontSize="9.5" fill="var(--muted)">
            {goal === "daily" ? "Obsidian / Typora" : "Node + Git + UGit"}
          </text>

          {/* Node 3 */}
          <rect
            x="340"
            y="42"
            width="130"
            height="106"
            rx="10"
            fill="var(--accent-amber-fill)"
            stroke="var(--accent-amber-stroke)"
            strokeWidth="1"
          />
          <text x="352" y="64" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent-amber-text)">
            03 · SKILL
          </text>
          <text x="352" y="84" fontSize="12" fontWeight="500" fill="var(--ink)">
            首批技能包
          </text>
          <text x="352" y="106" fontSize="10" fill="var(--body)">
            {goal === "daily" ? "humanizer · grill" : "Skill Flow 统一同步"}
          </text>
          <text x="352" y="124" fontSize="9.5" fill="var(--muted)">
            重复 3 次再封装
          </text>

          {/* Node 4 */}
          <rect
            x="500"
            y="42"
            width="120"
            height="106"
            rx="10"
            fill="var(--surface)"
            stroke="var(--hairline-hi)"
            strokeWidth="1"
          />
          <text x="512" y="64" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">
            04 · FIRST WIN
          </text>
          <text x="512" y="84" fontSize="12" fontWeight="500" fill="var(--ink)">
            5 分钟首胜
          </text>
          <text x="512" y="106" fontSize="10" fill="var(--body)">
            {goal === "daily" ? "洗 1 份会议纪要" : "做 1 个倒计时页"}
          </text>
          <text x="512" y="124" fontSize="9.5" fill="var(--muted)">
            立刻建立正反馈
          </text>
        </svg>
      </div>
    </div>
  );
}
