import notionGenerated from './notion.generated.json'

export const uiText = {
  nav: {
    home: { zh: '首页', en: 'Home' },
    projects: { zh: '项目', en: 'Projects' },
    work: { zh: '履历', en: 'Work' },
    themeToLight: { zh: '切换到浅色模式', en: 'Switch to light mode' },
    themeToDark: { zh: '切换到深色模式', en: 'Switch to dark mode' },
  },
  home: {
    profileTitle: { zh: '个人简介', en: 'Profile' },
    projectsTitle: { zh: '精选项目', en: 'Selected Projects' },
    shippedProductsTitle: { zh: '已上线产品', en: 'Shipped Products' },
    shippedProductOpensNewTab: { zh: '在新标签页打开', en: 'Opens in a new tab' },
    contactTitle: { zh: '联系方式', en: 'Contact' },
    viewProject: { zh: '查看项目', en: 'View Project' },
    viewAllProjects: { zh: '查看全部', en: 'View all' },
  },
  work: {
    cv: { zh: '履历', en: 'CV' },
    pageTitle: { zh: '工作经历', en: 'Work Experience' },
  },
  projects: {
    kicker: { zh: '作品集', en: 'Portfolio' },
    pageTitle: { zh: '项目作品', en: 'Case Studies' },
    intro: {
      zh: '从多维表格易用化到文档 AI 原生化：每个条目包含背景、挑战、过程、技术栈与可量化结果，便于快速了解设计取舍与业务影响。',
      en: 'From Base usability to native Docs AI: each case covers context, constraints, process, stack, and measurable outcomes—so you can scan decisions and impact quickly.',
    },
  },
  project: {
    notFound: { zh: '项目不存在', en: 'Project Not Found' },
    unknownId: { zh: '未找到该项目', en: 'Unknown project id' },
    backHome: { zh: '返回首页', en: 'Back to Home' },
    backToProjects: { zh: '全部项目', en: 'All projects' },
    prev: { zh: '上一项', en: 'Previous' },
    next: { zh: '下一项', en: 'Next' },
    background: { zh: '项目背景', en: 'Background' },
    challenge: { zh: '挑战', en: 'Challenge' },
    process: { zh: '过程', en: 'Process' },
    stack: { zh: '技术栈', en: 'Stack' },
    coreResults: { zh: '核心成果', en: 'Core Results' },
    breadcrumbHome: { zh: '首页', en: 'Home' },
    heroEyebrow: { zh: '项目', en: 'Project' },
    openOnline: { zh: '在线打开', en: 'Open online' },
    openOnlineAria: { zh: '在新标签页打开线上产品', en: 'Open the live product in a new tab' },
    previewHint: {
      zh: '选中缩略图以预览；视频可在上方播放。',
      en: 'Pick a thumbnail to preview. Videos play in the frame above.',
    },
    mediaVideo: { zh: '视频', en: 'Video' },
    mediaImage: { zh: '图片', en: 'Image' },
    selectMediaThumb: { zh: '选择媒体', en: 'Select media' },
    bodyEmptyHint: {
      zh: '本条记录在 Notion 中暂无页面正文，或尚未重新同步。请在数据库行页面内撰写内容后运行 npm run sync:notion。',
      en: 'No page body on this database row yet, or sync is stale. Add content on the row page in Notion, then run npm run sync:notion.',
    },
  },
}

