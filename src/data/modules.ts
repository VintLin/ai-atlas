import type { AtlasModule } from "../types/atlas";

export const MODULES: AtlasModule[] = [
  {
    id: "day-1-with-ai",
    index: "00",
    phaseId: "phase-1",
    accent: "blue",
    title: "如果我第一天使用 AI 我会",
    englishTitle: "Day 1 with AI",
    tagline: "不讲虚概念：直接照抄真实在用的 Mac 常用软件、基础命令、首批 Skill 与避坑清单",
    readTime: "6 min",
    labTitle: "Day 1 起步配置清单生成器",
    labHint: "按系统与目标勾选，一键复制专属的软件安装与第一步任务清单",
    analogy: {
      headline: "搬进新厨房的第一天",
      detail:
        "新手最容易犯的错，是还没炒第一盘菜就先买齐 20 种网红小家电（订阅一堆 AI、收藏几百个导航站）。第一天真正需要的只有：1 个主力对话 AI（炒菜锅）+ 几个趁手的效率软件（好刀和砧板）+ 2 个高频 Skill（常用菜谱），先做出第一件能用的小东西。"
    },
    appShowcase: [
      {
        name: "ChatGPT",
        category: "主力对话 AI",
        priority: "P0",
        icon: "./app-icons/chatgpt.png",
        oneLiner: "日常问答、查资料、写文案和语音聊天的通用主力入口。",
        whyUse: "先挑 1 个第一梯队模型连续用满 7 天，比同时注册 10 个账号浅尝辄止强十倍。",
        url: "https://chatgpt.com/"
      },
      {
        name: "Claude Code / Codex",
        category: "本地干活 Agent",
        priority: "P0",
        monogram: ">_",
        oneLiner: "直接进你电脑文件夹读文档、改代码、跑命令的终端级 Agent。",
        whyUse: "从“网页聊天”跨入“AI 真正替你干活”的分水岭，Vibe Coding 主力。",
        installCmd: "curl -fsSL https://claude.ai/install.sh | bash",
        url: "https://claude.ai/code"
      },
      {
        name: "Antigravity",
        category: "多 Agent 工作台",
        priority: "P1",
        icon: "./app-icons/antigravity.png",
        oneLiner: "桌面级 Agent 协作环境，支持子智能体并行调研、写代码与验收。",
        whyUse: "适合需要多步骤规划、看文件改代码、可视化审阅结果的复杂项目。",
        url: "https://antigravity.google/"
      },
      {
        name: "Ghostty",
        category: "现代终端",
        priority: "P0",
        icon: "./app-icons/ghostty.png",
        oneLiner: "开源、原生界面、GPU 加速的极速终端，替代系统默认黑框。",
        whyUse: "运行 Claude Code / Codex / npm / git 时启动飞快、字迹清晰、分屏顺手。",
        installCmd: "brew install --cask ghostty",
        url: "https://ghostty.org/"
      },
      {
        name: "Raycast",
        category: "Mac 效率启动器",
        priority: "P0",
        icon: "./app-icons/raycast.png",
        oneLiner: "一个快捷键替代 Spotlight：搜应用、剪贴板历史、窗口分屏与快捷指令。",
        whyUse: "写提示词和调试代码时，剪贴板历史（找回 10 分钟前复制的报错）每天省无数次重复操作。",
        installCmd: "brew install --cask raycast",
        url: "https://www.raycast.com/"
      },
      {
        name: "Xnip",
        category: "截图与贴图",
        priority: "P0",
        icon: "./app-icons/xnip.png",
        oneLiner: "macOS 轻量免费的截图、滚动长截图、箭头标注与悬浮贴图工具。",
        whyUse: "遇到界面排版不对或网页报错，截一张图直接 Ctrl/Cmd+V 甩给 AI，比打字解释快 5 倍。",
        url: "https://xnipapp.com/"
      },
      {
        name: "Obsidian",
        category: "Markdown 知识库",
        priority: "P1",
        icon: "./app-icons/obsidian.png",
        oneLiner: "本地纯文本 Markdown 双链笔记，文件永远存在你自己的硬盘文件夹里。",
        whyUse: "因为全是 .md 纯文本，本地 AI Agent 可以直接读取你的笔记做整理和检索。",
        installCmd: "brew install --cask obsidian",
        url: "https://obsidian.md/"
      },
      {
        name: "Typora",
        category: "极简 Markdown 写作",
        priority: "P1",
        icon: "./app-icons/typora.png",
        oneLiner: "所见即所得的极简 Markdown 编辑器，写完直接看到排版效果。",
        whyUse: "想专注写一篇长文、审阅 AI 生成的 Markdown 报告时，阅读和编辑体验最舒服。",
        url: "https://typora.io/"
      },
      {
        name: "Skill Flow",
        category: "Skill 统一管理",
        priority: "P1",
        icon: "./app-icons/skillflow.png",
        oneLiner: "一站式搜索、分组管理并跨 30+ 编码 Agent 同步 Skill 的桌面与 CLI 工具。",
        whyUse: "不用到处手动复制粘贴 SKILL.md，一次勾选即可同步部署到 Claude Code / Codex / Cursor 等工具。",
        installCmd: "npm install -g skill-flow",
        url: "https://github.com/VintLin/skill-flow"
      },
      {
        name: "UGit",
        category: "可视化 Git 客户端",
        priority: "P1",
        icon: "./app-icons/ugit.png",
        oneLiner: "腾讯出品的图形化 Git 客户端，点点鼠标就能看清改动差异、提交存档与分支。",
        whyUse: "新手不用死背 git 命令行，AI 改完代码后在 UGit 里一眼看清它到底动了哪几行。",
        url: "https://ugit.qq.com/"
      }
    ],
    comparisonTable: {
      title: "第一天电脑必做 4 件基础配置（照着做就行）",
      headers: ["步骤", "具体做什么", "为什么要做（踩坑预防）"],
      rows: [
        [
          "1. 显示后缀名",
          "访达 → 设置 → 高级 → 勾选“显示所有文件扩展名”",
          "分清 README.md、index.html、package.json，不再把文件看混"
        ],
        [
          "2. 建纯英文目录",
          "在用户目录建 ~/Workspace 或 ~/code",
          "避开中文路径、空格和 iCloud 桌面同步导致的脚本报错"
        ],
        [
          "3. 装基础三件套",
          "装 Homebrew → 执行 brew install node git gh",
          "有了 Node、Git、GitHub CLI，AI 写完网页就能直接在你电脑跑起来"
        ],
        [
          "4. 首批装 2–3 个 Skill",
          "按需装：humanizer-zh（去 AI 腔）、grill-me（需求访谈）、find-skills（找技能）",
          "遵循“重复做 3 次再装 Skill”，切忌一口气塞 50 个未知来源技能"
        ]
      ]
    },
    conceptTiers: [
      {
        level: "L1",
        title: "先调好心态：把 AI 当“手脚极快的新实习生”",
        priority: "P0",
        items: [
          {
            term: "别当搜索引擎用",
            summary: "不要只丢 3 个关键词；像给同事派活一样说清：背景、目标、给谁看、不要什么。"
          },
          {
            term: "先让它反问你",
            summary: "任务稍微复杂时，加上一句“动手前先问我 3 个澄清问题”，能省掉 80% 返工。"
          }
        ]
      },
      {
        level: "L2",
        title: "软件安装顺序：先少后多",
        priority: "P0",
        items: [
          {
            term: "第一周只装 P0",
            summary: "1 个主力聊天 AI + Xnip 截图 + Raycast；要动手做网页再加 Ghostty + Claude Code / Codex。"
          },
          {
            term: "第二周补齐 P1",
            summary: "用 Obsidian/Typora 管纯文本笔记，用 UGit 看代码改动，用 Skill Flow 管常用技能包。"
          }
        ]
      },
      {
        level: "L3",
        title: "每天立竿见影的 3 个小技巧",
        priority: "P1",
        items: [
          {
            term: "报错直接截图或整段粘贴",
            summary: "不用自己猜英文报错什么意思，整段复制或用 Xnip 截图直接丢给 AI 翻译并给修复命令。"
          },
          {
            term: "聊偏 3 轮就重开窗口",
            summary: "同一条对话越改越歪时，让它总结当前进度，复制后新开一个干净窗口继续。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "软件贪多",
        priority: "P0",
        pitfall: "同时充 5 个 AI 会员、装 20 个插件，结果每个都只用来问“今天吃什么”。",
        solution: "固定 1 个主力模型连续深用 7 天，真正解决你手头的 3 个实际工作任务。"
      },
      {
        dimension: "中文与桌面路径",
        priority: "P0",
        pitfall: "把项目文件夹建在“桌面/新建文件夹(2)”里，终端命令动不动报找不到路径。",
        solution: "统一放到英文短目录（如 ~/code/my-app），并开启系统显示文件扩展名。"
      },
      {
        dimension: "乱装 Skill",
        priority: "P1",
        pitfall: "看到榜单就一口气装几十个 Skill，既占上下文又可能带进陌生脚本。",
        solution: "一个流程手动做过 3 次以上再装对应 Skill，并用 Skill Flow 随时开关管理。"
      }
    ],
    prompts: [
      {
        title: "先对齐再动手的万能开场白",
        scenario: "任何稍复杂任务，避免 AI 自己瞎猜",
        prompt:
          "我想完成 [一句话描述任务]。在你直接给答案之前，请先向我提 3 个最关键的澄清问题（例如受众、风格、约束条件），等我回答后再开始输出。"
      },
      {
        title: "电脑报错翻译官",
        scenario: "终端或软件出现英文报错看不懂",
        prompt:
          "我在按教程配置电脑环境时遇到下面这段报错（附截图/日志）。请用大白话告诉我：1）到底哪里卡住了；2）我下一步只需要复制执行的 1 条最安全命令是什么；3）执行后看到什么算成功。"
      }
    ],
    references: [
      {
        title: "One Useful Thing — Ethan Mollick 实用 AI 指南",
        url: "https://www.oneusefulthing.org/",
        note: "去焦虑的 Day 1 心智模型与周期性更新指南"
      },
      {
        title: "Skill Flow — 多 Agent Skill 编排管理工具",
        url: "https://github.com/VintLin/skill-flow",
        note: "把散落各处的 Agent Skill 整合为有序工作流"
      }
    ],
    keywords: [
      "day1",
      "第一天",
      "软件",
      "ghostty",
      "raycast",
      "obsidian",
      "typora",
      "xnip",
      "ugit",
      "skill flow",
      "claude code",
      "codex",
      "配置",
      "避坑"
    ]
  },
  {
    id: "ai-concepts",
    index: "01",
    phaseId: "phase-1",
    accent: "blue",
    title: "AI 名词概念",
    englishTitle: "AI Core Concepts",
    tagline: "把 AGENTS.md、Skill、MCP、CLI、Token、Context Window 与 SubAgent 一次讲透，不再被热词绕晕",
    readTime: "8 min",
    labTitle: "上下文窗口模拟 + AGENTS.md / Skill / Harness 图解",
    labHint: "动手模拟旧记忆滑出窗口，并切换查看 AGENTS.md、Skill 与三层演进结构",
    analogy: {
      headline: "闭卷考的博学实习生",
      detail:
        "大模型每次回复都是一次“重新闭卷”，桌面那张有限大小的草稿纸就是 Context Window；单次口头交代叫 Prompt；贴在工位墙上每次必读的团队规矩是 AGENTS.md；抽屉里按需翻阅的标准作业手册是 Agent Skill；让他连外部软件的插头是 MCP/CLI；分出去单独干杂活的分身是 SubAgent。"
    },
    featuredConcepts: [
      {
        name: "AGENTS.md",
        badge: "项目说明书 · 必懂",
        priority: "P0",
        plainMeaning:
          "放在项目文件夹根目录的一份纯文本说明文件（在 Claude Code 里也常见为 CLAUDE.md）。每次你在这个文件夹里新开对话，AI 都会自动先读它，不用你每回重新交代项目规矩。",
        whenToUse:
          "只要一个文件夹你要长期用 AI 维护，就在根目录放一份 1 页纸以内的 AGENTS.md，写清目录结构、禁止操作和验证命令。",
        exampleCode: `# AGENTS.md（放在项目根目录）
## 项目说明
- 纯静态网站，部署路径 /ai-atlas/
## 铁律
- 严禁读取 .env 或私人目录
- 改完代码必须跑 npm run check && npm test`
      },
      {
        name: "Agent Skill（技能包）",
        badge: "可复用 SOP · 必懂",
        priority: "P0",
        plainMeaning:
          "把你重复做过 3 次以上的固定流程，写成一个带 SKILL.md（和可选脚本/参考资料）的文件夹。平时 AI 只看一句简介不占窗口，命中需求时才翻开正文照步骤干活。",
        whenToUse:
          "比如“去 AI 腔润色文章”“按固定模板整理会议纪要”“画统一风格的 SVG 图解”——装成 Skill 后，下次一句话就能稳定复现。",
        exampleCode: `skills/humanizer-zh/
├── SKILL.md        # 名称 + 触发简介 + 具体执行步骤
├── references/     # 按需查阅的范例或规范
└── scripts/        # 可选：直接调用的辅助脚本`
      },
      {
        name: "Context Window（上下文窗口）",
        badge: "单次记忆上限 · 必懂",
        priority: "P0",
        plainMeaning:
          "大模型本身没有永久记忆。你每发一句新消息，软件其实都会把系统规则 + 历史聊天 + 附件打包重发给它；单次能装下的最大 Token 容量就是上下文窗口。",
        whenToUse:
          "对话太长发现 AI 开始“健忘”或胡说，就是窗口快满了——立刻总结结论并新开窗口。"
      },
      {
        name: "MCP vs CLI（动手的两条路）",
        badge: "连接工具",
        priority: "P1",
        plainMeaning:
          "MCP 是给外部软件定的统一标准插头（工具主动报家门，权限可控）；CLI 是直接让本地 AI 在终端里敲命令行（更省上下文、速度更快）。",
        whenToUse:
          "个人本地电脑干活优先用 CLI（轻便快）；团队共享或需要严格权限管控的外部服务用 MCP。"
      },
      {
        name: "SubAgent & Eval（分身与独立验收）",
        badge: "防污染防自评",
        priority: "P1",
        plainMeaning:
          "SubAgent 是单独开一个临时窗口替你干脏活累活（比如查 50 个文件）的分身，干完只把简短结论带回主窗口；Eval 是把“干活的人”和“打分验收的人”拆开。",
        whenToUse:
          "需要翻大量资料或代码交付前，派独立 SubAgent 去查和审，避免主对话窗口被垃圾过程塞爆。"
      },
      {
        name: "Harness Engineering",
        badge: "外围控制系统",
        priority: "P2",
        plainMeaning:
          "社区常用公式：Agent = Model（大模型）+ Harness（外围系统）。把 AGENTS.md、Skill、CLI/MCP、Worktree 隔离、Hook 强校验和 Sandbox 沙盒组在一起，让模型稳稳交卷。",
        whenToUse:
          "当你发现换更贵的模型还是不稳定时，通常不是模型笨，而是外围规则、工具与验收没搭好。"
      }
    ],
    comparisonTable: {
      title: "一张表彻底分清 5 个最容易混的词",
      headers: ["概念", "大白话本质", "什么时候加载", "典型例子"],
      rows: [
        ["Prompt", "这一次临时交代的话", "仅当前这一次对话", "“帮我把这段话改成 3 点总结”"],
        ["AGENTS.md", "贴在项目墙上的长期硬规矩", "每次进该文件夹自动必读", "目录说明、禁止改哪些文件、测试命令"],
        ["Agent Skill", "抽屉里的标准操作手册", "平时只看目录，命中才翻开", "去 AI 腔润色、生成信息图、代码评审"],
        ["MCP / CLI", "让 AI 能操作外部软件的手脚", "需要查数据或改本地文件时调用", "读日历、查数据库、跑 git/npm 命令"],
        ["SubAgent", "带独立草稿纸的分身助手", "遇到耗时、过程杂的子任务时派出", "排查 50 个文件、独立代码验收"]
      ]
    },
    conceptTiers: [
      {
        level: "L1",
        title: "模型本体：怎么说话与计费",
        priority: "P0",
        items: [
          {
            term: "LLM & Token",
            summary: "本质是按概率预测下一个词片段；Tokenizer 把文字切成 Token 编号并按 Token 计费。"
          },
          {
            term: "Temperature & 幻觉",
            summary: "温度控制创意随机度；模型本质在续写概率最高的话，遇到没学过的事实可能一本正经编造。"
          }
        ]
      },
      {
        level: "L2",
        title: "让回答更准的 3 个办法",
        priority: "P1",
        items: [
          {
            term: "Prompt → RAG → 微调",
            summary: "先说清楚（成本最低）→ 需要查最新/私有资料用 RAG（现翻资料库）→ 极少数改文风才考虑微调。"
          },
          {
            term: "Computer Use（电脑操控）",
            summary: "老软件没接口也没命令行时，AI 通过不断截图看屏、模拟鼠标点击键盘输入来硬干。"
          }
        ]
      },
      {
        level: "L3",
        title: "三层演进全景",
        priority: "P2",
        items: [
          {
            term: "Prompt → Context → Harness",
            summary: "从“怎么把一句问对”，演进到“怎么把上下文喂对”，再到“怎么给模型搭好规则、隔离与验收护栏”。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "把 AGENTS.md 写成万字长文",
        priority: "P0",
        pitfall: "把所有历史文档全塞进 AGENTS.md，结果每次新开对话还没干活窗口就被吃掉一大半。",
        solution: "AGENTS.md 保持在 1 页纸以内，只写核心规则和子文档路径，让 AI 按需去翻详细文档。"
      },
      {
        dimension: "混用 Skill 与 MCP",
        priority: "P0",
        pitfall: "以为装了 MCP 就不用写流程，或者以为 Skill 本身能直接联网查私有系统。",
        solution: "Skill 教 AI“按什么步骤把事做好”，MCP/CLI 给 AI“操作软件和数据的权限”，两者常配合用。"
      },
      {
        dimension: "动不动想做微调",
        priority: "P1",
        pitfall: "回答不够专业就以为必须自己训练/微调大模型。",
        solution: "95% 的个人和团队场景用好 Prompt + AGENTS.md + Skill + RAG 就绰绰有余。"
      }
    ],
    prompts: [
      {
        title: "帮我为当前项目写一份精简 AGENTS.md",
        scenario: "每次新开对话都要重复叮嘱项目规矩",
        prompt:
          "请扫描当前文件夹的目录结构和 README，帮我起草一份不超过 40 行的 AGENTS.md：包含项目定位、关键目录说明、必须遵守的 3 条禁止项，以及改完代码后的验证命令。"
      },
      {
        title: "把我的重复流程封装成 Skill",
        scenario: "同一件事已经让 AI 做了 3 次以上",
        prompt:
          "我经常需要让你按固定流程做 [描述重复任务，如：整理会议纪要并提取待办]。请帮我写成一份标准的 SKILL.md（包含清晰的 name、简短触发 description、输入要求、分步执行步骤和输出模板）。"
      }
    ],
    references: [
      {
        title: "一文理解各种 AI 名词（上篇 · vintlin.com）",
        url: "https://vintlin.com/posts/a-brief-explanation-of-various-ai-terms/",
        note: "详解 LLM、Token、Context Window、RAG、微调、Function Calling、MCP 与 Agent"
      },
      {
        title: "一文理解各种 AI 名词（续 · vintlin.com）",
        url: "https://vintlin.com/posts/a-brief-explanation-of-various-ai-terms-2/",
        note: "详解 CLI、Agent Skill、Computer Use、AGENTS.md、SubAgent、Harness Engineering 与 Eval"
      }
    ],
    keywords: [
      "agents.md",
      "claude.md",
      "skill",
      "agent skill",
      "skill.md",
      "llm",
      "token",
      "tokenizer",
      "context",
      "rag",
      "mcp",
      "cli",
      "agent",
      "harness",
      "eval"
    ]
  },
  {
    id: "frontend-backend",
    index: "02",
    phaseId: "phase-2",
    accent: "emerald",
    title: "前后端组成",
    englishTitle: "Frontend & Backend",
    tagline: "用最直白的餐厅类比与真实文件名，看懂 HTML/CSS/JS、后端代码、数据库与静态资源怎么配合",
    readTime: "5 min",
    labTitle: "网页拆壳透视器 + 请求追踪动画",
    labHint: "关掉 CSS 看素颜骨架、关掉 JS 看失灵按钮，点击下单观察一次完整数据往返",
    analogy: {
      headline: "一家餐厅的大堂与后厨",
      detail:
        "前端是你坐在大堂里能看到、能点到的一切：桌椅摆放是 HTML，装修灯光是 CSS，过来记单的服务员是 JS。后端是后厨：按菜谱炒菜的厨师是后端代码，记着库存和会员余额的账本是数据库，放饮料和餐具的储藏室是静态资源；顾客不能直接进后厨，必须通过传菜口（API）沟通。"
    },
    comparisonTable: {
      title: "打开项目文件夹时，你真正会看到的 6 样东西",
      headers: ["归属", "常见文件/形态", "一句话作用"],
      rows: [
        ["前端 · HTML", "index.html / JSX 标签", "决定页面上有什么：标题、段落、输入框、按钮"],
        ["前端 · CSS", "index.css / Tailwind", "决定好不好看：颜色、圆角、字号、深浅主题"],
        ["前端 · JS", "App.tsx / script.js", "决定点下去发生什么：弹窗、搜索筛选、发请求"],
        ["后端代码", "server.ts / api/*.ts", "藏在服务器里：查登录态、算业务逻辑、保护私密 Key"],
        ["数据库", "SQLite / Postgres", "持久化存账本：用户换手机登录后数据还在"],
        ["静态资源", "public/*.png / 字体 / 视频", "图片、图标、PDF 等大文件，直接发给浏览器显示"]
      ]
    },
    conceptTiers: [
      {
        level: "L1",
        title: "先判断：你的小项目到底需不需要后端？",
        priority: "P0",
        items: [
          {
            term: "纯静态前端（最推荐新手起步）",
            summary: "像本网站 AI Atlas 和 DevAtlas 一样，只有 HTML/CSS/JS + 浏览器 localStorage，零服务器费用，GitHub Pages 免费托管。"
          },
          {
            term: "什么时候必须加后端",
            summary: "只有当你需要“账号登录、多台设备同步数据、收款、或隐藏付费 API Key”时，才需要上后端和数据库。"
          }
        ]
      },
      {
        level: "L2",
        title: "前后端怎么说话：API 与 JSON",
        priority: "P1",
        items: [
          {
            term: "一次点击的幕后",
            summary: "你在网页点“保存” → 前端把数据打包成 JSON 发给后端 API → 后端写进数据库并回复“保存成功” → 前端刷新画面。"
          }
        ]
      },
      {
        level: "L3",
        title: "为什么绝不能把密码写进前端",
        priority: "P0",
        items: [
          {
            term: "浏览器里没有秘密",
            summary: "前端代码会完整下载到每个访客的电脑上（按 F12 就能看到），所以任何私密 API Key 只能放后端。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "小工具硬上全栈",
        priority: "P0",
        pitfall: "只想做一个倒计时、待办或个人主页，却让 AI 搭了数据库和登录接口，结果根本部署不上去。",
        solution: "明确告诉 AI：“做成纯静态前端，数据存浏览器 localStorage，不建后端。”"
      },
      {
        dimension: "前端泄露 API Key",
        priority: "P0",
        pitfall: "把自己的大模型 API Key 直接贴进网页 JS 文件并推上公网。",
        solution: "几分钟就会被爬虫扫走刷爆账单！需要调付费 API 时必须走后端转发或让用户在本地填入自己的 Key。"
      },
      {
        dimension: "报修说错层",
        priority: "P1",
        pitfall: "点按钮没反应（JS 问题），却跟 AI 说“这个按钮样式坏了（CSS）”。",
        solution: "直接说清现象：“文字颜色不对（样式）”还是“点下去没弹窗（交互）”。"
      }
    ],
    prompts: [
      {
        title: "立项前 10 秒判断要不要后端",
        scenario: "拿不准该做纯静态还是全栈",
        prompt:
          "我想做一个 [描述你的小网站想法]。请帮我判断：用“纯静态前端（无后端、存浏览器本地）”能不能满足？如果必须加后端或数据库，请说明具体哪一个功能离不开后端，并给出最省钱的方案。"
      },
      {
        title: "定点修前端不乱改其他代码",
        scenario: "网页某个局部出问题",
        prompt:
          "这个页面的 [布局位置(HTML) / 外观样式(CSS) / 点击交互(JS)] 出问题了：我预期 [预期效果]，实际 [实际现象]。请只改对应部分，不要动已经正常的页面。"
      }
    ],
    references: [
      {
        title: "MDN — How the Web Works",
        url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works",
        note: "最权威清晰的浏览器与服务器交互入门图解"
      }
    ],
    keywords: ["html", "css", "js", "javascript", "前端", "后端", "数据库", "api", "静态站"]
  },
  {
    id: "ip-and-port",
    index: "03",
    phaseId: "phase-2",
    accent: "emerald",
    title: "IP 与端口",
    englishTitle: "IP Address & Ports",
    tagline: "用“小区楼栋 + 门牌号”彻底搞懂 localhost:5173 为何发给朋友打不开、端口冲突怎么解",
    readTime: "5 min",
    labTitle: "快递路由与敲门模拟器",
    labHint: "切换 3 个新手最高频场景，一眼看懂为什么发 localhost 链接给别人会打不开",
    analogy: {
      headline: "寄快递到一栋写字楼",
      detail:
        "域名（vintlin.com）是大厦简称，DNS 是查地址的导航；IP 地址是街道楼栋号；端口（:5173）是房间门牌号；而 localhost 的意思是“我家客厅”——你发“来我家客厅拿文件”给异地朋友，他只会走到他自己家客厅，当然看不到你电脑里的网页。"
    },
    comparisonTable: {
      title: "你每天会在浏览器地址栏看到的 4 种地址",
      headers: ["地址例子", "是什么意思", "谁能打开？"],
      rows: [
        ["http://localhost:5173", "你本机的 5173 号开发预览房间（等同 127.0.0.1:5173）", "只有你当前这台电脑"],
        ["http://192.168.1.10:5173", "你电脑在家里 Wi-Fi 里的局域网地址", "连同一个 Wi-Fi 的手机和电脑"],
        ["https://vintlin.com/ai-atlas/", "公网域名（DNS 解析到公网 IP，默认走 443 加密端口）", "全世界任何有网的设备"],
        ["报错 :::3000 in use", "你电脑的 3000 号房间里已经住着另一个程序了", "关掉旧程序，或换 3001 房间即可"]
      ]
    },
    conceptTiers: [
      {
        level: "L1",
        title: "记住 3 个词就够用了",
        priority: "P0",
        items: [
          {
            term: "IP（找哪台电脑）",
            summary: "网络世界里的楼栋号；域名（vintlin.com）只是给人记的别名，背后靠 DNS 翻译成 IP。"
          },
          {
            term: "端口 Port（找哪个程序）",
            summary: "一台电脑同时跑着网页、数据库、预览服务，靠端口号区分敲哪扇门（如 :5173、:3000、:443）。"
          }
        ]
      },
      {
        level: "L2",
        title: "怎么把本地网页发给别人看？",
        priority: "P0",
        items: [
          {
            term: "发公网链接，别发 localhost",
            summary: "纯静态网页一键发布到 GitHub Pages / Vercel / Cloudflare Pages，拿到真正的公网网址再分享。"
          }
        ]
      },
      {
        level: "L3",
        title: "常见 2 个报错秒解",
        priority: "P1",
        items: [
          {
            term: "EADDRINUSE（端口被占）",
            summary: "不是代码写坏了！只是上次的预览窗口没关，关掉旧终端或改端口就能启动。"
          },
          {
            term: "手机预览电脑网页",
            summary: "启动时加 --host（如 npm run dev -- --host），同 Wi-Fi 下手机输入电脑的 192.168.x.x:5173 即可看。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "微信发 localhost",
        priority: "P0",
        pitfall: "做完网页兴冲冲把 http://localhost:5173 发给朋友，朋友说“打不开啊”。",
        solution: "localhost 永远只指自己电脑；给别人看必须部署到公网（例如 GitHub Pages）。"
      },
      {
        dimension: "端口冲突误以为 Bug",
        priority: "P0",
        pitfall: "终端报 address already in use :::3000，让 AI 反复改业务代码越改越乱。",
        solution: "只是 3000 房间被占了，让 AI 帮你查占用进程关掉，或者直接换 3001 端口。"
      },
      {
        dimension: "把 192.168 当公网",
        priority: "P1",
        pitfall: "把家里 Wi-Fi 的 192.168.x.x 地址发给公司同事。",
        solution: "192.168 开头是局域网内网门牌，离开同一个路由器就访问不到。"
      }
    ],
    prompts: [
      {
        title: "一键解决端口被占用",
        scenario: "终端报 EADDRINUSE 启动不了",
        prompt:
          "我在运行项目时报错 address already in use（端口 [3000] 被占用），系统是 [macOS / Windows]。请告诉我怎么查是哪个程序占用了这个端口，并给我 1 条安全关闭它或换端口启动的命令。"
      },
      {
        title: "让手机预览电脑正在做的网页",
        scenario: "想拿自己手机检查页面排版",
        prompt:
          "我在本地用 [Vite / Next.js] 跑起了网页，地址是 localhost:5173。我和手机连着同一个 Wi-Fi，请告诉我怎么启动并查到本机局域网 IP，才能在手机浏览器里打开。"
      }
    ],
    references: [
      {
        title: "Cloudflare Learning — What is an IP Address?",
        url: "https://www.cloudflare.com/learning/network-layer/what-is-an-ip-address/",
        note: "浅显易懂的 IP、DNS 与端口基础科普"
      }
    ],
    keywords: ["ip", "port", "端口", "localhost", "127.0.0.1", "dns", "域名", "eaddrinuse"]
  },
  {
    id: "github",
    index: "04",
    phaseId: "phase-2",
    accent: "amber",
    title: "GitHub",
    englishTitle: "Git & GitHub",
    tagline: "不用背几十条命令：把 Git 当游戏存档时光机，让 AI 改崩页面也能 1 秒满血复活",
    readTime: "6 min",
    labTitle: "4 键极简 Git 时光机",
    labHint: "亲自点一遍：Commit 存档 → 开分支试错 → 故意改崩 → 一键回档复原",
    analogy: {
      headline: "单机游戏存档树 + Steam 云存档",
      detail:
        "彻底告别“最终版_v2_真的最终版.docx”。Git 是装在你电脑里的存档引擎：每改好一步按 Commit 存档，想冒险试新想法就开一个 Branch 平行宇宙，改崩了直接读档重来；GitHub 则是云端备份站和开源广场，还能用 GitHub Pages 免费把你的静态网页挂上网。"
    },
    comparisonTable: {
      title: "新手只要认识这 4 个动作（命令行或 UGit 点按钮都行）",
      headers: ["动作", "对应命令", "大白话什么时候用"],
      rows: [
        ["存档（Commit）", "git add -A && git commit -m '说明'", "每跑通一个小功能、以及让 AI 大改之前，立刻存一档"],
        ["开分支（Branch）", "git checkout -b feat/new-ui", "想做大改或大胆实验时，分出平行宇宙，不污染主线"],
        ["同步上云（Push）", "git push", "把本地存档推到 GitHub 云端，换电脑也不怕丢"],
        ["下载学习（Clone）", "git clone <仓库地址>", "把 GitHub 上别人开源的好项目完整下载到本地跑"]
      ]
    },
    conceptTiers: [
      {
        level: "L1",
        title: "先分清两个容易混的词",
        priority: "P0",
        items: [
          {
            term: "Git（本地时光机）",
            summary: "你电脑上的存档软件，断网也能照样 Commit 和回档；怕敲命令可以直接装 UGit 点鼠标。"
          },
          {
            term: "GitHub（云端托管 + 开源社区）",
            summary: "存放 Git 仓库的网站，用来云端备份、团队协作，还能免费托管静态网站（GitHub Pages）。"
          }
        ]
      },
      {
        level: "L2",
        title: "Vibe Coding 最重要的保命习惯",
        priority: "P0",
        items: [
          {
            term: "大改前先 Commit",
            summary: "AI 有时会一口气改 8 个文件把原本好的界面弄崩；只要提前 Commit 过，一句“帮我回滚到上一个 commit”就能 1 秒复原。"
          }
        ]
      },
      {
        level: "L3",
        title: "免费部署到自己域名（如 vintlin.com/ai-atlas/）",
        priority: "P1",
        items: [
          {
            term: "GitHub Pages 子路径机制",
            summary: "只要主站绑定了自定义域名，同账号下任意公开仓库开启 GitHub Pages，就会自动挂载到 你的域名/仓库名/。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "从不存档",
        priority: "P0",
        pitfall: "连续让 AI 改了 15 轮从不 Commit，改崩后发现 Ctrl+Z 已经退不回去了。",
        solution: "每次浏览器验证没问题就立刻 Commit 一次，养成打游戏过关就存档的肌肉记忆。"
      },
      {
        dimension: "误传隐私与密钥",
        priority: "P0",
        pitfall: "把 .env 密钥文件或私人证件目录一起推上了公开仓库。",
        solution: "推上 GitHub 前务必确认 .gitignore 已排除 .env 和 node_modules，绝不把密码写进代码。"
      },
      {
        dimension: "当网盘传大视频",
        priority: "P1",
        pitfall: "往 Git 仓库里直接塞几百 MB 的视频和安装包，导致推送卡死。",
        solution: "Git 只适合管纯文本代码与文档，大文件放到对象存储或 GitHub Releases。"
      }
    ],
    prompts: [
      {
        title: "让 AI 动手前先帮你安全存档",
        scenario: "准备做较大改动之前",
        prompt:
          "在你开始修改 [某个功能] 之前，请先帮我检查当前 git status。如果有未保存的改动，请用清晰的中文写一条 commit message 帮我提交一次本地存档；确认仓库干净后再开一个新分支来做这次实验。"
      },
      {
        title: "首次推送公开仓库防泄露体检",
        scenario: "第一次把本地项目推上 GitHub",
        prompt:
          "我准备把这个项目第一次推送到 GitHub 公开仓库。请先帮我检查 .gitignore 是否已经排除 node_modules、.env 和系统临时文件，并扫描仓库里有没有不小心写死的 API Key 或私人信息。"
      }
    ],
    references: [
      {
        title: "Learn Git Branching — 互动通关学 Git",
        url: "https://learngitbranching.js.org/?locale=zh_CN",
        note: "口碑第一的 Git 分支可视化交互沙盒"
      },
      {
        title: "UGit — 图形化 Git 客户端",
        url: "https://ugit.qq.com/",
        note: "不想背命令行时最好上手的可视化 Git 工具"
      }
    ],
    keywords: ["git", "github", "commit", "branch", "pr", "clone", "fork", "pages", "ugit", "回滚"]
  },
  {
    id: "markdown-vs-docs",
    index: "05",
    phaseId: "phase-2",
    accent: "amber",
    title: "Markdown vs docs",
    englishTitle: "Markdown vs Rich Docs",
    tagline: "为什么记 5 个符号就能写 Markdown，而且 AI、Git、Obsidian 全都偏爱纯文本 .md 而不是 Word",
    readTime: "4 min",
    labTitle: "同文双栏 X 光透视对比器",
    labHint: "切换看同一份文档的 Markdown 源码与 Word 底层 XML，直观感受 5 倍 Token 差距",
    analogy: {
      headline: "清爽的菜谱清单 vs 已经摆盘精修的成品菜",
      detail:
        "Markdown 像一张干净的配料表和步骤单（内容和样式分开），人能一眼看懂，AI 和 Git 也能零阻力直接读写，还能随时换盘子（换排版主题）；Word (.docx) 像装盘精修好的成品菜，发给领导打印盖章很好看，但底层塞满了几百行描述字号行距的 XML 外壳。"
    },
    comparisonTable: {
      title: "日常 90% 场景只需要记住这 5 个符号",
      headers: ["你想表达什么", "Markdown 怎么写", "实际渲染效果"],
      rows: [
        ["标题层级", "# 一级标题 / ## 二级标题", "清晰的大标题和小标题"],
        ["加粗重点", "**重点内容**", "重点内容（加粗高亮）"],
        ["无序清单", "- 第一项（横杠加空格）", "• 第一项"],
        ["网页链接", "[AI Atlas](https://vintlin.com/ai-atlas/)", "可点击的文字超链接"],
        ["代码或提示词框", "上下各放三个反引号 ```", "独立等宽字体代码块，方便一键复制"]
      ]
    },
    conceptTiers: [
      {
        level: "L1",
        title: "为什么 AI 时代 Markdown 成了通用母语",
        priority: "P0",
        items: [
          {
            term: "极省 Token、不分散 AI 注意力",
            summary: "同样一页内容，Markdown 几乎没有隐藏格式代码，喂给 AI 更省钱、提取重点更准。"
          },
          {
            term: "所有 AI 规范文件全是 .md",
            summary: "README.md、AGENTS.md、SKILL.md、Obsidian 笔记全都是 Markdown，学会它就打通了整套工作流。"
          }
        ]
      },
      {
        level: "L2",
        title: "什么时候继续用 Word / Google Docs",
        priority: "P1",
        items: [
          {
            term: "别一刀切",
            summary: "正式红头文件、合同盖章、需要多人逐字修订批注（Track Changes）或严格打印版式时，依然用 Word / WPS / Docs。"
          }
        ]
      },
      {
        level: "L3",
        title: "推荐搭配软件",
        priority: "P1",
        items: [
          {
            term: "Obsidian + Typora",
            summary: "平时在 Obsidian 里把所有 .md 笔记连成知识库，写单篇长文或导出 PDF 时用 Typora。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "怕背语法",
        priority: "P0",
        pitfall: "觉得 Markdown 是程序员专用语言，背不下来就不敢用。",
        solution: "只记上面 5 个符号就够用一辈子；甚至可以直接口语打字，让 AI 帮你转成规范 Markdown。"
      },
      {
        dimension: "直接喂复杂 Word 给 AI",
        priority: "P1",
        pitfall: "把满是合并单元格和截图的复杂 Word 直接丢给 AI 总结，经常漏行错位。",
        solution: "先转成干净的 Markdown 文本再喂给模型，分析准确度立竿见影提升。"
      },
      {
        dimension: "在 .md 里硬调字体颜色",
        priority: "P1",
        pitfall: "纠结怎么在 Markdown 里把某一行设成“微软雅黑 14 号居中红色”。",
        solution: "Markdown 只管内容结构，好不好看交给渲染主题（CSS）或导出工具统一处理。"
      }
    ],
    prompts: [
      {
        title: "凌乱笔记一键洗成干净 Markdown",
        scenario: "整理会议纪要、微信聊天或 Word 文本",
        prompt:
          "请把下面这段零散的会议记录/Word 复制文本，整理成结构清晰的 Markdown：用二级标题分模块、用无序列表列待办、把关键结论加粗，不要遗漏任何数字和人名。"
      },
      {
        title: "Markdown 转为正式 Word 汇报稿",
        scenario: "发给习惯看 Word 的同事或领导",
        prompt:
          "我需要把下面这份 Markdown 方案发给习惯看 Word 的同事。请保留核心逻辑，帮我调整为正式书面汇报口吻，并标出哪些地方适合转成表格或小标题，方便我粘贴到 Word 里定稿。"
      }
    ],
    references: [
      {
        title: "Markdown Guide — Basic Syntax",
        url: "https://www.markdownguide.org/basic-syntax/",
        note: "5 分钟速览最常用的 Markdown 基础语法"
      }
    ],
    keywords: ["markdown", "md", "docx", "word", "富文本", "xml", "obsidian", "typora", "token"]
  },
  {
    id: "vibe-coding-starter",
    index: "06",
    phaseId: "phase-3",
    accent: "violet",
    title: "Vibe Coding 起步",
    englishTitle: "Vibe Coding Starter",
    tagline: "不盲猜不返工：选对三层工具阶梯，用“1 页方案 + 视觉参考图 + 小步提交”做出第一个真实作品",
    readTime: "7 min",
    labTitle: "需求拆解 Prompt 组装器",
    labHint: "勾选 4 块约束积木，看 AI 的盲猜岔路如何被逐一消灭、一键复制高质量需求提示词",
    analogy: {
      headline: "请装修队翻新毛坯房",
      detail:
        "糟糕的 Vibe Coding 是只说一句“给我装好看点”，结果装出廉价霓虹样板间，返工越改越乱；高手的 Vibe Coding 是先画平面图（1 页 Spec）、贴 3 张参考图（视觉锚点）、贴好施工守则（AGENTS.md / Skill），再按“水电 → 泥瓦 → 软装”每步验收。"
    },
    comparisonTable: {
      title: "Vibe Coding 工具三层阶梯（按自己当前阶段选）",
      headers: ["阶段", "代表工具", "特点与最适合的场景"],
      rows: [
        ["L1 零配置网页端", "Lovable / Bolt.new / v0", "不用装环境，浏览器里说话 5 分钟出可点网页，最适合验证点子"],
        ["L2 桌面 AI IDE", "Cursor / Windsurf / Trae", "在本地文件夹里边看代码树边改，可视化强、方便单点微调"],
        ["L3 终端 / 桌面 Agent", "Claude Code / Codex / Antigravity", "联动命令行、Git、Skill 和多 Subagent，适合从零做出完整上线项目"]
      ]
    },
    conceptTiers: [
      {
        level: "L1",
        title: "视觉不翻车的秘诀：给参考站与截图",
        priority: "P0",
        items: [
          {
            term: "一张参考图胜过 500 字形容词",
            summary: "用 Xnip 截一张你喜欢的干净网站（如 shadcn/ui、Mobbin、Godly 或 DevAtlas）直接贴给 AI，告诉它照这个留白与细线克制感来做。"
          },
          {
            term: "明确写出“不要什么”",
            summary: "加上一句“浅色优先、禁止大面积紫蓝霓虹渐变和多余发光特效”，立刻摆脱廉价 AI 模板味。"
          }
        ]
      },
      {
        level: "L2",
        title: "黄金四步工作流（照着跑几乎不翻车）",
        priority: "P0",
        items: [
          {
            term: "① 砍需求 → ② 先出方案 → ③ 小步改 → ④ 验证存档",
            summary: "首版只保留 1 个核心页面 + 3 个核心功能；先让 AI 写方案确认再写代码；每加 1 个小功能就刷新测试并 Git Commit。"
          }
        ]
      },
      {
        level: "L3",
        title: "用 Skill 和 AGENTS.md 锁住品味",
        priority: "P1",
        items: [
          {
            term: "把踩过的坑写进 AGENTS.md",
            summary: "比如“禁止改 base 路径”“交付前必须跑 npm run check && npm test”，以后每次迭代 AI 都自动遵守。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "第一句就要做微信/淘宝",
        priority: "P0",
        pitfall: "一上来丢 20 个功能清单，AI 上下文直接爆炸，写出一堆点不动的半成品。",
        solution: "首版砍到“1 个页面 + 3 个必用功能 + 纯静态免后端”，先跑通上线再迭代。"
      },
      {
        dimension: "不给参考图纯文字形容",
        priority: "P0",
        pitfall: "只说“做得高级现代有科技感”，收获满屏暗黑发光紫蓝卡片。",
        solution: "贴参考站截图、指明组件库（shadcn/ui / Base UI / Lucide 图标）与禁止项。"
      },
      {
        dimension: "连提 5 轮修改不测试",
        priority: "P1",
        pitfall: "中间不看浏览器效果也不存档，最后满屏红字不知道哪一轮改坏的。",
        solution: "一次只提 1 个小改动 → 刷新浏览器实测 → 没问题立刻 Commit。"
      }
    ],
    prompts: [
      {
        title: "新项目“先对齐再编码”模板",
        scenario: "从零启动一个 Vibe Coding 小作品",
        prompt:
          "我想做一个 [一句话产品目标]，主要给 [目标人群] 使用。\n- 首版只做这 3 个核心功能：1）… 2）… 3）…（其他一律不做）\n- 技术约束：纯静态前端，数据存浏览器 localStorage，不建后端。\n- 视觉参考：浅色极简、细线卡片、留白充足，禁止大面积霓虹渐变和多余装饰。\n请先不要写代码，先给我一份 1 页以内的实现方案、页面结构和文件清单，我确认后再开始第一步。"
      },
      {
        title: "小步增量改动防改坏指令",
        scenario: "给已有页面加一个新功能",
        prompt:
          "现在只需新增 [具体小功能]，请仅修改相关文件，不要重构现有样式或数据结构。完成后告诉我怎么在浏览器里验证它确实生效了，以及如何确认没有破坏原有功能。"
      }
    ],
    references: [
      {
        title: "datawhalechina/easy-vibe — 零基础 Vibe Coding 教程",
        url: "https://github.com/datawhalechina/easy-vibe",
        note: "从零代码到全栈 AI 产品的系统中文开源教程"
      },
      {
        title: "DevAtlas — 软件工程核心原则动态图谱",
        url: "https://vintlin.com/dev-atlas/",
        note: "纯静态 React + vint-draw 细线图谱参考范例"
      }
    ],
    keywords: ["vibe coding", "cursor", "claude code", "lovable", "bolt", "prompt", "参考站", "skill"]
  },
  {
    id: "executor-reviewer-subagent",
    index: "07",
    phaseId: "phase-3",
    accent: "rose",
    title: "执行 & 审核 Subagent",
    englishTitle: "Executor & Reviewer Subagents",
    tagline: "不要让干活的 AI 自己给自己打分：学会“主控 + 执行分身 + 独立审核者”闭环，复杂任务不翻车",
    readTime: "6 min",
    labTitle: "上下文污染 vs Subagent 隔离对比演进图",
    labHint: "点击推进 10 步复杂任务，对比单窗口爆红漏检与双角色隔离抓出隐藏 Bug 的全过程",
    analogy: {
      headline: "杂志社的总编 + 记者 + 独立校对",
      detail:
        "主控 Agent 是总编，桌面上只放排期和大纲，不亲自去翻 200 页原始采访录音；执行 Subagent 是出去跑现场的记者，写完稿子只交成稿摘要；审核 Subagent 是独立校对员，不听记者“我写得多辛苦”的辩解，只拿验收清单冷酷挑错，不过关就打回重写。"
    },
    comparisonTable: {
      title: "什么时候直接主窗口干？什么时候用 Skill？什么时候派 Subagent？",
      headers: ["场景", "最佳做法", "原因"],
      rows: [
        ["改一行文案、修一个小样式", "直接在主窗口干", "最快最省 Token，杀鸡不用牛刀"],
        ["按固定风格润色文章、画统一图解", "调用 Agent Skill", "过程轻、需要结合当前聊天背景，按固定 SOP 输出"],
        ["翻 50 个文件排查 Bug / 深度全网调研", "派执行 Subagent", "过程信息量巨大，放独立窗口消化完只回传简短结论"],
        ["大功能写完准备上线前最后验收", "派独立审核 Subagent", "切断执行者的自我安慰盲区，只看原始需求和改动 diff 挑错"]
      ]
    },
    conceptTiers: [
      {
        level: "L1",
        title: "单窗口长任务翻车的 2 个元凶",
        priority: "P0",
        items: [
          {
            term: "上下文污染（越聊越笨）",
            summary: "搜文件、看报错日志的几万字全留在主窗口里，把最初定好的规则挤出注意力焦点。"
          },
          {
            term: "自评盲区（自己夸自己）",
            summary: "让刚写完代码的同一个对话给自己验收，它天然倾向于相信自己没错，极易漏掉边界问题。"
          }
        ]
      },
      {
        level: "L2",
        title: "哪怕没有高级工具，今天就能用的极简版",
        priority: "P0",
        items: [
          {
            term: "手动“双窗口验收法”",
            summary: "在窗口 A 让 AI 写完代码或方案后，**新开一个完全干净的窗口 B**，把“原始需求 + 最终结果”贴进去，让窗口 B 扮演挑刺审核员逐项打分——立刻见效。"
          }
        ]
      },
      {
        level: "L3",
        title: "派活不跑偏的 4 要素（写给 Subagent 看）",
        priority: "P1",
        items: [
          {
            term: "目标 + 允许改动范围 + 禁止项 + 验收标准",
            summary: "记住 Subagent 看不到主对话的潜台词，把这 4 条写明白，交付质量立刻翻倍。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "给 Subagent 下模糊指令",
        priority: "P0",
        pitfall: "只说“去帮我看看这个项目顺便优化一下”，结果它把不该改的文件全重构了。",
        solution: "派活写死边界：“只允许改 src/data/modules.ts，禁止动样式，改完跑通测试只返回摘要。”"
      },
      {
        dimension: "审核只问“好不好”",
        priority: "P0",
        pitfall: "对审核 Agent 说“帮我看看写得怎么样”，收获一段毫无营养的礼貌夸奖。",
        solution: "给可判定的硬性清单（如：有没有漏掉 AGENTS.md 解释？暗黑模式看不看得清？构建有没有报错？）。"
      },
      {
        dimension: "芝麻小事过度编排",
        priority: "P1",
        pitfall: "改个按钮文字也拉 3 个 Subagent 开会。",
        solution: "轻量小改动主窗口 10 秒搞定；长调研、大重构和上线前验收再上 Subagent。"
      }
    ],
    prompts: [
      {
        title: "标准执行 Subagent 派活模板",
        scenario: "委派独立调研或功能开发子任务",
        prompt:
          "请启动一个独立的执行子任务（或在新窗口执行）：\n- 目标：[一句话说清要完成什么]\n- 允许改动范围：仅限 [目录/文件列表]，不要动其他文件。\n- 完成标准：运行 [验证命令/检查项] 全部通过。\n- 返回格式：只返回修改文件列表、核心改动摘要和验证结果，不要贴冗长过程日志。"
      },
      {
        title: "冷酷独立审核者（Eval）模板",
        scenario: "交付前新开干净窗口或派审核 Subagent 把关",
        prompt:
          "请以独立审核员身份审查下面这份改动（附原始需求 + 改动内容）。不要假设它是对的，请严格按以下 4 项逐条核查：1）是否完整满足原始需求无遗漏；2）有没有引入边界 Bug 或破坏已有功能；3）表述是否过于抽象或违背规范；4）给出明确的“通过 / 打回修改”结论，并列出必须修改的具体清单。"
      }
    ],
    references: [
      {
        title: "Anthropic Courses — Prompt & Eval 实践",
        url: "https://github.com/anthropics/courses",
        note: "面向构建者的任务拆解与自动化 Eval 验收方法论"
      },
      {
        title: "一文理解各种 AI 名词（续）：SubAgent 与 Eval 章节",
        url: "https://vintlin.com/posts/a-brief-explanation-of-various-ai-terms-2/",
        note: "结合日常工作文件夹场景拆解 SubAgent 隔离与 Eval 闭环"
      }
    ],
    keywords: ["subagent", "eval", "审核", "执行", "上下文污染", "隔离", "worktree", "多agent"]
  }
];

export const MODULE_MAP: Record<string, AtlasModule> = MODULES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, AtlasModule>
);
