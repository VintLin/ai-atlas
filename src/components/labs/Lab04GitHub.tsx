import { useState } from "react";

type GitState = "init" | "committed" | "branch" | "broken" | "restored";

export function Lab04GitHub() {
  const [state, setState] = useState<GitState>("committed");

  const statusText: Record<GitState, string> = {
    init: "初始状态：main 分支上有最初的 v1 存档点。",
    committed: "已执行 Commit：每次小步改动都拍下安全快照，随时可回档。",
    branch: "已开启新 Branch（feat/ui）：在平行宇宙里大胆试错，不影响 main 主线。",
    broken: "Oops！AI 在实验分支里改坏了页面样式——别慌，点击“一键回档”！",
    restored: "已安全回档到上一个绿灯 Commit，主线丝毫无损！"
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          className="ds-pill"
          data-active={state === "committed"}
          onClick={() => setState("committed")}
        >
          ① Commit 存档
        </button>
        <button
          type="button"
          className="ds-pill"
          data-active={state === "branch"}
          onClick={() => setState("branch")}
        >
          ② 开 Branch 试错
        </button>
        <button
          type="button"
          className="ds-pill"
          data-active={state === "broken"}
          onClick={() => setState("broken")}
        >
          ③ 模拟改崩页面
        </button>
        <button
          type="button"
          className="ds-pill"
          data-active={state === "restored"}
          onClick={() => setState("restored")}
        >
          ④ 一键回档复原
        </button>
      </div>

      <div className="ds-frame ds-svg-canvas p-3">
        <svg
          viewBox="0 0 640 176"
          className="h-auto w-full"
          role="img"
          aria-label="极简 Git 时光机提交树"
        >
          {/* main branch line */}
          <line x1="64" y1="64" x2="540" y2="64" stroke="var(--hairline-edge)" strokeWidth="1.4" />
          <text x="20" y="68" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">
            main
          </text>

          {/* Commit C1 */}
          <circle cx="96" cy="64" r="10" fill="var(--accent-emerald-fill)" stroke="var(--accent-emerald-stroke)" strokeWidth="1.2" />
          <text x="96" y="67.5" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ink)">
            C1
          </text>

          {/* Commit C2 */}
          <circle
            cx="210"
            cy="64"
            r="10"
            fill="var(--accent-emerald-fill)"
            stroke="var(--accent-emerald-stroke)"
            strokeWidth={state === "committed" || state === "restored" ? "2" : "1.2"}
          />
          <text x="210" y="67.5" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ink)">
            C2
          </text>

          {/* Branch curve */}
          {(state === "branch" || state === "broken" || state === "restored") && (
            <>
              <path
                d="M 220 64 C 260 64, 260 116, 308 116 L 430 116"
                fill="none"
                stroke={state === "broken" ? "var(--accent-rose-stroke)" : "var(--accent-amber-stroke)"}
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />
              <text x="242" y="138" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent-amber-text)">
                feat/ui（平行分支）
              </text>

              <circle
                cx="322"
                cy="116"
                r="10"
                fill="var(--accent-amber-fill)"
                stroke="var(--accent-amber-stroke)"
                strokeWidth={state === "branch" ? "2" : "1.2"}
              />
              <text x="322" y="119.5" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ink)">
                B1
              </text>
            </>
          )}

          {/* Broken node */}
          {(state === "broken" || state === "restored") && (
            <g opacity={state === "restored" ? "0.4" : "1"}>
              <circle
                cx="424"
                cy="116"
                r="10"
                fill="var(--accent-rose-fill)"
                stroke="var(--accent-rose-stroke)"
                strokeWidth={state === "broken" ? "2" : "1"}
              />
              <text x="424" y="119.5" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent-rose-text)">
                ×
              </text>
            </g>
          )}

          {/* HEAD indicator */}
          {(() => {
            const headPos =
              state === "branch"
                ? { x: 322, y: 86 }
                : state === "broken"
                  ? { x: 424, y: 86 }
                  : { x: 210, y: 34 };
            return (
              <g>
                <rect
                  x={headPos.x - 24}
                  y={headPos.y - 12}
                  width="48"
                  height="18"
                  rx="4"
                  fill="var(--ink)"
                />
                <text
                  x={headPos.x}
                  y={headPos.y}
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                  fill="var(--bg)"
                >
                  HEAD
                </text>
              </g>
            );
          })()}

          <text x="20" y="164" fontSize="10.5" fill="var(--body)">
            {statusText[state]}
          </text>
        </svg>
      </div>
    </div>
  );
}