export const profileConfig = {
  siteName: {
    zh: '李思腾 · UX 作品集',
    en: 'Li Siteng · UX Portfolio',
  },
  roleLabel: { zh: '产品设计师', en: 'Product Designer' },
  hero: {
    kicker: { zh: '飞书 Lark · 复杂系统易用化', en: 'Feishu Lark · Making complexity usable' },
    lines: {
      zh: '让复杂产品一看就懂',
      en: 'COMPLEX MADE INSTANTLY CLEAR',
    },
    description: {
      zh: '我相信设计应让用户自然感知到价值：把技术能力变成「一看就懂、一用就会」的直观体验。过去数年服务于飞书多维表格与文档线，聚焦易用方法论、AI 协作体验与可持续框架。',
      en: 'I believe design should let users feel value naturally: turn technical capability into experiences that are instantly understandable and easy to adopt. In recent years I have worked on Lark Base and Feishu Docs—usability methodology, AI collaboration, and sustainable frameworks.',
    },
  },
  bio: [
    {
      zh: '我是一名产品设计师，过去四年在飞书（字节跳动 Lark Design），主要负责飞书多维表格（Base）、工作配方（Lark Automation）与 CCM（内容创作与管理）。职责覆盖创新探索、体验把控、客户共创与团队管理。',
      en: 'I am a product designer. For the past four years at Feishu (ByteDance Lark Design), I have focused on Lark Base, Lark Automation, and CCM (content creation & management)—spanning innovation, experience quality, co-creation with customers, and team leadership.',
    },
    {
      zh: '核心价值观：把技术能力变成用户「一看就懂、一用就会」的直观体验。擅长将抽象系统低门槛化、AI 产品原生化与可预期化，以及从碎片优化沉淀为可扩展的设计框架。',
      en: 'Core belief: translate technical strength into intuitive experiences. I specialize in lowering the barrier for abstract systems, making AI native and predictable, and turning fragmented improvements into scalable design frameworks.',
    },
  ],
  contacts: [
    {
      label: { zh: '邮箱', en: 'Email' },
      value: 'hello@lisiteng.dev',
      href: 'mailto:hello@lisiteng.dev',
    },
    {
      label: { zh: '产品', en: 'Product' },
      value: 'Feishu / Lark · Base & Docs',
      href: 'https://www.feishu.cn',
    },
  ],
}

/** 首页「已上线产品」外链（Lark / 飞书生态等） */
export const shippedProducts = [
  {
    id: 'lark-forms',
    name: { zh: '飞书问卷', en: 'Lark Forms' },
    href: 'https://forms.larksuite.com/',
    /** forms 子域无独立 favicon（/favicon.ico 为 HTML），解析图标用套件主站 */
    faviconHost: 'www.larksuite.com',
  },
  {
    id: 'lark-base',
    name: { zh: '飞书多维表格', en: 'Lark Base' },
    href: 'https://www.larksuite.com/lp/en/base-unbundle',
  },
  {
    id: 'lark-docs',
    name: { zh: '飞书云文档', en: 'Lark Docs' },
    href: 'https://www.larksuite.com/en_us/product/creation',
  },
  {
    id: 'doubao-office',
    name: { zh: '豆包办公', en: 'Doubao for Work' },
    href: 'https://www.doubao.com/chat/?channel=google_sem&source=dbweb_google_sem_pinp_hx_pc_01&campaignid=23368565972&adgroupid=189521744839&keywordid=%E8%B1%86%E5%8C%85&aid=6408438311&cid=1223056945&ad_platform_id=google_offline_lead&gad_source=1&gad_campaignid=23368565972&gbraid=0AAAAA-pec8N1P9c0EWjXPAa2_Sn5A6yR3&gclid=CjwKCAjw46HPBhAMEiwASZpLRNo08YX61Qa3PsEBOnq27hlNYm7hKxYlNb7DbNxov9MnBIb6bbV-4xoCZCEQAvD_BwE',
  },
  {
    id: 'aily-pro',
    name: { zh: 'Aily 专业版', en: 'Aily Pro' },
    href: 'https://aily.feishu.cn/',
  },
]

