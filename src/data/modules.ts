import type { AtlasModule } from "../types/atlas";

export const MODULES: AtlasModule[] = [
  {
    id: "day-1-with-ai",
    index: "00",
    phaseId: "phase-1",
    accent: "blue",
    title: "如果我第一天使用 AI 我会",
    englishTitle: "Day 1 with AI",
    tagline: "15 分钟搭好最小可用环境，建立不焦虑的 AI 协作心智",
    readTime: "6 min",
    labTitle: "Day 1 起步配置清单生成器",
    labHint: "按系统与目标阶段勾选，点亮专属最小工具栈并一键复制清单",
    analogy: {
      headline: "搬进新厨房的 Day 1",
      detail:
        "新手最容易犯的错是还没炒第一盘菜，就先买齐 20 种网红小家电（订阅一堆 AI 工具、装几十个插件）。第一天真正需要的只有一口好锅（主力模型）、一把顺手的刀（本地编辑器/终端）和几张常用菜谱（基础 Skill），先炒熟第一盘番茄炒蛋。"
    },
    conceptTiers: [
      {
        level: "L1",
        title: "心智定调：把 AI 当“高能但偶尔自信过头的实习生”",
        priority: "P0",
        items: [
          {
            term: "协作而非搜索",
            summary: "给 AI 交代背景、目标、约束与输出格式，而不是像搜百度那样只丢 3 个词。"
          },
          {
            term: "先对齐再动手",
            summary: "复杂任务先让 AI 反问 3 个澄清问题，确认方向再让它批量生成。"
          }
        ]
      },
      {
        level: "L2",
        title: "最小软件组合与电脑基础配置",
        priority: "P0",
        items: [
          {
            term: "1 个主力对话模型",
            summary: "Claude / ChatGPT / Gemini 任选其一深度连续使用 7 天，摸清脾气再谈横评。"
          },
          {
            term: "干净的英文工作目录",
            summary: "开启文件扩展名显示，并建立 ~/Workspace 等短英文路径，避开中文与空格路径坑。"
          },
          {
            term: "本地执行端（进阶）",
            summary: "准备动手做网页时再装 Claude Code / Cursor、Node.js (LTS) 与 Git。"
          }
        ]
      },
      {
        level: "L3",
        title: "必装 Skill 节奏与实用技巧",
        priority: "P1",
        items: [
          {
            term: "重复 3 次再封装 Skill",
            summary: "新手先装 2–3 个高频通用 Skill（去 AI 腔润色、需求访谈、查资料），跨工具同步可用 Skill Flow。"
          },
          {
            term: "跑偏就重开窗口",
            summary: "直接贴报错截图/原始日志给 AI；聊偏超过 3 轮，总结结论新开对话比硬拽更稳。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "软件订阅",
        priority: "P0",
        pitfall: "同时充 5 个会员、收藏 100 个 AI 导航站却从不深度使用。",
        solution: "固定 1 个第一梯队模型连续用满 7 天，吃透它的强项与边界。"
      },
      {
        dimension: "Skill 安装",
        priority: "P1",
        pitfall: "一口气塞进 50 个来源不明的 Skill，既吃上下文又有安全风险。",
        solution: "遵循“用一次记下来，用三次再装 Skill”，只从可信开源仓库引入。"
      },
      {
        dimension: "电脑目录",
        priority: "P0",
        pitfall: "把项目直接放在桌面或带中文/空格的网盘同步目录，导致脚本频繁报错。",
        solution: "单独建立纯英文短目录（如 ~/code），并开启系统“显示文件扩展名”。"
      }
    ],
    prompts: [
      {
        title: "15 分钟环境起步向导",
        scenario: "第一天不知道该装什么软件",
        prompt:
          "我是第一次系统使用 AI 的新手，电脑是 [macOS / Windows]，主要想用 AI 做 [日常写作整理 / 尝试做小网页]。请给我一份 15 分钟内能落地的最小安装清单（不超过 3 个工具），每项只说“做什么用”和“新手最容易踩的一个坑”，不要列大而全的列表。"
      },
      {
        title: "先对齐再动手的万能开场白",
        scenario: "避免 AI 自由发挥跑偏",
        prompt:
          "我想完成 [一句话描述任务]。在你直接给答案之前，请先向我提 3 个最关键的澄清问题（例如受众、风格、约束条件），等我回答后再开始输出。"
      },
      {
        title: "电脑报错翻译官",
        scenario: "终端或软件出现英文报错",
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
    keywords: ["day1", "第一天", "起步", "软件", "配置", "skill", "避坑", "心智"]
  },
  {
    id: "ai-concepts",
    index: "01",
    phaseId: "phase-1",
    accent: "blue",
    title: "AI 名词概念",
    englishTitle: "AI Core Concepts",
    tagline: "一图打通从 LLM、Token、MCP 到 Harness Engineering 与 Eval 的概念全景",
    readTime: "8 min",
    labTitle: "上下文窗口模拟器 + 三层同心圆图谱",
    labHint: "追加对话观察旧记忆如何滑出 Context Window，点击三层圆环查看演进全貌",
    analogy: {
      headline: "闭卷考的博学实习生",
      detail:
        "大模型每次回复都是一次“重新闭卷”，他桌面上有限大小的草稿纸就是 Context Window；写清题目要求是 Prompt；允许现场翻维基是 RAG；脱产特训是微调；给他命令行和标准插件是 CLI / MCP；贴在工位墙上的部门守则是 AGENTS.md；整套护栏与质检体系就是 Harness。"
    },
    conceptTiers: [
      {
        level: "L1",
        title: "模型本体层：怎么说话与记事",
        priority: "P0",
        items: [
          {
            term: "LLM & Token",
            summary: "本质是概率预测下一个片段；Tokenizer 把文字切成 Token 编号并按 Token 计费。"
          },
          {
            term: "Context Window（上下文窗口）",
            summary: "模型本身无记忆，每轮都把历史打包重发；超出上限后最早内容会被挤出遗忘。"
          },
          {
            term: "Temperature & 幻觉",
            summary: "温度控制创意随机度；模型基于概率续写，遇到知识盲区可能一本正经胡说。"
          }
        ]
      },
      {
        level: "L2",
        title: "能力补丁层：怎么说准、怎么动手",
        priority: "P1",
        items: [
          {
            term: "Prompt → RAG → Fine-tuning",
            summary: "说清楚（低成本首选）→ 现查外部资料库（补最新知识）→ 再训练（改文风与隐性习惯）。"
          },
          {
            term: "Function Calling / MCP / CLI / Computer Use",
            summary: "模型驱动调用、工具自报家门协议、本地命令行高效串联、以及看屏模拟键鼠操控。"
          }
        ]
      },
      {
        level: "L3",
        title: "系统与演进层：让 Agent 稳稳交卷",
        priority: "P2",
        items: [
          {
            term: "Agent Skill & AGENTS.md",
            summary: "Skill 按需翻阅可复用操作手册；AGENTS.md 是放进根目录、每次自动读取的项目硬规矩。"
          },
          {
            term: "Harness Engineering & Eval",
            summary: "Agent = Model + Harness（含 Worktree / Hook / Sandbox），再配合独立 Eval 验收闭环。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "记忆误区",
        priority: "P0",
        pitfall: "以为 AI 真的记得 50 轮之前定好的规矩，结果越往后越跑偏。",
        solution: "理解 Context Window 上限，重要规则写进 AGENTS.md 或定期压缩交接新窗口。"
      },
      {
        dimension: "过度微调",
        priority: "P1",
        pitfall: "一遇到回答不准就觉得必须自己微调大模型。",
        solution: "95% 的个人场景用 Prompt + RAG + Skill 即可解决，微调留给极少数固定文风/私有格式场景。"
      },
      {
        dimension: "概念混淆",
        priority: "P1",
        pitfall: "分不清 Prompt、Skill 和 MCP 到底该用哪一个。",
        solution: "记住一句话：Prompt 管单次任务，Skill 管可复用流程，MCP/CLI 管连接外部工具。"
      }
    ],
    prompts: [
      {
        title: "三段式吃透陌生 AI 新词",
        scenario: "刷到新热词想 1 分钟看懂",
        prompt:
          "我最近看到一个 AI 新词 [例如：MCP / Harness Engineering]，但我不是程序员。请用“一个生活类比 + 它到底解决了什么旧痛点 + 它和相邻概念 [例如：Function Calling / Prompt] 的最大区别”三段话讲明白，全文不超过 250 字。"
      },
      {
        title: "长对话上下文瘦身交接",
        scenario: "对话太长准备新开窗口续接",
        prompt:
          "我们已经聊了很多轮，上下文快满了。请把目前已经确认的目标、约束条件、已完成事项和下一步计划，压缩成一份不超过 15 行的 Markdown 交接摘要，方便我新开窗口无缝继续。"
      }
    ],
    references: [
      {
        title: "一文理解各种 AI 名词（上篇 · vintlin.com）",
        url: "https://vintlin.com/posts/a-brief-explanation-of-various-ai-terms/",
        note: "系统详解 LLM、Token、Context Window、RAG、微调、Function Calling、MCP、Agent 与 A2A"
      },
      {
        title: "一文理解各种 AI 名词（续 · vintlin.com）",
        url: "https://vintlin.com/posts/a-brief-explanation-of-various-ai-terms-2/",
        note: "详解 CLI、Agent Skill、Computer Use、AGENTS.md、SubAgent、Harness Engineering、Eval 与 Personal Agent"
      }
    ],
    keywords: [
      "llm",
      "token",
      "tokenizer",
      "context",
      "rag",
      "mcp",
      "cli",
      "skill",
      "agent",
      "harness",
      "eval",
      "agents.md"
    ]
  },
  {
    id: "frontend-backend",
    index: "02",
    phaseId: "phase-2",
    accent: "emerald",
    title: "前后端组成",
    englishTitle: "Frontend & Backend",
    tagline: "看懂网页的 HTML 骨架 / CSS 皮肤 / JS 肌肉，以及后端代码、数据库与静态资源如何配合",
    readTime: "6 min",
    labTitle: "网页拆壳透视器 + 请求追踪动画",
    labHint: "拨动 HTML/CSS/JS 开关拆解界面，点击下单观察前后端与数据库的脉冲链路",
    analogy: {
      headline: "一家餐厅的大堂与后厨",
      detail:
        "前端是你坐在大堂里看得到的一切：桌椅格局是 HTML，装修摆盘是 CSS，响应你招手点单的服务员是 JS。后端是后厨系统：掌勺厨师是后端代码，记着库存与积分的账本是数据库，储藏室是静态资源；你不能直接冲进后厨炒菜，必须通过传菜口（API）收发订单。"
    },
    conceptTiers: [
      {
        level: "L1",
        title: "前端三剑客：浏览器里看得见、点得动的部分",
        priority: "P0",
        items: [
          {
            term: "HTML（骨架）",
            summary: "定义页面里有什么内容：标题、段落、按钮、输入框与图片位置。"
          },
          {
            term: "CSS（皮肤）",
            summary: "决定颜值与排版：颜色、字体、间距、响应式布局与浅色/深色主题。"
          },
          {
            term: "JavaScript（肌肉）",
            summary: "负责交互与动态逻辑：点击弹窗、实时筛选、表单校验和向后端发请求。"
          }
        ]
      },
      {
        level: "L2",
        title: "后端三大件：藏在服务器里的业务逻辑与账本",
        priority: "P1",
        items: [
          {
            term: "后端代码（API 服务）",
            summary: "校验身份权限、计算核心业务规则、安全调用第三方密钥并返回 JSON。"
          },
          {
            term: "数据库（Database）",
            summary: "持久化存储用户账号、订单与评论，换台设备登录数据依然存在。"
          },
          {
            term: "静态资源存储（Assets）",
            summary: "存放图片、视频、PDF、字体等大文件，通常配合 CDN 加速分发。"
          }
        ]
      },
      {
        level: "L3",
        title: "选型分水岭：纯静态站 vs 全栈应用",
        priority: "P0",
        items: [
          {
            term: "纯静态前端（如 AI Atlas / DevAtlas）",
            summary: "无需服务器与数据库，数据存浏览器 localStorage，GitHub Pages 免费托管零运维。"
          },
          {
            term: "全栈应用",
            summary: "当需要多端账号同步、支付或隐藏私密 API Key 时，才需要引入后端与数据库。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "架构过度设计",
        priority: "P0",
        pitfall: "只想做一个个人小工具或展示页，却一上来搭数据库和登录系统。",
        solution: "先问自己：纯静态前端 + localStorage 够不够？80% 的入门小项目零后端就能跑通。"
      },
      {
        dimension: "密钥安全",
        priority: "P0",
        pitfall: "把 OpenAI / Claude 等私密 API Key 直接写进前端代码并发布上网。",
        solution: "前端代码对所有访客完全透明（按 F12 可见），任何私密 Key 都必须放在后端或 Serverless 函数里。"
      },
      {
        dimension: "报修措辞",
        priority: "P1",
        pitfall: "按钮点不动（JS 问题）却跟 AI 说“按钮样式坏了（CSS）”。",
        solution: "按“布局(HTML) / 样式(CSS) / 交互(JS) / 数据(后端)”指明层级，AI 修复一次命中。"
      }
    ],
    prompts: [
      {
        title: "需求极简架构判别",
        scenario: "立项前判断是否需要后端",
        prompt:
          "我想做一个 [描述你的小网站想法]。请帮我判断：它用“纯静态前端（无后端、存浏览器本地）”能不能满足？如果必须加后端或数据库，请说明具体哪一个功能离不开后端，并给出最省钱的方案。"
      },
      {
        title: "分层精准报修指令",
        scenario: "网页局部出问题让 AI 定点修复",
        prompt:
          "这个页面的 [结构布局(HTML) / 视觉样式(CSS) / 点击交互(JS)] 出现问题：我预期 [预期效果]，实际 [实际现象]。请只修改对应层面的代码，不要动其他已经正常的部分。"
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
    tagline: "用“楼栋地址 + 门牌号”搞懂 localhost:3000 为何别人打不开与端口冲突排查",
    readTime: "5 min",
    labTitle: "快递路由与敲门模拟器",
    labHint: "切换 3 个高频场景，看数据包如何找楼栋（IP）、敲门牌（Port）以及触发端口冲突",
    analogy: {
      headline: "寄快递到一栋写字楼",
      detail:
        "域名（vintlin.com）是大厦简称，DNS 是查楼栋地址的导航地图；IP 地址是街道与楼栋号；端口（:5173）是房间门牌号；而 localhost 意思是“我家客厅”——你把“来我家客厅拿文件”发给远方朋友，他只会走到他自己家客厅，当然打不开你的网页。"
    },
    conceptTiers: [
      {
        level: "L1",
        title: "网络寻址三元组",
        priority: "P0",
        items: [
          {
            term: "IP 地址（楼栋地址）",
            summary: "标识网络里的某一台设备，例如局域网 192.168.1.10 或公网服务器 IP。"
          },
          {
            term: "端口 Port（房间门牌）",
            summary: "区分同一台电脑上的不同程序：80/443 是网页，3000/5173 常用于本地开发预览。"
          },
          {
            term: "域名 & DNS（电话簿）",
            summary: "把人类好记的 vintlin.com 自动翻译成机器通信用的数字 IP。"
          }
        ]
      },
      {
        level: "L2",
        title: "localhost 与 127.0.0.1 的真相",
        priority: "P0",
        items: [
          {
            term: "本机回环地址",
            summary: "localhost 永远指向“此刻你面前的这台电脑”，流量根本不会离开你的网卡。"
          },
          {
            term: "发给别人看必须上公网",
            summary: "要么部署到 GitHub Pages / Vercel / Cloudflare Pages，要么开启临时内网穿透隧道。"
          }
        ]
      },
      {
        level: "L3",
        title: "端口冲突与手机真机预览",
        priority: "P1",
        items: [
          {
            term: "EADDRINUSE 报错",
            summary: "两个程序同时抢占同一个门牌号（如 :3000），关掉旧进程或换 :3001 即可化解。"
          },
          {
            term: "局域网手机调试",
            summary: "开发服务监听 0.0.0.0（如 vite --host）后，同 Wi-Fi 手机访问电脑的 192.168.x.x:5173。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "分享链接",
        priority: "P0",
        pitfall: "把 http://localhost:5173 直接发微信让朋友帮忙看效果。",
        solution: "localhost 只有你本机能看；给别人看请先部署静态站点，或让 AI 指导用临时隧道。"
      },
      {
        dimension: "端口占用",
        priority: "P0",
        pitfall: "看到 address already in use :::3000 以为代码写坏了，疯狂让 AI 改业务逻辑。",
        solution: "只是上次启动的预览进程还在后台占着 3000 房间，关掉旧终端或改用其他端口即可。"
      },
      {
        dimension: "内外网混淆",
        priority: "P1",
        pitfall: "以为 192.168.x.x 也能让异地同事访问。",
        solution: "192.168.x.x / 10.x.x.x 属于局域网私有地址，只有连接同一 Wi-Fi 的设备能互通。"
      }
    ],
    prompts: [
      {
        title: "一键排查端口被占用",
        scenario: "终端报 EADDRINUSE 无法启动预览",
        prompt:
          "我在运行项目时报错 address already in use（端口 [3000] 被占用），系统是 [macOS / Windows]。请告诉我如何先查看是哪个程序占用了这个端口，再安全关闭它或换一个端口启动。"
      },
      {
        title: "手机预览本地开发网页",
        scenario: "想在手机上检查响应式排版",
        prompt:
          "我在本地用 [Vite / Next.js] 跑起了网页，地址是 localhost:5173。我和手机连着同一个 Wi-Fi，请告诉我启动命令要加什么参数、以及怎么查本机局域网 IP，才能在手机浏览器里打开它。"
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
    tagline: "把代码仓库当成“存档时光机 + 平行宇宙”，再也不怕让 AI 改崩项目",
    readTime: "6 min",
    labTitle: "4 键极简 Git 时光机",
    labHint: "亲自体验改代码 → Commit 存档 → 开分支试错 → 故意改坏后一键回档",
    analogy: {
      headline: "单机游戏存档树 + Steam 云端创意工坊",
      detail:
        "彻底告别“最终版_v2_真的最终版.docx”。Git 是你电脑里的存档引擎：每做完一步按 Commit 存档，想试危险支线就开一个 Branch 平行宇宙，打赢了合并回主线，改崩了一键读档；GitHub 则是云端存档中心与开源社区，还能顺手用 GitHub Pages 免费托管网站。"
    },
    conceptTiers: [
      {
        level: "L1",
        title: "先分清 Git 与 GitHub",
        priority: "P0",
        items: [
          {
            term: "Git（本地时光机）",
            summary: "运行在你自己电脑上的版本控制工具，断网也能正常存档和回滚。"
          },
          {
            term: "GitHub（云端社区与托管）",
            summary: "把 Git 仓库同步到云端备份、团队协作，并免费提供 GitHub Pages 静态部署。"
          }
        ]
      },
      {
        level: "L2",
        title: "必懂 4 个高频动作",
        priority: "P0",
        items: [
          {
            term: "Commit（存档点）",
            summary: "给当前项目状态拍一张带说明的快照；让 AI 大改之前先 Commit 是最高性价比保险。"
          },
          {
            term: "Branch（平行分支）",
            summary: "从 main 主线分出独立实验区，怎么折腾都不会污染已稳定的版本。"
          },
          {
            term: "Push / Pull（推上云 / 拉下来）",
            summary: "把本地存档同步到 GitHub，或把云端最新进度拉回本机。"
          }
        ]
      },
      {
        level: "L3",
        title: "开源协作与免费发布红利",
        priority: "P1",
        items: [
          {
            term: "Clone / Fork / PR",
            summary: "Clone 下载别人仓库学习；Fork 复制到自己名下魔改；PR 提交合并审核。"
          },
          {
            term: "GitHub Pages + 自定义域名",
            summary: "像 DevAtlas 与 AI Atlas 这样，推送静态构建产物即可挂载到自己的域名子路径。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "不存档大改",
        priority: "P0",
        pitfall: "从不做 Commit，连续让 AI 改 10 个文件，改坏后撤销不回来。",
        solution: "养成铁律：每跑通一个小功能立刻 Commit 一次，大改动前先开新 Branch。"
      },
      {
        dimension: "隐私泄露",
        priority: "P0",
        pitfall: "把 .env 密钥文件或 node_modules 一起推上了公开仓库。",
        solution: "首次推送前务必检查 .gitignore，绝不把密码、Token 和凭据写死在代码里。"
      },
      {
        dimension: "大文件误传",
        priority: "P1",
        pitfall: "把 GitHub 当普通网盘传几百 MB 的视频或安装包。",
        solution: "Git 专为纯文本代码与文档设计，大体积二进制资源应放在对象存储或 Release 附件。"
      }
    ],
    prompts: [
      {
        title: "AI 大改前的安全存档指令",
        scenario: "准备重构或加新功能之前",
        prompt:
          "在你开始修改 [某个功能] 之前，请先帮我检查当前 git status。如果有未保存的改动，请用清晰的中文写一条 commit message 帮我提交一次本地存档；确认仓库干净后再开一个新分支来做这次实验。"
      },
      {
        title: "首次推送公开仓库安全体检",
        scenario: "准备把本地项目推上 GitHub",
        prompt:
          "我准备把这个项目第一次推送到 GitHub 公开仓库。请先帮我检查 .gitignore 是否已经排除 node_modules、.env 和系统临时文件，并扫描仓库里有没有不小心写死的 API Key 或私人信息。"
      }
    ],
    references: [
      {
        title: "Learn Git Branching — 互动通关学 Git",
        url: "https://learngitbranching.js.org/?locale=zh_CN",
        note: "口碑第一的 Git 分支可视化交互沙盒"
      }
    ],
    keywords: ["git", "github", "commit", "branch", "pr", "clone", "fork", "pages", "回滚"]
  },
  {
    id: "markdown-vs-docs",
    index: "05",
    phaseId: "phase-2",
    accent: "amber",
    title: "Markdown vs docs",
    englishTitle: "Markdown vs Rich Docs",
    tagline: "理解为什么纯文本 Markdown 是 AI 时代的通用母语，而 Word 富文本藏满格式噪声",
    readTime: "5 min",
    labTitle: "同文双栏 X 光透视对比器",
    labHint: "切换查看同一份文档的 Markdown 源码与 .docx XML 底层，直观对比 Token 消耗",
    analogy: {
      headline: "清爽的食材配方 vs 装盘精修的成品菜",
      detail:
        "Markdown 像一张干净的配料表与步骤单（内容和样式分离），人一眼看懂、AI 和 Git 零成本解析，还能随时换盘子（换 CSS 主题）；Word (.docx) 像已经精修摆盘的成品菜，直接端给领导验收很好看，但让 AI 拆解底层时得先剥掉密密麻麻的 XML 样式外壳。"
    },
    conceptTiers: [
      {
        level: "L1",
        title: "本质差异：纯文本语义 vs 压缩包富文本",
        priority: "P0",
        items: [
          {
            term: "Markdown（.md）",
            summary: "用 # 标题、- 列表、**加粗**、```代码块 表达结构，任何记事本都能打开永不过时。"
          },
          {
            term: "Word / Docs（.docx）",
            summary: "本质是 ZIP 压缩包，内含大量描述字号、字体、批注和行距的 XML 冗余标签。"
          }
        ]
      },
      {
        level: "L2",
        title: "为什么 AI 与 Agent 偏爱 Markdown",
        priority: "P0",
        items: [
          {
            term: "极省 Token 且注意力更集中",
            summary: "几乎没有格式噪声，同样篇幅消耗更少 Token，模型提取层次结构更准确。"
          },
          {
            term: "天然适配 Git 与 Agent 规范",
            summary: "README.md、AGENTS.md、SKILL.md、llms.txt 全部是 Markdown，每行改动清晰可对比。"
          }
        ]
      },
      {
        level: "L3",
        title: "各自最佳适用边界",
        priority: "P1",
        items: [
          {
            term: "优先用 Markdown",
            summary: "提示词沉淀、需求文档、技术笔记、知识库、博客文章与给 AI 投喂的参考资料。"
          },
          {
            term: "继续用 Word / Docs",
            summary: "正式盖章公文、需要复杂多人逐字修订批注（Track Changes）和精准打印页眉页脚。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "语法焦虑",
        priority: "P0",
        pitfall: "以为要背会几十条 Markdown 语法才能开始用。",
        solution: "日常 90% 的场景只需记住 5 个符号（#、**、-、[]()、```），甚至可以直接让 AI 帮你格式化。"
      },
      {
        dimension: "复杂 Word 投喂",
        priority: "P1",
        pitfall: "直接把含合并单元格和内嵌截图的复杂 Word 丢给 AI 分析，导致漏行错位。",
        solution: "先转为干净的 Markdown 文本再喂给模型，信息完整度和回答准确率会明显提高。"
      },
      {
        dimension: "硬调视觉样式",
        priority: "P1",
        pitfall: "纠结在 Markdown 文件里怎么调“微软雅黑 14 号居中红字”。",
        solution: "Markdown 只管内容层级，外观交给渲染器或 CSS 主题统一接管。"
      }
    ],
    prompts: [
      {
        title: "杂乱笔记一键洗成 AI 友好 Markdown",
        scenario: "把会议纪要或 Word 文本整理成知识库",
        prompt:
          "请把下面这段零散的会议记录/Word 复制文本，整理成结构清晰的 Markdown：用二级标题分模块、用无序列表列待办、把关键结论加粗，不要遗漏任何数字和人名。"
      },
      {
        title: "Markdown 转为正式汇报稿",
        scenario: "需要发给习惯看 Word 的同事/领导",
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
    keywords: ["markdown", "md", "docx", "word", "富文本", "xml", "token", "纯文本"]
  },
  {
    id: "vibe-coding-starter",
    index: "06",
    phaseId: "phase-3",
    accent: "violet",
    title: "Vibe Coding 起步",
    englishTitle: "Vibe Coding Starter",
    tagline: "选对工具阶梯、善用 Skill 与视觉参考站，用结构化提示词把想法变成可跑原型",
    readTime: "7 min",
    labTitle: "需求拆解 Prompt 组装器",
    labHint: "勾选 4 块需求约束积木，观察 AI 盲猜岔路如何被逐一消灭、返工风险从红转绿",
    analogy: {
      headline: "请装修队翻新毛坯房",
      detail:
        "糟糕的 Vibe Coding 是只说一句“给我装好看点”，结果装出廉价网红样板间；高手的 Vibe Coding 是先画平面草图（Spec）、贴 3 张参考图（视觉锚点）、定好施工标准（Skill / AGENTS.md），再按“水电 → 泥瓦 → 软装”小步验收。"
    },
    conceptTiers: [
      {
        level: "L1",
        title: "工具三层阶梯（按门槛循序渐进）",
        priority: "P0",
        items: [
          {
            term: "第一层：零配置网页端",
            summary: "Lovable / Bolt.new / v0 —— 浏览器里说想法 5 分钟出可点原型，适合快速验证。"
          },
          {
            term: "第二层：桌面 AI IDE",
            summary: "Cursor / Windsurf / Trae —— 本地文件夹里可视化改代码，兼顾掌控感与调试效率。"
          },
          {
            term: "第三层：终端 / 桌面 Agent",
            summary: "Claude Code / Codex CLI / Antigravity —— 联动命令行、Git、Skill 与多 Subagent 做完整项目。"
          }
        ]
      },
      {
        level: "L2",
        title: "起步三件套：Skill + 参考站 + Spec",
        priority: "P0",
        items: [
          {
            term: "Skill 锁住代码品味",
            summary: "引入 UI 设计规范、代码审查或测试 Skill，告别千篇一律的“AI 紫蓝渐变廉价风”。"
          },
          {
            term: "参考站提供视觉锚点",
            summary: "结合 shadcn/ui、Base UI、Lucide 图标与 Mobbin / Godly 截图，一张图胜过 500 字形容词。"
          }
        ]
      },
      {
        level: "L3",
        title: "小步迭代与验收节奏",
        priority: "P1",
        items: [
          {
            term: "先出方案再写代码",
            summary: "把首版砍到 1 个核心页面 + 3 个核心功能，确认文件结构后再编码。"
          },
          {
            term: "改完即测即存档",
            summary: "每加一个小功能立刻在浏览器实测 + Git Commit，绝不把 5 个改动堆在一起调试。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "需求膨胀",
        priority: "P0",
        pitfall: "第一句就让 AI 做一个“类似微信/淘宝的完整 App”，结果满屏报错半成品。",
        solution: "首版严格限定 1 个核心场景与纯静态架构，跑通闭环后再逐个加功能。"
      },
      {
        dimension: "审美失控",
        priority: "P0",
        pitfall: "只说“做得现代高级一点”，收获一堆大面积霓虹渐变与多余发光卡片。",
        solution: "给出明确的浅色/克制风格约束、参考站截图和禁用项清单。"
      },
      {
        dimension: "盲目连改",
        priority: "P1",
        pitfall: "连续提 5 轮修改却从不刷新页面检查也不 Commit，最后连哪里改坏都找不到。",
        solution: "坚持“一次只改一个点 → 浏览器验证 → Commit 存档”的微循环。"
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
        title: "小步迭代防改坏指令",
        scenario: "给已有项目增量加功能",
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
    tagline: "用上下文隔离消灭长对话“变笨”，靠独立审核者（Eval）闭环让复杂任务稳稳交付",
    readTime: "6 min",
    labTitle: "上下文污染 vs Subagent 隔离对比演进图",
    labHint: "点击推进 10 步复杂任务，对比单窗口爆红失忆与双角色隔离抓出隐藏 Bug 的全过程",
    analogy: {
      headline: "杂志社的总编 + 记者 + 独立校对",
      detail:
        "主控 Agent 是总编，手里只看整期排期和大纲，不亲自去翻 200 页录音；执行 Subagent 是外出跑现场的记者，带着明确提纲写完初稿交回；审核 Subagent 是独立校对员，不听记者“我写得多辛苦”的辩解，只拿核查表逐字挑错，不过关就打回重改。"
    },
    conceptTiers: [
      {
        level: "L1",
        title: "为什么单窗口长任务一定会翻车",
        priority: "P0",
        items: [
          {
            term: "上下文污染",
            summary: "边搜 50 个文件边改代码，大量中间过程日志塞满主窗口，模型注意力被严重稀释。"
          },
          {
            term: "自评盲区",
            summary: "让刚写完代码的同一个 Agent 给自己打分，它天然倾向宽容，极易漏掉边界 Bug。"
          }
        ]
      },
      {
        level: "L2",
        title: "主控 × 执行 × 审核三角色闭环",
        priority: "P0",
        items: [
          {
            term: "Executor（执行 Subagent）",
            summary: "在独立窗口（甚至独立 Git Worktree）里查资料、改代码、跑测试，最后只回传简短结论。"
          },
          {
            term: "Reviewer / Eval（独立审核者）",
            summary: "绝不继承执行者的辩解上下文，只拿“原始需求清单 + 最终改动 diff”冷酷逐项打分。"
          }
        ]
      },
      {
        level: "L3",
        title: "什么时候用 Skill vs 派 Subagent",
        priority: "P1",
        items: [
          {
            term: "用 Skill",
            summary: "任务过程轻、强依赖当前主对话背景、属于固定写作/格式流程。"
          },
          {
            term: "派 Subagent",
            summary: "需要读海量文件/网页、耗时较长、或需要换一双干净眼睛做客观代码/文案审查。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        dimension: "派活模糊",
        priority: "P0",
        pitfall: "给 Subagent 下模糊指令（“去看看这个项目”），结果它不知道边界乱改一通。",
        solution: "Subagent 没有主对话隐含记忆，派活必须写清：目标、允许改动范围、禁止项与完成标准。"
      },
      {
        dimension: "审核走过场",
        priority: "P0",
        pitfall: "对审核 Agent 只说“帮我看看写得好不好”，收获一段礼貌夸奖。",
        solution: "给出可判定的硬性验收清单（如越权改动、暗黑模式适配、构建校验），要求明确通过或打回。"
      },
      {
        dimension: "过度编排",
        priority: "P1",
        pitfall: "改一行按钮文案也要拉起 5 个 Subagent 开会。",
        solution: "简单直接的任务主窗口一步到位，复杂调研、大规模排查和最终验收再启用 Subagent。"
      }
    ],
    prompts: [
      {
        title: "标准执行 Subagent 派活模板",
        scenario: "委派独立调研或功能开发任务",
        prompt:
          "请启动一个独立的执行子任务（或在新窗口执行）：\n- 目标：[一句话说清要完成什么]\n- 允许改动范围：仅限 [目录/文件列表]，不要动其他文件。\n- 完成标准：运行 [验证命令/检查项] 全部通过。\n- 返回格式：只返回修改文件列表、核心改动摘要和验证结果，不要贴冗长过程日志。"
      },
      {
        title: "冷酷独立审核者（Eval）模板",
        scenario: "交付前做客观质量把关",
        prompt:
          "请以独立审核员身份审查下面这份改动（附原始需求 + 改动内容）。不要假设它是对的，请严格按以下 4 项逐条核查：1）是否完整满足原始需求无遗漏；2）有没有引入边界 Bug 或破坏已有功能；3）代码/文案是否冗余或违背规范；4）给出明确的“通过 / 打回修改”结论，并列出必须修改的具体清单。"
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
