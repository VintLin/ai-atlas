import { useState } from "react";

export function Lab02FrontendBackend() {
  const [cssOn, setCssOn] = useState(true);
  const [jsOn, setJsOn] = useState(true);
  const [orders, setOrders] = useState(12);
  const [status, setStatus] = useState("点击右侧“下单”按钮，追踪一次前后端请求");

  const handleOrder = () => {
    if (!jsOn) {
      setStatus("JS 交互已关闭：按钮只剩静态外观，无法发出 API 请求。");
      return;
    }
    setOrders((n) => n + 1);
    setStatus("前端 POST /api/order → 后端校验库存 → 数据库写入 (+1) → 返回 200 JSON");
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="ds-pill" data-active="true">
            HTML 骨架（常开）
          </span>
          <button
            type="button"
            className="ds-pill"
            data-active={cssOn}
            onClick={() => setCssOn((v) => !v)}
          >
            CSS 皮肤：{cssOn ? "开" : "关"}
          </button>
          <button
            type="button"
            className="ds-pill"
            data-active={jsOn}
            onClick={() => setJsOn((v) => !v)}
          >
            JS 肌肉：{jsOn ? "开" : "关"}
          </button>
        </div>

        <button
          type="button"
          onClick={handleOrder}
          className="ds-btn-ghost"
          data-variant="bordered"
        >
          模拟点击“下单拿铁”
        </button>
      </div>

      <div className="ds-frame ds-svg-canvas p-3">
        <svg
          viewBox="0 0 640 190"
          className="h-auto w-full"
          role="img"
          aria-label="前后端拆壳与请求链路图"
        >
          {/* Frontend Browser */}
          <rect
            x="20"
            y="24"
            width="200"
            height="126"
            rx={cssOn ? "10" : "0"}
            fill={cssOn ? "var(--surface)" : "none"}
            stroke={cssOn ? "var(--accent-blue-stroke)" : "var(--hairline-hi)"}
            strokeDasharray={cssOn ? undefined : "3 3"}
            strokeWidth="1.1"
          />
          <text x="32" y="44" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent-blue-text)">
            FRONTEND（浏览器大堂）
          </text>
          <text x="32" y="68" fontSize={cssOn ? "13" : "11"} fontWeight={cssOn ? "500" : "400"} fill="var(--ink)">
            {cssOn ? "冰美式 · ¥18" : "<h1>冰美式 ¥18</h1>"}
          </text>
          <text x="32" y="88" fontSize="10" fill="var(--muted)">
            {cssOn ? "圆角配色 + 留白排版" : "无 CSS：退化为素颜纯结构"}
          </text>

          {/* Interactive Button inside SVG */}
          <g className="cursor-pointer" onClick={handleOrder}>
            <rect
              x="32"
              y="102"
              width="112"
              height="30"
              rx={cssOn ? "6" : "0"}
              fill={jsOn ? (cssOn ? "var(--accent-blue-fill)" : "none") : "var(--surface-subtle)"}
              stroke={jsOn ? "var(--accent-blue-stroke)" : "var(--hairline-edge)"}
              strokeWidth="1"
            />
            <text x="88" y="121" textAnchor="middle" fontSize="10.5" fill="var(--ink)">
              {jsOn ? "下单 (+1)" : "按钮失灵"}
            </text>
          </g>

          {/* Pipe to Backend */}
          <line
            x1="220"
            y1="86"
            x2="292"
            y2="86"
            stroke={jsOn ? "var(--accent-emerald-stroke)" : "var(--hairline-mid)"}
            strokeWidth="1.3"
            className={jsOn ? "ai-flow-line" : undefined}
          />
          <text x="256" y="76" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--muted)">
            {jsOn ? "API JSON" : "已断开"}
          </text>

          {/* Backend API */}
          <rect
            x="292"
            y="36"
            width="146"
            height="100"
            rx="10"
            fill="var(--accent-emerald-fill)"
            stroke="var(--accent-emerald-stroke)"
            strokeWidth="1"
          />
          <text x="304" y="56" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent-emerald-text)">
            BACKEND（后厨代码）
          </text>
          <text x="304" y="78" fontSize="11.5" fontWeight="500" fill="var(--ink)">
            权限校验 & 扣库存
          </text>
          <text x="304" y="98" fontSize="10" fill="var(--body)">
            密钥安全留在服务器端
          </text>
          <text x="304" y="116" fontSize="9.5" fill="var(--muted)">
            POST /api/order
          </text>

          {/* Pipe to DB */}
          <line
            x1="438"
            y1="86"
            x2="484"
            y2="86"
            stroke={jsOn ? "var(--accent-amber-stroke)" : "var(--hairline-mid)"}
            strokeWidth="1.3"
            className={jsOn ? "ai-flow-line" : undefined}
          />

          {/* Database */}
          <rect
            x="484"
            y="36"
            width="136"
            height="100"
            rx="10"
            fill="var(--accent-amber-fill)"
            stroke="var(--accent-amber-stroke)"
            strokeWidth="1"
          />
          <text x="496" y="56" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent-amber-text)">
            DATABASE（账本）
          </text>
          <text x="496" y="80" fontSize="12" fontWeight="500" fill="var(--ink)">
            今日订单：{orders}
          </text>
          <text x="496" y="100" fontSize="10" fill="var(--body)">
            关掉网页数据仍在
          </text>
          <text x="496" y="118" fontSize="9.5" fill="var(--muted)">
            + 静态图片/资源桶
          </text>

          <text x="20" y="174" fontSize="10.5" fill="var(--body)">
            {status}
          </text>
        </svg>
      </div>
    </div>
  );
}