export const workExperiences = [
  {
    period: { zh: '2025 — 至今', en: '2025 — Present' },
    title: { zh: '产品设计师 · 飞书文档 CCM', en: 'Product Designer · Feishu Docs CCM' },
    company: '字节跳动 ByteDance',
    details: {
      zh: '支撑飞书 Office 企业知识 AI 与文档线（CCM）高复杂度业务：在「万能 AI」预期回落的背景下，推动 AI 能力入口原生化、主动式 AI 服务与可扩展的人机协同框架；担任设计 Owner，参与团队分工、标准建设与 AI 效果先行等实践。',
      en: 'On Feishu Docs CCM under the Office enterprise-knowledge AI strategy: reframed flashy “do-anything AI” into native entry points, proactive AI services, and an extensible human–AI collaboration model; design owner for team ways of working, standards, and AI quality-first delivery.',
    },
    highlights: [
      {
        zh: 'Docs AI DAU 从 4,911 增长至 34,022（+593%）',
        en: 'Docs AI DAU grew from 4,911 to 34,022 (+593%)',
      },
      {
        zh: 'Docs My AI DAU 提升 33%；「调整语气」使用量上涨 256%',
        en: 'Docs My AI DAU +33%; “Adjust tone” usage +256%',
      },
      {
        zh: '推动 AI 图标规范覆盖飞书套件，沉淀团队管理与协作方法',
        en: 'Rolled out AI icon language across the Feishu suite; codified team management and collaboration practices',
      },
    ],
  },
  {
    period: { zh: '2024 — 2025', en: '2024 — 2025' },
    title: {
      zh: '产品设计师 · 工作配方（Lark Automation）',
      en: 'Product Designer · Lark Automation (Recipes)',
    },
    company: '字节跳动 ByteDance',
    details: {
      zh: '负责可视化业务自动化（工作配方）内部创业方向：将「自动化 / if-else」转译为场景化收益与模板，Explain the benefit, not the technology；通过预设模板、隐藏实现逻辑与轻量界面激发探索；深入客户业务共创，并以低代码实验为项目验证 PMF 与高价值场景。',
      en: 'Led design for Lark Automation as an internal startup: reframed automation from if/else jargon to scenario benefits and templates; surfaced value before technology; used presets, hidden implementation, and light UI to invite trial; ran deep customer co-creation and low-code experiments to find PMF and high-value verticals.',
    },
    highlights: [
      {
        zh: '首次配置成功率提升 40%+；发现并验证 3 个高价值行业场景',
        en: '+40%+ first-time setup success; validated 3 high-value vertical scenarios',
      },
      {
        zh: '以场景化模板传递业务收益（巡检、库存、客户反馈等），降低抽象产品印象',
        en: 'Scenario templates (inspections, inventory, feedback, etc.) communicated benefits and reduced abstract-product anxiety',
      },
      {
        zh: '与业务负责人共识：先做能被用起来的产品，而非一上来全而复杂的能力堆叠',
        en: 'Aligned with leadership on shipping adoptable scope first—not an overwhelming, unused feature surface',
      },
    ],
  },
  {
    period: { zh: '2021 — 2023', en: '2021 — 2023' },
    title: { zh: '产品设计师 · 飞书多维表格 Base', en: 'Product Designer · Lark Base' },
    company: '字节跳动 ByteDance',
    details: {
      zh: '负责飞书多维表格（Base）易用化与规模化：聚焦问卷、查询、门户等核心场景，将数据库心智转译为问卷、消费端查询等大众认知，跑通「数据产生 → 消费 → 个性化系统」闭环；沉淀「崭新的印象、简单的信息、惊喜的效果」方法论并分享到 Base、Slide 等设计团队。',
      en: 'Owned Base usability and scale across survey, query, and portal scenarios—replacing database mental models with familiar patterns and a closed loop from capture to consumption to personalized systems; codified the “fresh impression, simple information, delightful outcome” methodology and shared it with Base, Slide, and partner design teams.',
    },
    highlights: [
      {
        zh: '新版飞书问卷：创建率提升 33%，移动端填写占比 80%',
        en: 'New Feishu survey: +33% creation rate, 80% mobile completion share',
      },
      {
        zh: '查询界面：周 DAU 约 69,427；82.16% 来自问卷提交后查询路径',
        en: 'Query experience: ~69,427 weekly DAU; 82.16% from post-submission query path',
      },
      {
        zh: '门户页面：问卷—查询—门户闭环，支撑规模化个性化业务系统与客户正反馈',
        en: 'Portal builder closed survey → query → personalized systems with strong customer signal at scale',
      },
    ],
  },
]

