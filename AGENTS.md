# AI Atlas 协作约定（AGENTS.md）

## 项目定位

**AI Atlas（AI 通识图谱）** 是纯静态、无后端依赖的 Vibe Coding 时代交互式 AI 素养通识地图（规划部署于 `https://vintlin.com/ai-atlas/`，仓库 `VintLin/ai-atlas`，主分支 `main`），与 [DevAtlas](https://vintlin.com/dev-atlas/) 构成姊妹系列。

## 目录结构

```text
├── public/
│   ├── favicon.svg         # vint-draw 细线图标
│   └── llms.txt            # 面向 AI Agent 的整站结构索引
├── src/
│   ├── components/
│   │   ├── labs/           # 8 个专属 vint-draw 风格交互式 SVG 微实验（Lab00 ~ Lab07）
│   │   ├── TopBar.tsx      # 极简顶栏（vintlin.com / AI Atlas、DevAtlas、GitHub、明暗主题切换）
│   │   ├── FilterBar.tsx   # 单卡片检索、3 阶段筛选与学习进度条
│   │   ├── ModuleCard.tsx  # 对称细线模块卡片（预览动态微图 + 完成状态 + 优先级标签）
│   │   └── ModuleModal.tsx # Base UI 无障碍详情弹窗（交互实验、概念层级、生活类比、避坑清单、可复制提示词）
│   ├── data/
│   │   ├── phases.ts       # 3 大进阶阶段元数据
│   │   └── modules.ts      # 8 大模块完整结构化数据
│   ├── lib/                # 筛选检索、本地学习进度持久化、URL hash/query 同步
│   ├── types/atlas.ts      # TypeScript 领域类型契约
│   ├── App.tsx             # 主页面状态编排
│   └── index.css           # vint-ui-design 与 vint-draw 双主题令牌及动效原语
└── tests/                  # Vitest 数据完整性、筛选/搜索与微交互测试
```

## 部署至 `vintlin.com/ai-atlas/` 说明

`vintlin.com` 绑定在 `VintLin/vintlin.github.io` 根站（GitHub Pages Apex 自定义域名）。按 GitHub Pages 规则，同一账号下任意开启 Pages 的仓库 `VintLin/ai-atlas` 会自动挂载至 `https://vintlin.com/ai-atlas/`：

1. 本项目已在 `vite.config.ts` 预设 `base: "/ai-atlas/"`。
2. 在 GitHub 新建公开仓库 `VintLin/ai-atlas` 并关联 `origin`。
3. 方式一（本地一键发布，与 DevAtlas 一致）：运行 `npm run deploy:pages` 推送 `dist/` 至 `gh-pages` 分支，并在仓库 Settings → Pages 选择 `Deploy from a branch: gh-pages / (root)`。
4. 方式二（自动部署）：已内置 `.github/workflows/deploy-pages.yml`，若在仓库 Settings → Pages 选择 `GitHub Actions`，每次推送 `main` 即自动构建并发布到 `https://vintlin.com/ai-atlas/`。

## 改动约束

1. 严格遵守 `vint-ui-design` 与 `vint-draw`：浅色优先、明暗双主题自适应、字重仅限 `400` / `500`、响应 `prefers-reduced-motion`。
2. 保留 `base: "/ai-atlas/"`，同步维护 `public/llms.txt`。
3. 交付前必跑全量验证：`npm run check && npm test && npm run build`。
