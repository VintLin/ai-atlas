import { useState } from "react";

type ViewFormat = "markdown" | "docx";

const MD_SAMPLE = `# 项目启动清单
- 目标：**本周上线静态站**
- 负责：Vint & AI Agent
- 交付：\`index.html\` + \`llms.txt\``;

const DOCX_XML_SAMPLE = `<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
  <w:r><w:rPr><w:rFonts w:eastAsia="PingFang SC"/>
  <w:sz w:val="32"/></w:rPr><w:t>项目启动清单</w:t></w:r></w:p>
<w:p><w:pPr><w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/>
  </w:numPr></w:pPr><w:r><w:t>目标：</w:t></w:r>
  <w:r><w:rPr><w:b/></w:rPr><w:t>本周上线静态站</w:t></w:r></w:p>`;

export function Lab05MarkdownDocs() {
  const [format, setFormat] = useState<ViewFormat>("markdown");

  const isMd = format === "markdown";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            className="ds-pill"
            data-active={isMd}
            onClick={() => setFormat("markdown")}
          >
            X 光视角：Markdown (.md)
          </button>
          <button
            type="button"
            className="ds-pill"
            data-active={!isMd}
            onClick={() => setFormat("docx")}
          >
            X 光视角：Word (.docx XML)
          </button>
        </div>
        <span className="ds-section-label">
          估算 Token：{isMd ? "~34 Tokens" : "~176 Tokens（5.2x 噪声）"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="ds-frame space-y-2 p-3.5">
          <div className="ds-section-label">人类看到的渲染效果</div>
          <div className="space-y-1 text-[13px] text-[var(--body)]">
            <div className="text-[15px] font-medium text-[var(--ink)]">项目启动清单</div>
            <ul className="m-0 list-disc space-y-1 pl-4">
              <li>
                目标：<strong className="font-medium text-[var(--ink)]">本周上线静态站</strong>
              </li>
              <li>负责：Vint &amp; AI Agent</li>
              <li>
                交付：<code className="font-mono text-[11.5px]">index.html</code> +{" "}
                <code className="font-mono text-[11.5px]">llms.txt</code>
              </li>
            </ul>
          </div>
        </div>

        <div className="ds-frame ds-svg-canvas space-y-2 p-3.5">
          <div className="ds-section-label">
            {isMd ? "AI 读到的 Markdown 源码" : "AI 读到的 .docx 底层 XML"}
          </div>
          <pre
            className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-[1.55]"
            style={{ color: isMd ? "var(--accent-emerald-text)" : "var(--accent-rose-text)" }}
          >
            {isMd ? MD_SAMPLE : DOCX_XML_SAMPLE}
          </pre>
        </div>
      </div>

      <div className="ds-frame p-3">
        <svg viewBox="0 0 640 52" className="h-auto w-full" role="img" aria-label="Token 消耗对比条">
          <text x="0" y="14" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">
            Markdown 有效语义占比：92%
          </text>
          <rect x="0" y="20" width="110" height="10" rx="5" fill="var(--accent-emerald-solid)" />
          <rect x="114" y="20" width="526" height="10" rx="5" fill="var(--surface-subtle)" />

          <text x="0" y="47" fontSize="10" fontFamily="var(--font-mono)" fill={isMd ? "var(--muted)" : "var(--accent-rose-text)"}>
            .docx XML 含隐藏字体/样式标签：消耗 ~5.2 倍 Token，且 Git Diff 难以肉眼对比
          </text>
        </svg>
      </div>
    </div>
  );
}