const localProjectList = [
  {
    id: 'lark-survey',
    name: { zh: '新版飞书问卷', en: 'New Feishu Survey' },
    role: { zh: '模块负责人', en: 'Module Lead' },
    year: '2024',
    summary: {
      zh: '将多维表格表单从「数据库字段」认知转为「问卷」认知，降低创建与填写门槛。',
      en: 'Shifted Base forms from a “database fields” mental model to a familiar “survey” model to lower creation and filling friction.',
    },
    background: {
      zh: '表单是业务工作流起点，外部分发潜力大；但原能力基于字段类型与数据结构，创建者与填写者学习成本高。',
      en: 'Forms anchor outbound workflows, but field types and data structures created a steep learning curve for creators and respondents.',
    },
    challenge: {
      zh: '技术概念阻碍创建与填写：多列布局、下拉选择器等对一线岗位不友好。',
      en: 'Technical concepts blocked adoption: multi-column layouts and raw controls did not match frontline tasks.',
    },
    process: {
      zh: '用「题型」替代字段类型；桌面端单列纵向、移动端一屏一任务；外观预设降低个性化成本。',
      en: 'Reframed fields as “question types”; single-column desktop and one-task-per-screen mobile; presets lowered personalization cost.',
    },
    results: [
      { zh: '创建率提升 33%', en: '+33% creation rate' },
      { zh: '移动端填写占比 80%；两周内完成高占比场景设计并上线', en: '80% mobile completion; shipped high-coverage mobile in two weeks' },
      { zh: '用户反馈：简单易用、「不用教怎么填」', en: 'Users: simple to use, “no need to teach how to fill”' },
    ],
    stack: ['Figma', 'User research', 'Mobile + Web', 'Hi-fi prototyping'],
  },
  {
    id: 'lark-query',
    name: { zh: '查询界面', en: 'Query Experience' },
    role: { zh: '项目负责人', en: 'Project Lead' },
    year: '2024',
    summary: {
      zh: '在工作流中自然引入「查询」能力，用消费端熟悉的形态替代独立数据库工具。',
      en: 'Introduced “query” naturally in the workflow, using consumer-grade patterns instead of a standalone database tool.',
    },
    background: {
      zh: '业务目标需要数据被方便查询与使用；纯「可查询的数据库」难以规模化拉新与放大 DAU。',
      en: 'The product needed data to be easily queried and used; a “queryable database” alone could not scale acquisition or DAU.',
    },
    challenge: {
      zh: '若回到数据库心智，门槛高，只能在 Base 基本盘渗透，难以放大价值。',
      en: 'A database-centric approach would cap adoption and limit scaled value.',
    },
    process: {
      zh: '借鉴酒店/快递等消费场景印象；在问卷提交后的下一步设计「可查询结果」钩子，继承问卷心智。',
      en: 'Borrowed familiar consumer metaphors; placed a post-submission “view results” hook; preserved survey mental continuity.',
    },
    results: [
      {
        zh: '截至 2024 年 7 月，查询页近一周 DAU 均值 69,427（峰值 12,386）',
        en: 'As of Jul 2024, query pages averaged ~69,427 weekly DAU (peak 12,386)',
      },
      {
        zh: '独立查询页 17.84%，问卷提交后查询 82.16%',
        en: '17.84% standalone query pages; 82.16% post-submission queries',
      },
      {
        zh: '方法论沉淀并分享到 Base、Slide 设计团队',
        en: 'Methodology shared with Base and Slide design teams',
      },
    ],
    stack: ['Figma', 'Data collaboration', 'Workflow design', 'Stakeholder alignment'],
    /** 详情页右侧媒体区：首项为视频，其余为图；可替换为自有素材 URL */
    externalUrl: 'https://www.larksuite.com/lp/en/base-unbundle',
    previewMeta: {
      zh: 'Base · 周 DAU 69k+ · 问卷后查询 82%',
      en: 'Base · 69k+ weekly DAU · 82% post-survey query',
    },
    gallery: [
      {
        type: 'video',
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        poster: 'https://picsum.photos/id/1060/960/540',
        thumbSrc: 'https://picsum.photos/id/1060/320/180',
        label: { zh: '演示视频', en: 'Demo reel' },
      },
      {
        type: 'image',
        src: 'https://picsum.photos/id/16/1600/900',
        thumbSrc: 'https://picsum.photos/id/16/320/180',
        label: { zh: '界面一', en: 'Screen 1' },
      },
      {
        type: 'image',
        src: 'https://picsum.photos/id/48/1600/900',
        thumbSrc: 'https://picsum.photos/id/48/320/180',
        label: { zh: '界面二', en: 'Screen 2' },
      },
      {
        type: 'image',
        src: 'https://picsum.photos/id/180/1600/900',
        thumbSrc: 'https://picsum.photos/id/180/320/180',
        label: { zh: '界面三', en: 'Screen 3' },
      },
      {
        type: 'image',
        src: 'https://picsum.photos/id/28/1600/900',
        thumbSrc: 'https://picsum.photos/id/28/320/180',
        label: { zh: '界面四', en: 'Screen 4' },
      },
    ],
  },
  {
    id: 'lark-portal',
    name: { zh: '门户页面', en: 'Portal Builder' },
    role: { zh: '项目负责人', en: 'Project Lead' },
    year: '2024',
    summary: {
      zh: '在问卷与查询之上，让用户把已有产物打包成个性化业务系统，平衡开放性与易用性。',
      en: 'On top of surveys and queries, let users bundle existing artifacts into personalized business systems—balancing openness and ease.',
    },
    background: {
      zh: '数据入口与出口齐备后，需要覆盖业务工作流的个性化系统；大众用户不懂设计也要做出不错效果。',
      en: 'With data in and out covered, the next step was personalized systems for workflows—without requiring design expertise.',
    },
    challenge: {
      zh: '开放性与易用性矛盾：业务想象空间大，但搭建门槛不能高。',
      en: 'Tension between openness and ease: rich possibilities vs. low setup burden.',
    },
    process: {
      zh: '从餐厅/仓库等消费端场景 Demo 验证价值；PPT 式拖拽 + 主题式外观；五步设计流程收敛可实现方案。',
      en: 'Validated value with vertical demos; PPT-like composition plus themeable chrome; five-step design process to feasible UI.',
    },
    results: [
      { zh: '企业负责人反馈「客户反馈很好」', en: 'Enterprise leads: strong positive customer feedback' },
      { zh: '业务负责人在年度汇报中强调门户价值', en: 'Highlighted in annual business reviews' },
      { zh: '形成问卷→查询→门户的完整闭环', en: 'Closed loop: survey → query → portal' },
    ],
    stack: ['Figma', 'Demo storytelling', 'Template systems', 'Cross-functional delivery'],
  },
  {
    id: 'lark-automation',
    name: { zh: '工作配方', en: 'Lark Automation (Recipes)' },
    role: { zh: '主设计师', en: 'Lead Designer' },
    year: '2024',
    summary: {
      zh: '将自动化从 if/else 技术表达转译为场景化收益，用模板与轻量界面激发探索。',
      en: 'Reframed automation from if/else jargon to scenario benefits—templates and light UI to invite exploration.',
    },
    background: {
      zh: '可视化自动化是内部创业方向；抽象概念会打消大众用户探索欲。',
      en: 'Visual automation was an internal startup; abstract framing suppressed exploration.',
    },
    challenge: {
      zh: '用户知道自动化能省事，但难以理解业务价值；技术表达天然劝退。',
      en: 'Users sensed value but could not grasp benefits; technical framing discouraged trial.',
    },
    process: {
      zh: 'Explain the benefit, not the technology：场景模板；隐藏实现逻辑；深入客户业务共创与低代码实验。',
      en: 'Scenario templates; hid implementation; deep customer co-creation with low-code experiments.',
    },
    results: [
      { zh: '首次配置成功率提升 40%+', en: '+40%+ first-time setup success' },
      { zh: '发现并验证 3 个高价值行业场景', en: 'Validated 3 high-value vertical scenarios' },
    ],
    stack: ['Figma', 'Co-creation', 'Low-code experiments', 'Copywriting'],
  },
  {
    id: 'docs-ai-native',
    name: { zh: 'AI 能力入口原生化改造', en: 'Native AI Entry Redesign' },
    role: { zh: '产品设计师', en: 'Product Designer' },
    year: '2025',
    summary: {
      zh: '从炫彩「万能 AI」转向四芒星+功能图标，让 AI 成为文档原生增强而非独立角色。',
      en: 'Moved from flashy “do-anything AI” to spark + capability icons—AI as native doc enhancement, not a separate character.',
    },
    background: {
      zh: '炫彩 UI 与开放式入口抬高期待，真实能力落差导致渗透下滑（文档 AI 套件渗透率曾显著下降）。',
      en: 'Flashy UI and open-ended entry inflated expectations; penetration of doc AI features had fallen sharply.',
    },
    challenge: {
      zh: '需要弱化全能感，同时让用户在创作高频任务中一眼看到可用能力。',
      en: 'Reduce “omniscient” cues while surfacing concrete, high-frequency writing assists.',
    },
    process: {
      zh: '与 Design System 合作：四芒星+功能图标；预设为「调整语气」「扩写」「总结」等用户语言。',
      en: 'Partnered with design system: spark + function icons; presets phrased as user tasks (tone, expand, summarize).',
    },
    results: [
      { zh: 'Docs My AI DAU 从 5,695 提升至 7,626（+33%）', en: 'Docs My AI DAU 5,695 → 7,626 (+33%)' },
      { zh: '「调整语气」使用量上涨 256%', en: '“Adjust tone” usage +256%' },
      { zh: '视觉符号从 CCM 推广至飞书套件', en: 'Visual language rolled out across Feishu suite' },
    ],
    stack: ['Design system', 'Figma', 'Docs CCM', 'Cross-suite rollout'],
  },
  {
    id: 'docs-proactive-ai',
    name: { zh: '主动式 AI 服务', en: 'Proactive AI Services' },
    role: { zh: '产品设计师', en: 'Product Designer' },
    year: '2025',
    summary: {
      zh: '让用户先「看到」AI 价值再「学会」使用：文档速览、评论智能回复、会议纪要问答等主动呈现。',
      en: 'Help users see AI value before learning it: doc digest, suggested comment replies, meeting-note Q&A surfaced proactively.',
    },
    background: {
      zh: '即使用上原生化入口，用户仍不理解真实能力边界；意图不明类 query 占 10.7%，高频问题 70% 为浅层需求。',
      en: 'Even with native entry, unclear intent (~10.7% of queries) and shallow questions (~70% of top queries) limited depth.',
    },
    challenge: {
      zh: '不能要求用户先学会提示词；需要在工作流节点主动交付结果。',
      en: 'Could not rely on users mastering prompts first; needed proactive outcomes in-context.',
    },
    process: {
      zh: '长文顶部自动摘要；评论旁轻量建议；会议纪要从引导提问改为直接展示「与我相关」内容。',
      en: 'Auto digest atop long docs; lightweight reply suggestions; meeting notes switched from prompts to “relevant to me”.',
    },
    results: [
      { zh: 'Docs AI DAU 从 4,911 增长至 34,022（+593%）', en: 'Docs AI DAU 4,911 → 34,022 (+593%)' },
      { zh: '文档速览 DAU 27,495，贡献约 94% 增长', en: 'Doc digest DAU 27,495, ~94% of growth' },
      {
        zh: '会议纪要问答点击转化提升近 10 倍；评论智能回复灰度后 DAU +417.2%',
        en: 'Meeting Q&A click conversion ~10×; comment AI DAU +417.2% after expanded rollout',
      },
    ],
    stack: ['Figma', 'In-product growth', 'CCM AI', 'Behavioral analytics'],
  },
  {
    id: 'docs-ai-collaboration',
    name: { zh: '三层协作结构', en: 'Three-layer Collaboration' },
    role: { zh: '产品设计师', en: 'Product Designer' },
    year: '2025',
    summary: {
      zh: '按任务轻重拆分内嵌改写、侧边资料检索与完整协同编辑，承载从「点工具」到「协作伙伴」的演进。',
      en: 'Split light inline edits, sidebar research, and full co-editing spaces to match evolving expectations from tools to partners.',
    },
    background: {
      zh: '单次任务式 AI 打断写作流、容纳不了反复比对与深度讨论，也与「AI 能干活」的新期望不匹配。',
      en: 'Single-shot AI interrupted writing, could not host compare-and-discuss loops, and fell short of “AI that does work”.',
    },
    challenge: {
      zh: '需要可扩展框架，让不同复杂度任务各有合适的协作容器。',
      en: 'Needed an extensible framework so each complexity tier had the right collaboration container.',
    },
    process: {
      zh: '轻量：内嵌速度与低干扰；中量：侧边栏持续对话；重量：完整协作空间 + tool use 预留。',
      en: 'Light: inline speed; medium: persistent sidebar; heavy: full co-editing with headroom for tool use.',
    },
    results: [
      {
        zh: '建立可扩展的人机协同结构，为更强 AI 能力预留空间',
        en: 'Established an extensible human–AI collaboration structure for future capabilities',
      },
    ],
    stack: ['Information architecture', 'Figma', 'AI UX patterns', 'Feishu Docs'],
  },
  {
    id: 'bitable-mobile-ia',
    name: { zh: '移动端结构调整', en: 'Mobile Information Architecture' },
    role: { zh: '设计 Owner', en: 'Design Owner' },
    year: '2023',
    summary: {
      zh: '在 Bitable 移动端补足能力的同时，用数据与用研结论重建可扩展框架，而非简单双端一致。',
      en: 'While extending Bitable mobile, rebuilt a scalable IA from data and research—not blindly mirroring desktop.',
    },
    background: {
      zh: 'MVP 框架不足以继续扩展；跨端体验缺少打磨；需回答「合理框架是什么」。',
      en: 'The MVP frame could not scale; cross-end polish lagged; the team needed clarity on a “right” mobile frame.',
    },
    challenge: {
      zh: '竞品多采双端一致，但调研显示移动端用户与 Web 重合度不高，「一致」本身不是充分理由。',
      en: 'Competitors mirrored desktop, yet mobile users overlapped little with web—parity alone was insufficient.',
    },
    process: {
      zh: '盘点渗透数据；用研显示约 95% 访谈用户核心场景为数据浏览；据此梳理层级并完成移动端交互框架。',
      en: 'Reviewed penetration data; ~95% of interviews centered on browsing; re-tiered IA and shipped a mobile-first frame.',
    },
    results: [
      { zh: '排序筛选能力渗透 7.5% → 13%', en: 'Sort/filter penetration 7.5% → 13%' },
      { zh: '导航可发现性负反馈清除，点击渗透 +56%', en: 'Navigation discoverability issues cleared; clicks +56%' },
      { zh: '用户反馈「结构更清楚」', en: 'Users: “clearer structure”' },
    ],
    stack: ['User research', 'Data analysis', 'Figma', 'Bitable mobile'],
  },
  {
    id: 'bitable-card-view',
    name: { zh: '卡片视图：应用化的雏形', en: 'Card View: App-like Reading' },
    role: { zh: '设计 Owner', en: 'Design Owner' },
    year: '2023',
    summary: {
      zh: '针对 87% 渗透的表格视图阅读痛点，为移动端设计专属数据浏览方式，而非缩小版桌面表格。',
      en: 'For the 87%-penetration table view, designed a mobile-native reading pattern instead of a shrunken desktop grid.',
    },
    background: {
      zh: '表格视图活跃渗透高，但大信息量与精确操作不符合移动端短平快消费；竞品多平行移植 Web。',
      en: 'High table usage but desktop-scale density and precision did not fit mobile consumption; peers mostly ported web.',
    },
    challenge: {
      zh: '跨端打磨不在业务最初诉求内，需要用研与原型说服投入。',
      en: 'Cross-end polish was not initially prioritized—needed research and prototypes to secure investment.',
    },
    process: {
      zh: '简易样张调研；用实例数据与高保真演示价值；多行主次结构，让浏览像使用专门应用。',
      en: 'Lightweight concept tests; backed proposals with examples and hi-fi demos; multi-line hierarchy for app-like reading.',
    },
    results: [
      { zh: '调研中超 95% 用户显著偏好新方案', en: '>95% of study participants strongly preferred the new approach' },
      { zh: '进入 Roadmap 并启动 GA；业务负责人评价「整体惊艳」', en: 'Roadmapped and GA launched; leadership: “overall impressive”' },
    ],
    stack: ['Figma', 'User testing', 'Narrative prototyping', 'Bitable'],
  },
]

