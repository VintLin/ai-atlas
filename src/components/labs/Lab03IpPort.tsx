import { useState } from "react";

type RouteScenario = "local-ok" | "friend-fail" | "port-conflict";

export function Lab03IpPort() {
  const [scenario, setScenario] = useState<RouteScenario>("local-ok");

  const caption =
    scenario === "local-ok"
      ? "你在本机打开 localhost:5173 → 快递敲响自己电脑的 5173 房间，预览成功！"
      : scenario === "friend-fail"
        ? "把 localhost:5173 发给朋友 → 快递只敲了朋友自己家门，5173 室是空的，网页打不开！"
        : "同时开两个服务抢 :3000 → 房间已被占满，终端立刻报 EADDRINUSE，换敲 :3001 即可恢复。";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          className="ds-pill"
          data-active={scenario === "local-ok"}
          onClick={() => setScenario("local-ok")}
        >
          ① 本机访问 localhost:5173
        </button>
        <button
          type="button"
          className="ds-pill"
          data-active={scenario === "friend-fail"}
          onClick={() => setScenario("friend-fail")}
        >
          ② 发 localhost 给朋友
        </button>
        <button
          type="button"
          className="ds-pill"
          data-active={scenario === "port-conflict"}
          onClick={() => setScenario("port-conflict")}
        >
          ③ 两个程序抢 :3000 冲突
        </button>
      </div>

      <div className="ds-frame ds-svg-canvas p-3">
        <svg
          viewBox="0 0 640 192"
          className="h-auto w-full"
          role="img"
          aria-label="IP 与端口快递路由模拟器"
        >
          {/* Sender */}
          <rect
            x="20"
            y="44"
            width="148"
            height="92"
            rx="10"
            fill="var(--surface)"
            stroke="var(--hairline-hi)"
            strokeWidth="1"
          />
          <text x="32" y="66" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--muted)">
            SENDER
          </text>
          <text x="32" y="88" fontSize="12" fontWeight="500" fill="var(--ink)">
            {scenario === "friend-fail" ? "朋友的电脑" : "你的电脑"}
          </text>
          <text x="32" y="108" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent-blue-text)">
            {scenario === "port-conflict" ? "localhost:3000" : "localhost:5173"}
          </text>

          {/* Route Line */}
          <line
            x1="168"
            y1="90"
            x2="310"
            y2="90"
            stroke={
              scenario === "local-ok"
                ? "var(--accent-emerald-stroke)"
                : "var(--accent-rose-stroke)"
            }
            strokeWidth="1.4"
            className="ai-flow-line"
          />
          <text
            x="239"
            y="80"
            textAnchor="middle"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            fill={scenario === "local-ok" ? "var(--accent-emerald-text)" : "var(--accent-rose-text)"}
          >
            {scenario === "local-ok"
              ? "127.0.0.1 回环直达"
              : scenario === "friend-fail"
                ? "敲错楼栋！"
                : "EADDRINUSE 冲突！"}
          </text>

          {/* Target Building (IP) */}
          <rect
            x="310"
            y="20"
            width="310"
            height="136"
            rx="10"
            fill="var(--surface)"
            stroke="var(--hairline-edge)"
            strokeWidth="1"
          />
          <text x="324" y="40" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--muted)">
            楼栋 IP：{scenario === "friend-fail" ? "朋友本机 (127.0.0.1)" : "你的本机 (127.0.0.1)"}
          </text>

          {/* Room :3000 */}
          <rect
            x="324"
            y="52"
            width="132"
            height="42"
            rx="6"
            fill={scenario === "port-conflict" ? "var(--accent-rose-fill)" : "var(--surface-subtle)"}
            stroke={scenario === "port-conflict" ? "var(--accent-rose-stroke)" : "var(--line-strong)"}
            strokeWidth="1"
          />
          <text x="334" y="70" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ink)">
            :3000 室
          </text>
          <text x="334" y="85" fontSize="9.5" fill={scenario === "port-conflict" ? "var(--accent-rose-text)" : "var(--muted)"}>
            {scenario === "port-conflict" ? "已被旧进程占用 ×2" : "Next.js 备用"}
          </text>

          {/* Room :5173 */}
          <rect
            x="472"
            y="52"
            width="132"
            height="42"
            rx="6"
            fill={
              scenario === "local-ok"
                ? "var(--accent-emerald-fill)"
                : scenario === "friend-fail"
                  ? "var(--accent-rose-fill)"
                  : "var(--surface-subtle)"
            }
            stroke={
              scenario === "local-ok"
                ? "var(--accent-emerald-stroke)"
                : scenario === "friend-fail"
                  ? "var(--accent-rose-stroke)"
                  : "var(--line-strong)"
            }
            strokeWidth="1"
          />
          <text x="482" y="70" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ink)">
            :5173 室
          </text>
          <text
            x="482"
            y="85"
            fontSize="9.5"
            fill={
              scenario === "local-ok"
                ? "var(--accent-emerald-text)"
                : scenario === "friend-fail"
                  ? "var(--accent-rose-text)"
                  : "var(--muted)"
            }
          >
            {scenario === "local-ok"
              ? "Vite 预览在线 ✓"
              : scenario === "friend-fail"
                ? "空房间（未运行）"
                : "Vite 开发预览"}
          </text>

          {/* Room :443 */}
          <rect
            x="324"
            y="104"
            width="280"
            height="38"
            rx="6"
            fill="var(--accent-blue-fill)"
            stroke="var(--accent-blue-stroke)"
            strokeWidth="0.9"
          />
          <text x="334" y="121" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent-blue-text)">
            公网部署：vintlin.com/ai-atlas/ (:443 HTTPS)
          </text>
          <text x="334" y="135" fontSize="9.5" fill="var(--body)">
            部署到公网后，任何朋友都能通过域名 + 443 门牌正常访问
          </text>

          <text x="20" y="178" fontSize="10.5" fill="var(--body)">
            {caption}
          </text>
        </svg>
      </div>
    </div>
  );
}
