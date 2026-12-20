# AI Atlas — AI 通识图谱

**AI Atlas** 是面向普通人与准 Vibe Coder 的交互式 AI 素养通识地图——用大白话生活类比、动态细线图解（延续 [DevAtlas](https://vintlin.com/dev-atlas/) 的 `vint-draw` 视觉语言）与 8 个 15 秒纯前端 SVG 微实验，带你从「第一天怎么用 AI」一路平滑走到「看懂前后端 / IP 端口 / GitHub / Markdown，并指挥执行 & 审核 Subagent 做 Vibe Coding」。

- 规划在线地址：`https://vintlin.com/ai-atlas/`
- 姊妹站点：`https://vintlin.com/dev-atlas/`
- Agent 索引：`https://vintlin.com/ai-atlas/llms.txt`

## 8 大核心模块

| 阶段 | 编号 | 模块 | 内嵌 15 秒 SVG 微交互 |
| :--- | :--- | :--- | :--- |
| **Phase 1：Day 1 上手与心智** | `00` | 如果我第一天使用 AI 我会 | Day 1 起步配置清单生成器 |
| | `01` | AI 名词概念 | Token/上下文窗口模拟器 + 三层同心圆图谱 |
| **Phase 2：Vibe Coding 必备工程常识** | `02` | 前后端组成 | 网页拆壳透视器 + 请求追踪动画 |
| | `03` | IP 与端口 | 快递路由与敲门模拟器 |
| | `04` | GitHub | 4 键极简 Git 时光机 |
| | `05` | Markdown vs docs | 同文双栏 X 光透视对比器 |
| **Phase 3：Vibe Coding 与多 Agent 实战** | `06` | Vibe Coding 起步 | 需求拆解 Prompt 组装器 |
| | `07` | 执行 & 审核 Subagent | 上下文污染 vs Subagent 隔离对比演进图 |

## 快速开始

```bash
npm install
npm run dev
```

校验、测试与生产构建：

```bash
npm run check
npm test
npm run build
```

## 部署至 `vintlin.com/ai-atlas/`

由于 `vintlin.com` 已作为自定义域名绑定到 `VintLin/vintlin.github.io`，只需在 GitHub 创建仓库 `VintLin/ai-atlas` 并开启 GitHub Pages，GitHub 会自动将其挂载到 `https://vintlin.com/ai-atlas/`（无需修改 `001_Blog` 或 DNS 记录）：

```bash
# 关联远端仓库后一键发布到 gh-pages 分支（与 DevAtlas 一致）
git remote add origin git@github.com:VintLin/ai-atlas.git
npm run deploy:pages
```

或在仓库 Settings → Pages 将 Source 切换为 **GitHub Actions**，利用内置的 `.github/workflows/deploy-pages.yml` 实现推送 `main` 自动部署。