/**
 * 若 sync 里暂未带上「发布站」链接，可在此为某 id 写死 `*.notion.site`（作「在发布站打开」外链，非内嵌）
 */
const NOTION_PUBLIC_URL_OVERRIDES = {
  'docs-ai-native':
    'https://dent-gull-599.notion.site/ebd/34b46af233af8053b17acd0207bdc1df',
}

function mergeNotionPublicUrls(projects) {
  if (!Array.isArray(projects)) return projects
  return projects.map((p) => {
    const u = NOTION_PUBLIC_URL_OVERRIDES[p.id]
    if (!u) return p
    return p.notionPublicUrl ? p : { ...p, notionPublicUrl: u }
  })
}

/** 运行 `npm run sync:notion` 且 `notion.generated.json` 含项目时，整站项目列表来自 Notion */
export const projectList =
  Array.isArray(notionGenerated.projects) && notionGenerated.projects.length > 0
    ? mergeNotionPublicUrls(notionGenerated.projects)
    : localProjectList

export function getProjectById(id) {
  return projectList.find((project) => project.id === id)
}

export function getProjectNeighbors(id) {
  const index = projectList.findIndex((project) => project.id === id)
  if (index < 0) return { index: -1, prev: null, next: null }
  return {
    index,
    prev: index > 0 ? projectList[index - 1] : null,
    next: index < projectList.length - 1 ? projectList[index + 1] : null,
  }
}
