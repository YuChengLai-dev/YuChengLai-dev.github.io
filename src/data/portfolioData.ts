import type {
  AboutData,
  CertificationItem,
  Locale,
  LocalizedText,
  ProjectCategory,
  ProjectItem,
  ResumeFileItem,
  SkillGroup,
  TimelineItem,
  TrackMode,
} from '@/types/portfolio';

export const pickText = (text: LocalizedText, locale: Locale): string => text[locale];

export const DESIGN_ARTWORK = {
  heroSculpture: 'https://images.tryjuice.ai/assets/gen_6VIMwMUGeBvB7CFrDPddU9FP/1.webp',
  featuredAgent: 'https://images.tryjuice.ai/assets/gen_6VIMwMUGeBvB7CFrDPddU9FP/2.jpg',
  featuredQuant: 'https://images.tryjuice.ai/assets/gen_6VIMwMUGeBvB7CFrDPddU9FP/3.jpg',
  contactSculpture: 'https://images.tryjuice.ai/assets/gen_6VIMwMUGeBvB7CFrDPddU9FP/4.webp',
} as const;

export const PROFILE = {
  name: {
    zh: '賴宥丞',
    en: 'Charles Lai',
  },
  headerRole: {
    zh: 'AI Agent × 財務工程 · Charles Lai',
    en: 'AI Agent × Financial Engineering',
  },
  footerBrand: {
    zh: '賴宥丞 — AI Agent × 財務工程',
    en: 'Charles Lai — AI Agent × Financial Engineering',
  },
  avatarUrl: './assets/avatar.png',
  email: 'charles20050428@gmail.com',
  githubUrl: 'https://github.com/YuChengLai-dev',
  githubHandle: 'YuChengLai-dev',
  location: {
    zh: '新北市 / 雙北與遠端皆可',
    en: 'New Taipei City / Remote',
  },
  heroLine1: {
    zh: 'AI Agent',
    en: 'AI Agent',
  },
  heroLine3: {
    zh: '財務量化',
    en: 'Quant Finance',
  },
  heroSubByTrack: {
    all: {
      zh: '以系統化思維建構自主型 AI Agent 工作流，並以財務工程與量化方法論嚴謹驗證每項實務決策。',
      en: 'Engineering autonomous AI Agent workflows with quantitative financial rigor and empirical verification.',
    },
    ai: {
      zh: '專注自主型 AI Agent 工具封裝、Context 分層記憶架構、模型請求調優與 CI 單元測試落地。',
      en: 'Building autonomous AI Agent tool plugins, layered Context Engineering memory, request optimization, and CI-verified automation.',
    },
    quant: {
      zh: '結合財務工程、多資產配置最佳化管線與台股高階動差實證研究，以事前防錯守住每份數據品質。',
      en: 'Applying financial engineering, multi-asset constrained optimization, and empirical TWSE market statistics with built-in data audits.',
    },
  } as Record<TrackMode, LocalizedText>,
};

export const UI_COPY = {
  nav: {
    about: { zh: '關於我', en: 'About' },
    experience: { zh: '經歷', en: 'Experience' },
    skills: { zh: '技能', en: 'Skills' },
    certifications: { zh: '證書', en: 'Certs' },
    projects: { zh: '專案', en: 'Projects' },
    cv: { zh: '履歷', en: 'CV' },
    contact: { zh: '聯絡', en: 'Contact' },
    search: { zh: '搜尋', en: 'Search' },
  },
  tracks: [
    { id: 'all' as TrackMode, label: { zh: '雙軌全景', en: 'Dual Track' } },
    { id: 'ai' as TrackMode, label: { zh: 'AI Agent', en: 'AI Agent' } },
    { id: 'quant' as TrackMode, label: { zh: '財務量化', en: 'Quant Finance' } },
  ],
  hero: {
    ctaProjects: { zh: '檢視專案', en: 'View Projects' },
    ctaContact: { zh: '聯繫我', en: 'Contact Me' },
    ctaViewBuild: { zh: '檢視深度解析', en: 'Inspect Case Study' },
  },
  heroDeck: {
    regionLabel: {
      zh: '首屏建築雕塑與官方 AI 專業認證標本紙疊',
      en: 'Hero architectural sculpture and official AI credentials folio deck',
    },
    coverStatus: {
      zh: '00 / COVER · {count} 項 AI 認證',
      en: '00 / COVER · {count} CREDENTIALS',
    },
    coverOpenAria: {
      zh: '點擊或左滑翻開 {count} 項官方 AI 專業認證',
      en: 'Click or swipe left to browse {count} official AI credentials',
    },
    certInspectHint: {
      zh: '點擊檢視詳情',
      en: 'Inspect',
    },
    prevSlide: {
      zh: '上一張卡片',
      en: 'Previous card',
    },
    nextSlide: {
      zh: '下一張卡片',
      en: 'Next card',
    },
    dotCover: {
      zh: '回到磨砂雕塑封面',
      en: 'Return to sculpture cover',
    },
    dotCertPrefix: {
      zh: '切換至認證',
      en: 'Go to credential',
    },
  },
  sections: {
    about: { zh: '自我介紹', en: 'About Me' },
    projects: { zh: '精選專案', en: 'Selected Projects' },
    skills: { zh: '技能矩陣', en: 'Skill Matrix' },
    experience: { zh: '經歷與學歷', en: 'Experience & Education' },
    contactHeading: { zh: '保持聯繫', en: 'Get in Touch' },
    contactSub: {
      zh: '歡迎就 AI Agent 開發、量化研究實習、專案合作或技術交流來信聯繫；亦可依職位方向直接下載對應版本履歷 PDF。',
      en: 'Open to AI Agent engineering, quantitative research internships, and technical collaborations. Copy my email or download a tailored CV below.',
    },
  },
  projectFilters: [
    { id: 'all' as ProjectCategory, label: { zh: '全部', en: 'All' } },
    { id: 'ai-agent' as ProjectCategory, label: { zh: 'AI Agent 與系統工程', en: 'AI Agent & Systems' } },
    { id: 'quant-finance' as ProjectCategory, label: { zh: '財務工程與量化模型', en: 'Financial & Quant' } },
    { id: 'network-data' as ProjectCategory, label: { zh: '資料科學與網絡分析', en: 'Data & Network' } },
  ],
  projectOpenHint: { zh: '點擊查看詳情 →', en: 'Inspect details →' },
  visualGallery: {
    eyebrow: { zh: 'ARCHITECTURE & VISUAL GALLERY', en: 'ARCHITECTURE & VISUAL GALLERY' },
    title: { zh: '系統架構圖與數據視覺精選', en: 'Architecture Diagrams & Visual Artifacts' },
    hint: { zh: '點擊圖片可全螢幕放大，點擊編號可開啟完整專案解析', en: 'Click any diagram to zoom fullscreen, or click the badge to open its Case Study' },
    openCase: { zh: '專案詳情', en: 'Case Study' },
  },
  drawer: {
    tabs: [
      { id: 'overview', label: { zh: '總覽成效', en: 'Overview' } },
      { id: 'architecture', label: { zh: '互動架構', en: 'Architecture' } },
      { id: 'deepDive', label: { zh: '技術防錯', en: 'Deep Dive' } },
      { id: 'evidence', label: { zh: '數據視覺', en: 'Evidence' } },
    ] as const,
    challenge: { zh: 'PROBLEM & CONTEXT', en: 'PROBLEM & CONTEXT' },
    solution: { zh: 'SOLUTION & DESIGN', en: 'SOLUTION & DESIGN' },
    impact: { zh: 'VERIFIED OUTCOMES', en: 'VERIFIED OUTCOMES' },
    stack: { zh: 'TECH STACK', en: 'TECH STACK' },
    archHint: {
      zh: '點擊任一節點展開該層的輸入輸出與防錯設計',
      en: 'Click any pipeline stage to inspect I/O and guardrails',
    },
    ioLabel: { zh: 'I/O', en: 'I/O' },
    guardrailLabel: { zh: '防錯機制', en: 'Guardrail' },
    openRepo: { zh: '前往 GitHub Repo', en: 'GitHub Repository' },
    prev: { zh: '上一件', en: 'Prev' },
    next: { zh: '下一件', en: 'Next' },
    zoomHint: { zh: '點擊放大檢視', en: 'Click to zoom' },
  },
  skills: {
    relatedLabel: { zh: '關聯專案（點擊開啟詳情）', en: 'Related Case Studies' },
  },
  credentials: {
    eyebrow: {
      zh: 'CERTIFICATIONS & CREDENTIALS',
      en: 'CERTIFICATIONS & CREDENTIALS',
    },
    title: {
      zh: '官方 AI 專業認證',
      en: 'Official AI Certifications & Badges',
    },
    hint: {
      zh: '點擊證書或徽章檢視高解析原件、驗證連結與關聯實戰專案',
      en: 'Click any credential to inspect full artwork, verification links, and related builds',
    },
    quantDimmedHint: {
      zh: '財務量化視角下 AI 認證柔和降調顯示，移入或點擊仍可完整檢視',
      en: 'Quant Finance view active — AI credentials softly dimmed; hover or click to inspect',
    },
    latestBadge: {
      zh: '最新',
      en: 'LATEST',
    },
    badgeLabel: {
      zh: 'OFFICIAL BADGE',
      en: 'OFFICIAL BADGE',
    },
    badgeShort: {
      zh: 'BADGE',
      en: 'BADGE',
    },
    badgeLabelFull: {
      zh: '官方完課認證徽章',
      en: 'Official Completion Badge',
    },
    badgeTagShort: {
      zh: '官方徽章',
      en: 'Official Badge',
    },
    verifyOfficial: {
      zh: '官方驗證',
      en: 'Verify Official',
    },
    verifyShort: {
      zh: '官方驗證',
      en: 'Verify',
    },
    openPdf: {
      zh: '檢視原始 PDF',
      en: 'Open Original PDF',
    },
    inspectDetail: {
      zh: '放大檢視',
      en: 'Inspect',
    },
    inspectShort: {
      zh: '檢視',
      en: 'Inspect',
    },
    recipientLabel: {
      zh: '受頒者',
      en: 'Presented to',
    },
    issuedLabel: {
      zh: '發證日期',
      en: 'Issued',
    },
    relatedProjectsLabel: {
      zh: '關聯實戰專案',
      en: 'Related Case Studies',
    },
    prev: {
      zh: '上一張',
      en: 'Prev',
    },
    next: {
      zh: '下一張',
      en: 'Next',
    },
    closeLightbox: {
      zh: '關閉證書檢視',
      en: 'Close credential viewer',
    },
  },
  contact: {
    copyEmail: { zh: '複製信箱', en: 'Copy' },
    emailCopied: { zh: '已複製 charles20050428@gmail.com', en: 'Copied charles20050428@gmail.com' },
    cvDownloadToastAi: {
      zh: '已開始下載「AI / AI Agent 開發履歷 PDF」',
      en: 'Downloading AI / AI Agent Resume PDF…',
    },
    cvDownloadToastQuant: {
      zh: '已開始下載「財務工程與量化研究履歷 PDF」',
      en: 'Downloading Quant Finance Resume PDF…',
    },
  },
  search: {
    placeholder: {
      zh: '搜尋專案、技能、認證或經歷（例如：Claude、MCP、Playwright、夏普、Gephi）…',
      en: 'Search projects, skills, certifications, or experience (e.g., Claude, MCP, Playwright, Sharpe)…',
    },
    empty: {
      zh: '找不到符合條件的項目，請嘗試其他關鍵字。',
      en: 'No matching results found. Try another keyword.',
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dsh-threads-tools',
    code: 'PRJ-01',
    category: 'ai-agent',
    categoryTag: 'AI AGENT',
    tracks: ['ai'],
    period: { zh: '2026.10 — 2026.11', en: 'Oct 2026 — Nov 2026' },
    title: {
      zh: 'Threads 自主型 AI Agent 插件 dsh-threads-tools',
      en: 'Autonomous Threads AI Agent Plugin (dsh-threads-tools)',
    },
    summary: {
      zh: 'DeepSeek Harness + Node.js + Playwright 驅動的 7 工具自主執行環境，具備 Persona Evolution 動態人設、防重複額度控管與 18 項單元測試 CI。',
      en: 'Autonomous 7-tool browser execution environment built with DeepSeek Harness, Node.js, and Playwright, featuring Persona Evolution, quota guardrails, and 18 unit tests in CI.',
    },
    metaPills: ['5.5萬 觀看 / 3天', '請求數 -31–38%', '18 Unit Tests + CI'],
    featuredMetrics: [
      { label: { zh: '3 天真實觀看', en: '3-Day Live Views' }, value: { zh: '5.5萬', en: '55,000' }, delta: { zh: '1.5 萬不重複瀏覽者', en: '15K unique viewers' } },
      { label: { zh: '請求數優化', en: 'LLM Call Reduction' }, value: { zh: '-31–38%', en: '-31–38%' }, delta: { zh: '14.9 → 9.3–10.3 次', en: '14.9 → 9.3–10.3 calls' } },
      { label: { zh: '單篇最高表現', en: 'Single-Post Peak' }, value: { zh: '1.78萬', en: '17.8K' }, delta: { zh: '523 個讚・18 項測試', en: '523 likes · 18 CI tests' } },
    ],
    tags: ['DeepSeek Harness', 'Node.js', 'Playwright', 'Tool Calling', 'Persona Evolution', 'GitHub Actions CI'],
    repoUrl: 'https://github.com/charles20050428-design/dsh-threads-tools',
    overview: {
      challenge: {
        zh: '社群平台互動具有高度動態 DOM、頻繁操作風控、重複回覆風險與多輪 Tool Calling 導致的模型請求膨脹。如何讓自主 Agent 在無人值守下維持一致人設、零重複失控並量化壓低模型請求數，是真正落地的難點。',
        en: 'Live social environments combine shifting DOM trees, rate-limit hazards, duplicate-reply risks, and expensive multi-turn tool calls. Deploying an autonomous agent reliably required deterministic tool contracts, adaptive memory, and hard guardrails.',
      },
      solution: {
        zh: '以 Node.js 與 Playwright 將瀏覽、發文、留言與回覆封裝為 7 個自主可呼叫工具，結合動態人設與長期記憶（Persona Evolution），並以基準量測調優決策路徑、實作防重複回覆、每日額度控管與錯誤恢復。',
        en: 'Encapsulated browsing, posting, commenting, and replying into 7 typed Playwright tools driven by DeepSeek Harness, paired with feedback-weighted Persona Evolution, deduplication indexes, daily quotas, and automatic recovery.',
      },
      impactBullets: [
        {
          zh: '真實環境上線運作 3 天累積 5.5 萬次觀看、1.5 萬不重複瀏覽者，單篇最高 1.78 萬觀看、523 個讚。',
          en: 'Live 3-day deployment reached 55,000 views and 15,000 unique viewers, peaking at 17,800 views and 523 likes on a single post.',
        },
        {
          zh: '拆解並精簡工具呼叫與上下文讀取，每則回覆平均模型請求數由 14.9 次降至 9.3–10.3 次（降幅 31–38%）。',
          en: 'Profiled and streamlined tool-calling paths to cut model requests per reply from 14.9 down to 9.3–10.3 (-31% to -38%).',
        },
        {
          zh: '建立 18 項單元測試與 GitHub Actions CI 自動化驗證，確保每次迭代行為穩定可回溯。',
          en: 'Built 18 automated unit tests running on GitHub Actions CI to guarantee predictable regressions-free releases.',
        },
      ],
    },
    architecture: [
      {
        id: 'arch-1',
        step: '01',
        title: { zh: 'Harness 決策與動態人設載入', en: 'Harness Reasoning & Persona Load' },
        summary: { zh: 'DeepSeek Harness 注入互動回饋權重與任務脈絡', en: 'Injects weighted Persona Evolution context & goals' },
        detail: {
          zh: '依據長期互動偏好權重載入精簡人設規格與當輪目標，避免多輪空轉與過度檢索。',
          en: 'Loads distilled persona policy and feedback weights per cycle to prevent redundant reasoning loops.',
        },
        io: { zh: '任務脈絡 + 偏好權重 → 結構化 Tool Call 計畫', en: 'Task brief + weights → Structured tool plan' },
        guardrail: { zh: '精簡回傳欄位與合併查詢，促成模型請求數下降 31–38%', en: 'Trimmed tool payloads & merged reads, driving -31–38% LLM calls' },
      },
      {
        id: 'arch-2',
        step: '02',
        title: { zh: '7 項 Playwright 自主工具層', en: '7-Tool Playwright Plugin Layer' },
        summary: { zh: '將瀏覽、發文、留言與回覆封裝為可驗證原子操作', en: 'Encapsulates browse, post, comment & reply actions' },
        detail: {
          zh: '以 Node.js 與 Playwright 處理瀏覽器會話、等待條件與 DOM 擷取，向上層 Agent 暴露穩定工具介面。',
          en: 'Manages browser sessions, resilient selectors, and deterministic tool contracts in Node.js + Playwright.',
        },
        io: { zh: '工具參數 JSON → 操作回執 + 頁面精簡摘要', en: 'JSON args → Verified status + compact DOM digest' },
        guardrail: { zh: '寫入後強制操作狀態驗證，超時即觸發錯誤恢復', en: 'Post-action DOM verification with bounded recovery' },
      },
      {
        id: 'arch-3',
        step: '03',
        title: { zh: '防重複、每日額度與 CI 保護閘門', en: 'Deduplication, Quota & CI Guardrail' },
        summary: { zh: '執行前檢核已回覆紀錄與每日上限', en: 'Blocks duplicate replies & daily quota overflows' },
        detail: {
          zh: '維護已互動貼文索引與每日配額計數器，在真正送出瀏覽器動作前攔截重複回覆與超額風險。',
          en: 'Checks interacted thread IDs and daily caps before execution, ensuring safe autonomous boundaries.',
        },
        io: { zh: '目標貼文 ID + 動作類型 → Allow / Block + 日誌', en: 'Target ID + action → Allow / Block + audit log' },
        guardrail: { zh: '18 項單元測試覆蓋所有防呆邊界，並接入 GitHub Actions CI', en: '18 unit tests verifying guardrail edge cases in GitHub Actions CI' },
      },
      {
        id: 'arch-4',
        step: '04',
        title: { zh: 'Persona Evolution 記憶回饋演化', en: 'Persona Evolution Feedback Loop' },
        summary: { zh: '回收真實觀看與按讚回饋，持續微調互動策略', en: 'Updates long-term preference weights from live engagement' },
        detail: {
          zh: '追蹤貼文觀看、回覆與按讚表現並沉澱至長期記憶，讓 Agent 持續調整語氣與切入策略。',
          en: 'Feeds real engagement telemetry back into persistent preference memory so future interactions improve over time.',
        },
        io: { zh: '互動數據回饋 → 更新長期記憶與策略權重', en: 'Engagement signals → Updated persona weights' },
        guardrail: { zh: '平滑權重更新，防止單一極端貼文導致人設劇烈漂移', en: 'Smoothed weight updates prevent single-post persona drift' },
      },
    ],
    deepDive: [
      {
        id: 'dd-1',
        badge: { zh: '基準調優', en: 'Benchmark Tuning' },
        title: { zh: '每則回覆模型請求數降低 31–38%', en: 'Cut Per-Reply LLM Requests by 31–38%' },
        description: {
          zh: '透過完整追蹤 Agent 讀取脈絡與工具回傳結構，消除冗餘往返呼叫，讓平均請求次數由 14.9 次穩降至 9.3–10.3 次。',
          en: 'Audited full tool-call traces to eliminate redundant round-trips, lowering mean requests from 14.9 to 9.3–10.3.',
        },
      },
      {
        id: 'dd-2',
        badge: { zh: '防錯設計', en: 'Fault Tolerance' },
        title: { zh: '四層操作防呆＋18 項自動化單元測試', en: '4-Layer Guardrails + 18 Automated Unit Tests' },
        description: {
          zh: '涵蓋防重複回覆、每日額度控管、動作驗證與異常恢復，搭配 GitHub Actions CI 確保自動化流程具可稽核性。',
          en: 'Combines deduplication, daily caps, state checks, and error recovery backed by continuous GitHub Actions verification.',
        },
      },
      {
        id: 'dd-3',
        badge: { zh: '實戰落地', en: 'Live Deployment' },
        title: { zh: '從 MVP 到真實流量：3 天 5.5 萬次觀看', en: 'From MVP to Real Traffic: 55K Views in 3 Days' },
        description: {
          zh: '完整走過開發、測試、部署上線與數據回饋迭代，單篇最高 1.78 萬觀看與 523 讚，驗證端對端交付能力。',
          en: 'Shipped into live production rather than local demos, validating end-to-end engineering and live iteration.',
        },
      },
    ],
    benchmarks: [
      {
        id: 'bm-calls',
        label: { zh: '每則回覆平均模型請求數', en: 'Avg. Model Requests per Reply' },
        beforeLabel: { zh: '優化前基準：14.9 次', en: 'Before: 14.9 calls' },
        afterLabel: { zh: '優化後實測：9.3–10.3 次', en: 'After: 9.3–10.3 calls' },
        beforePct: 100,
        afterPct: 65,
        highlight: { zh: '-31% ~ -38%', en: '-31% to -38%' },
        note: { zh: '直接減少決策步數與冗餘上下文讀取，同步提升回應穩定度與成本效率。', en: 'Streamlined tool orchestration reduces both token cost and execution latency.' },
      },
      {
        id: 'bm-reach',
        label: { zh: '真實環境上線 3 天觸及表現', en: '3-Day Live Deployment Reach' },
        beforeLabel: { zh: '不重複瀏覽者：1.5 萬人', en: 'Unique Viewers: 15,000' },
        afterLabel: { zh: '總累積觀看：5.5 萬次', en: 'Total Views: 55,000' },
        beforePct: 28,
        afterPct: 100,
        highlight: { zh: '單篇最高 1.78 萬觀看 / 523 讚', en: 'Peak 17.8K views / 523 likes' },
        note: { zh: '驗證動態人設記憶與自主工具鏈在真實場域的穩定運行成效。', en: 'Validates autonomous interaction reliability under live audience traffic.' },
      },
    ],
    visuals: [
      {
        id: 'vis-threads-arch',
        src: './assets/arch-threads-agent.svg',
        title: { zh: 'dsh-threads-tools 自主互動閉環架構圖', en: 'dsh-threads-tools Autonomous Loop Architecture' },
        caption: {
          zh: 'DeepSeek Harness → 7 Playwright Tools → 防重複額度與 18 項 CI 閘門 → Persona Evolution 回饋迴圈與請求降幅對照。',
          en: 'DeepSeek Harness → 7 Playwright Tools → Quota & 18-Test CI Gate → Persona Evolution feedback loop & request reduction chart.',
        },
      },
    ],
  },
  {
    id: 'agent-memory-architecture',
    code: 'PRJ-02',
    category: 'ai-agent',
    categoryTag: 'AI AGENT',
    tracks: ['ai'],
    period: { zh: 'Context Engineering · 持續演進', en: 'Context Engineering · Ongoing' },
    title: {
      zh: '個人 Agent 分層記憶與 Skill 架構設計',
      en: 'Layered Memory & Skill Architecture for Personal Agents',
    },
    summary: {
      zh: '以 Context Engineering 建構每輪日誌／長期專案筆記／跨專案偏好三層記憶、按需檢索、自動交接摘要、知識版本取代治理與多工作區隔離。',
      en: 'Context Engineering framework featuring 3-tier memory (session logs, project notes, cross-project preferences), summary-first retrieval, auto handoffs, version governance, and multi-workspace isolation.',
    },
    metaPills: ['3-Tier Memory', 'Auto Handoff', 'Workspace Isolation'],
    featuredMetrics: [
      { label: { zh: '記憶分層架構', en: 'Memory Architecture' }, value: { zh: '3 層', en: '3-Tier' }, delta: { zh: '日誌 / 筆記 / 偏好', en: 'Logs / Notes / Prefs' } },
      { label: { zh: '長對話續接', en: 'Limit Handoff' }, value: { zh: 'Auto', en: 'Auto' }, delta: { zh: '四要素自動交接摘要', en: '4-part handoff digest' } },
      { label: { zh: '隔離與固化', en: 'Isolation & Reuse' }, value: { zh: 'Skills', en: 'Skills' }, delta: { zh: '寫入過濾防上下文污染', en: 'Write filter & isolation' } },
    ],
    tags: ['Context Engineering', '3-Tier Memory', 'On-Demand Retrieval', 'Version Governance', 'Skills (.md)', 'Multi-Workspace Isolation'],
    overview: {
      challenge: {
        zh: '長期協作中，把全部歷史直接塞進 Prompt 會迅速觸及視窗上限並稀釋注意力；缺少版本治理時，API 欄位一旦更名，Agent 常誤用舊規格，或將不同專案的偏好互相污染。',
        en: 'Dumping raw history into prompts bloats context windows and degrades focus; without version governance, renamed API fields trigger stale-spec bugs and cross-project preference leakage.',
      },
      solution: {
        zh: '設計「每輪進度日誌 / 長期專案筆記 / 跨專案使用者偏好」三層記憶與摘要優先的按需檢索流程；接近上下文上限時自動產生結構化交接摘要，並以取代標記治理知識版本、固化可複用 Skills。',
        en: 'Architected 3-tier memory with summary-first on-demand retrieval, automated handoffs near context limits, explicit version-superseding lineage, and multi-workspace Skill crystallization.',
      },
      impactBullets: [
        {
          zh: '接近上下文上限時自動生成交接摘要（目標、進度、排錯紀錄與下一步），確保跨對話任務不中斷。',
          en: 'Automatically generates structured handoff packages (goals, progress, debug log, next steps) near context limits.',
        },
        {
          zh: '決策與規格變更時以新紀錄標示取代關係並保留歷程；系統性核對寫入與檢索版本，根治 API 欄位更名仍誤用舊欄位等情境。',
          en: 'Tracks superseding version links on spec updates, resolving stale-field regressions via write-vs-retrieval lineage audits.',
        },
        {
          zh: '從跨會話高頻操作沉澱可複用工作流（Skills），搭配寫入過濾與多工作區隔離避免上下文串擾。',
          en: 'Promotes repeatable multi-session procedures into portable Skills while preventing cross-workspace contamination.',
        },
      ],
    },
    architecture: [
      {
        id: 'mem-1',
        step: 'L1',
        title: { zh: '每輪進度日誌（Session Logs）', en: 'L1 · Session Progress Logs' },
        summary: { zh: '沉澱每輪任務進度與排錯軌跡', en: 'Captures turn-by-turn progress & debug traces' },
        detail: {
          zh: '每輪對話結束將階段進度與排錯紀錄寫入日誌，保留短期工作上下文，同時過濾無意義輸出。',
          en: 'Logs milestone progress and troubleshooting trails after each turn while filtering transient noise.',
        },
        io: { zh: '每輪操作結果 → 時序進度日誌', en: 'Turn outputs → Chronological session logs' },
        guardrail: { zh: '寫入過濾（Write Filtering）阻擋一次性雜訊進入記憶庫', en: 'Write filtering blocks low-signal noise from polluting memory' },
      },
      {
        id: 'mem-2',
        step: 'L2',
        title: { zh: '長期專案筆記與知識版本治理', en: 'L2 · Versioned Project Notes' },
        summary: { zh: '整理架構決策，變更時標示取代關係保留歷程', en: 'Curates project specs with explicit superseding history' },
        detail: {
          zh: '規格或欄位改版時建立新紀錄標示取代舊紀錄，保留完整演進脈絡，避免檢索到過期規則。',
          en: 'Marks updated specs as superseding prior records while retaining audit history so retrieval selects active truth.',
        },
        io: { zh: '規格變更 → Active / Superseded 版本知識節點', en: 'Spec update → Active/Superseded knowledge nodes' },
        guardrail: { zh: '比對寫入與檢索版本鏈，快速定位 API 欄位更名誤用根因', en: 'Audits write vs. retrieval versions to eliminate stale-field bugs' },
      },
      {
        id: 'mem-3',
        step: 'L3',
        title: { zh: '跨專案偏好與多工作區隔離', en: 'L3 · Cross-Project Prefs & Isolation' },
        summary: { zh: '共享通用工作習慣，嚴格隔離專案脈絡', en: 'Shares personal habits while isolating workspace scopes' },
        detail: {
          zh: '將跨專案一致的互動偏好與單一工作區私有規則分槽管理，徹底防止多專案並行時的上下文串擾。',
          en: 'Separates portable user conventions from workspace-scoped state to stop cross-project bleed.',
        },
        io: { zh: '偏好規則 + Workspace ID → 隔離儲存層', en: 'Preference + Workspace ID → Isolated memory slot' },
        guardrail: { zh: '禁止專案局部設定外溢至全域偏好層', en: 'Enforces strict workspace boundaries against context leakage' },
      },
      {
        id: 'mem-4',
        step: 'L4',
        title: { zh: '按需檢索、交接摘要與 Skill 固化', en: 'L4 · On-Demand Retrieval & Skills' },
        summary: { zh: '回覆前先讀摘要、按需展開原文，成熟流程固化為 Skill', en: 'Summary-first loading, auto handoff & Skill crystallization' },
        detail: {
          zh: '僅於必要時載入原文細節；對話逼近上限時自動封裝交接包，並將跨會話高頻操作提煉為可複用 `.md` Skill。',
          en: 'Loads full records only when relevant, packages limit handoffs automatically, and crystallizes mature workflows into `.md` Skills.',
        },
        io: { zh: '任務意圖 + Context 水位 → 精準脈絡 / 交接包 / Skill', en: 'Intent + context level → Focused context / Handoff / Skill' },
        guardrail: { zh: '交接摘要強制包含目標、進度、排錯紀錄與下一步', en: 'Handoff contract mandates Goal, Progress, Debug Log & Next Step' },
      },
    ],
    deepDive: [
      {
        id: 'ctx-1',
        badge: { zh: '按需檢索', en: 'On-Demand' },
        title: { zh: '摘要優先載入，維持高訊噪比脈絡', en: 'Summary-First Retrieval Keeps Prompts Lean' },
        description: {
          zh: '避免將龐大歷史全文一次倒入視窗，改以索引摘要篩選後按需載入原文，大幅提升長任務推理專注度。',
          en: 'Replaces brute-force history dumps with index-first retrieval, preserving context budget and reasoning precision.',
        },
      },
      {
        id: 'ctx-2',
        badge: { zh: '版本治理', en: 'Root-Cause Debug' },
        title: { zh: '取代關係追蹤解決「舊欄位殘留」除錯難題', en: 'Superseding Lineage Solves Stale-Spec Regressions' },
        description: {
          zh: '遇到 API 欄位更名卻仍輸出舊欄位時，能依版本歷程系統性核對寫入與檢索端，迅速定位並修正根因。',
          en: 'Provides deterministic auditability when specs evolve, catching stale-field retrieval bugs at their root.',
        },
      },
      {
        id: 'ctx-3',
        badge: { zh: '流程複用', en: 'Skill Reuse' },
        title: { zh: 'Skill 固化 + 多工作區隔離', en: 'Skill Crystallization + Workspace Isolation' },
        description: {
          zh: '把反覆驗證過的高效率步驟寫成模組化 `.md` 規範，在不同工作區中安全複用且不互相污染。',
          en: 'Encodes proven workflows as modular `.md` Skills that transfer cleanly without contaminating workspace context.',
        },
      },
    ],
    benchmarks: [
      {
        id: 'bm-ctx',
        label: { zh: '上下文檢索效率：全文傾倒 vs. 摘要優先按需載入', en: 'Context Efficiency: Raw Dump vs. Tiered On-Demand' },
        beforeLabel: { zh: '傳統全文載入（高雜訊 / 易達上限）', en: 'Raw Full-History Dump (High noise)' },
        afterLabel: { zh: '分層摘要索引 → 按需展開原文', en: 'Tiered Summary Index → On-Demand Fetch' },
        beforePct: 100,
        afterPct: 34,
        highlight: { zh: '3 層隔離 + 自動交接', en: '3-Tier Isolation + Auto Handoff' },
        note: { zh: '在完整保留長期決策歷程的前提下，顯著減少每輪無關脈絡負擔。', en: 'Preserves full project memory while keeping active turn prompts focused.' },
      },
    ],
    visuals: [
      {
        id: 'vis-memory-arch',
        src: './assets/arch-tiered-memory.svg',
        title: { zh: '個人 Agent 三層記憶與工作區隔離架構圖', en: '3-Tier Agent Memory & Workspace Isolation Diagram' },
        caption: {
          zh: 'L1 日誌 / L2 版本化專案筆記 / L3 跨專案偏好隔離，結合摘要優先按需檢索、自動交接摘要與 Skill 固化。',
          en: 'L1 Logs / L2 Versioned Notes / L3 Isolated Prefs wired into summary-first retrieval, auto handoffs, and Skill crystallization.',
        },
      },
    ],
  },
  {
    id: 'multi-asset-portfolio',
    code: 'PRJ-03',
    category: 'quant-finance',
    categoryTag: 'FINANCIAL',
    tracks: ['quant'],
    period: { zh: '2025.09 — 2025.12', en: 'Sep 2025 — Dec 2025' },
    title: {
      zh: 'Python 多資產配置系統與量化資料管線',
      en: 'Python Multi-Asset Allocation System & Quant Pipeline',
    },
    summary: {
      zh: '以 Python 建構四層端對端管線：覆蓋 26 檔資產 × 7 賽道「越窄定義優先」去重、日轉週與無風險利率同步，降維 3 群兩階段最大夏普最佳化，無解時自動降級最小變異數。',
      en: 'End-to-end 4-layer Python portfolio pipeline covering 26 assets across 7 narrowest-first deduplicated tracks, weekly compounding + Rf sync, and 3-cluster 2-stage constrained Max Sharpe optimization with automatic Min Variance fallback.',
    },
    metaPills: ['26 Assets × 7 Tracks', '4-Layer Pipeline', 'Max Sharpe + MinVar Fallback'],
    featuredMetrics: [
      { label: { zh: '多資產池規模', en: 'Asset Universe' }, value: { zh: '26 檔', en: '26' }, delta: { zh: '自動化抓取與跨日對齊', en: 'Auto-fetch & aligned' } },
      { label: { zh: '互斥分類規範', en: 'Track Deduplication' }, value: { zh: '7 賽道', en: '7 Tracks' }, delta: { zh: '越窄定義優先去重', en: 'Narrowest-first dedup' } },
      { label: { zh: '最佳化與容錯', en: 'Optimization Engine' }, value: { zh: '2-Stage', en: '2-Stage' }, delta: { zh: '降維 3 群 + 無解降級', en: '3 clusters + Min-Var' } },
    ],
    tags: ['Python', 'Portfolio Optimization', 'Max Sharpe', 'Min Variance Fallback', 'Dimensionality Reduction', 'Risk Modeling'],
    overview: {
      challenge: {
        zh: '跨市場多資產組合在資料與模型端皆充滿陷阱：跨標的休市日錯位、單一資產橫跨多分類造成重複計權、年化無風險利率與週報酬口徑不符，以及直接對 26 檔資產跑夏普最佳化容易過度集中或遇無解情境。',
        en: 'Multi-asset modeling breaks easily on calendar drift, overlapping asset-class double-counting, mismatched risk-free rate units, and single-stage Markowitz optimizers producing concentrated or infeasible solutions.',
      },
      solution: {
        zh: '設計四層自動化 Python 管線：多層欄位清洗與跨日對齊 → 7 賽道「越窄定義優先」去重 → 日報酬複合成週報酬並同步換算年化無風險利率 → 帶下限約束的兩階段最大夏普最佳化（降維 3 群）＋無解自動降級最小變異數。',
        en: 'Engineered a 4-layer Python pipeline: multi-index cleaning & calendar alignment → narrowest-first 7-track deduplication → daily-to-weekly compounding & Rf sync → 3-cluster 2-stage constrained Max Sharpe with Min Variance fallback.',
      },
      impactBullets: [
        {
          zh: '全自動化抓取 26 檔跨類別資產歷史價格，完成多層欄位處理與跨來源時間索引精準對齊。',
          en: 'Automated historical ingestion and multi-index calendar alignment across 26 multi-class assets.',
        },
        {
          zh: '以「越窄定義優先」規則切分 7 賽道，徹底消除同一資產重複計權，確保口徑一致。',
          en: 'Enforced narrowest-definition-first exclusivity across 7 tracks to eliminate double-weighted exposure.',
        },
        {
          zh: '採特徵聚類降維 3 群與帶下限約束之兩階段最大夏普最佳化，改善小樣本穩定性並於無解時自動降級最小變異數，獨立完成英文專題研究報告。',
          en: 'Stabilized small-sample covariance via 3-cluster 2-stage optimization with automatic Min Variance fallback, delivered with a complete English report.',
        },
      ],
    },
    architecture: [
      {
        id: 'q-1',
        step: 'L1',
        title: { zh: '自動化價格擷取與跨日對齊', en: 'L1 · Ingestion & Calendar Alignment' },
        summary: { zh: '自動抓取 26 檔資產並清洗多層欄位與時間索引', en: 'Fetches 26 assets & normalizes multi-index dates' },
        detail: {
          zh: '統一不同市場休市日與多層 DataFrame 欄位，輸出無錯位、可驗證的歷史價格矩陣。',
          en: 'Reconciles cross-exchange holiday differences and multi-level columns into a clean aligned price panel.',
        },
        io: { zh: '26 檔資產代碼 → 跨日對齊價格矩陣', en: '26 tickers → Calendar-aligned price matrix' },
        guardrail: { zh: '內建缺漏值與樣本長度防錯檢查，阻斷異常資料進入模型', en: 'Pre-flight missing-value & history-length checks' },
      },
      {
        id: 'q-2',
        step: 'L2',
        title: { zh: '7 賽道歸戶與「越窄定義優先」去重', en: 'L2 · 7-Track Narrowest-First Dedup' },
        summary: { zh: '確保每檔資產互斥歸屬唯一賽道，杜絕重複計權', en: 'Enforces mutually exclusive assignment across 7 tracks' },
        detail: {
          zh: '當標的同時符合寬泛類別與細分賽道時，強制優先歸入最窄定義賽道，維持主檔分類嚴謹。',
          en: 'Resolves taxonomy overlaps by assigning each ticker strictly to its narrowest matching track.',
        },
        io: { zh: '資產屬性規範 → 互斥 7 賽道歸戶表', en: 'Taxonomy rules → Mutually exclusive 7-track map' },
        guardrail: { zh: '資產總數守恆驗證（Sum = 26），確保零重複、零遺漏', en: 'Conservation check guarantees exact 1-to-1 mapping of all 26 assets' },
      },
      {
        id: 'q-3',
        step: 'L3',
        title: { zh: '日轉週複合與無風險利率同步', en: 'L3 · Weekly Compounding & Rf Sync' },
        summary: { zh: '日報酬複合成週報酬，同步轉換年化無風險利率', en: 'Compounds daily to weekly returns & matches Rf basis' },
        detail: {
          zh: '確保報酬率與無風險利率皆處於相同週頻口徑，避免利率單位錯誤扭曲夏普比率計算。',
          en: 'Synchronizes weekly compounded returns with weekly-equivalent risk-free rates for accurate Sharpe computation.',
        },
        io: { zh: '日頻價格 + 年化無風險利率 → 週頻超額報酬', en: 'Daily prices + annual Rf → Weekly excess returns' },
        guardrail: { zh: '強制頻率口徑一致化檢核，防止直接減去年化利率', en: 'Frequency-parity guard prevents annual-vs-weekly mismatch' },
      },
      {
        id: 'q-4',
        step: 'L4',
        title: { zh: '降維 3 群兩階段最大夏普＋無解降級', en: 'L4 · 2-Stage Max Sharpe + Fallback' },
        summary: { zh: '先解各賽道權重，再降維 3 群二次求解並歸一化', en: 'Intra-track weights → 3-cluster optimization → Min-Var fallback' },
        detail: {
          zh: '設定權重下限防止集中度過高；兩階段降維提升小樣本估計穩定度，若限制下無可行解即自動降級為最小變異數配置。',
          en: 'Enforces lower-bound floors against concentration, compresses into 3 feature clusters for robust covariance estimation, and falls back to Min Variance when infeasible.',
        },
        io: { zh: '週頻報酬 + 下限約束 → 歸一化配置權重（Sum = 1）', en: 'Weekly returns + floors → Normalized portfolio weights' },
        guardrail: { zh: '無解邊界自動降級 Min-Variance，保證管線 100% 穩定收斂輸出', en: 'Automatic Min-Variance fallback guarantees feasible output under all regimes' },
      },
    ],
    deepDive: [
      {
        id: 'q-dd-1',
        badge: { zh: '分類去重', en: 'Data Governance' },
        title: { zh: '7 賽道「越窄定義優先」消除重複計權', en: 'Narrowest-Definition-First Taxonomy Exclusivity' },
        description: {
          zh: '從主檔資料治理角度解決跨主題分類重疊問題，確保各賽道風險敞口互斥且可稽核。',
          en: 'Eliminates overlapping risk exposure across 7 tracks via deterministic precedence rules.',
        },
      },
      {
        id: 'q-dd-2',
        badge: { zh: '降維穩定', en: 'Robust Estimation' },
        title: { zh: '聚類降維 3 群 + 下限約束抑制小樣本極端解', en: '3-Cluster Dimensionality Reduction + Weight Floors' },
        description: {
          zh: '先求解各賽道內部權重，再聚類降維成 3 群進行二次最佳化與歸一化，降低共變異數雜訊敏感度。',
          en: 'Hierarchical 2-stage allocation mitigates small-sample covariance instability and extreme corner solutions.',
        },
      },
      {
        id: 'q-dd-3',
        badge: { zh: '邊界容錯', en: 'Boundary Fallback' },
        title: { zh: '求解無解時自動降級最小變異數配置', en: 'Automatic Fallback to Minimum Variance' },
        description: {
          zh: '在市場超額報酬全面轉負等極端情境下不報錯中斷，而是平滑切換至最小變異數配置，完整覆蓋模型邊界。',
          en: 'Gracefully handles adverse market regimes where Max Sharpe is infeasible by switching to Minimum Variance.',
        },
      },
    ],
    benchmarks: [
      {
        id: 'bm-q-dim',
        label: { zh: '階層降維：壓縮二次最佳化估計自由度', en: 'Hierarchical Compression of Optimization Dimensions' },
        beforeLabel: { zh: '原始資產維度：26 檔（高共變異雜訊）', en: 'Raw Assets: 26 dims (High covariance noise)' },
        afterLabel: { zh: '階層收斂：7 賽道 → 3 特徵聚類群', en: 'Compressed: 7 tracks → 3 feature clusters' },
        beforePct: 100,
        afterPct: 27,
        highlight: { zh: '26 → 7 賽道 → 3 群', en: '26 → 7 Tracks → 3 Clusters' },
        note: { zh: '顯著改善小樣本估計穩定性，搭配無解自動降級確保穩定交付。', en: 'Improves small-sample robustness alongside guaranteed solver feasibility.' },
      },
    ],
    visuals: [
      {
        id: 'vis-quant-pipeline',
        src: './assets/arch-multi-asset-pipeline.svg',
        title: { zh: '26 檔多資產四層管線與效率前緣降級圖', en: '26-Asset 4-Layer Pipeline & Efficient Frontier Fallback' },
        caption: {
          zh: '四層清洗去重流程、26 → 7 → 3 階層降維漏斗，以及帶約束 Max Sharpe 與無解自動降級 Min-Variance 示意。',
          en: '4-layer deduplication pipeline, 26 → 7 → 3 dimensionality funnel, and constrained Max Sharpe with Min-Variance fallback.',
        },
      },
    ],
  },
  {
    id: 'twse-quant-study',
    code: 'PRJ-04',
    category: 'quant-finance',
    categoryTag: 'FINANCIAL',
    tracks: ['quant'],
    period: { zh: '財務工程量化研究專題', en: 'Quantitative Finance Research' },
    title: {
      zh: '台股量化市場研究與異常檢核專題',
      en: 'TWSE Quantitative Market Research & Anomaly Audit',
    },
    summary: {
      zh: '分析 100 檔上市個股三年日資料：30 日滾動高階動差與 Jarque-Bera 檢定（98/100 拒絕常態）、OLS 同期與跨期多因子迴歸（僅 beta 顯著 p=0.018）及 KMeans 離群值排查。',
      en: 'Empirical study of 100 TWSE stocks over 3 years of daily data: 30-day rolling moments & Jarque-Bera tests (98/100 reject normality), contemporaneous vs. out-of-sample OLS (only beta survives, p=0.018), and KMeans outlier forensics.',
    },
    metaPills: ['JB 98/100', 'OLS beta p=0.018', 'KMeans >300% Audit'],
    featuredMetrics: [
      { label: { zh: '拒絕常態分布', en: 'Non-Normal Equities' }, value: { zh: '98 / 100', en: '98 / 100' }, delta: { zh: 'Jarque-Bera 檢定', en: 'Jarque-Bera test' } },
      { label: { zh: '跨期顯著因子', en: 'OOS Market Beta' }, value: { zh: 'p = 0.018', en: 'p = 0.018' }, delta: { zh: '統計顯著≠可預測', en: 'Rigorous OOS check' } },
      { label: { zh: '極端離群值排查', en: 'Outlier Forensics' }, value: { zh: '>300%', en: '>300%' }, delta: { zh: '回溯揪出 2 檔暴漲股', en: 'Traced to 2 stocks' } },
    ],
    tags: ['Python', 'Jarque-Bera Test', 'OLS Regression', 'KMeans Clustering', 'Outlier Forensics', 'Hypothesis Testing'],
    overview: {
      challenge: {
        zh: '實務金融分析常因預設「報酬常態分布」、混淆「同期相關與跨期預測力」，或忽略極端樣本對分群群心的扭曲，導致風控與投資結論失真。',
        en: 'Financial studies routinely break down when assuming Gaussian returns, confusing in-sample fit with forward predictability, or allowing extreme outliers to warp unsupervised cluster centroids.',
      },
      solution: {
        zh: '以 100 檔上市台股三年日資料建立三階段驗證流程：30 日滾動高階動差與 Jarque-Bera 檢定 → 台灣加權指數同期／下一期多因子 OLS 對照 → 標準化 KMeans 分群結合前置缺漏值與離群值檢核。',
        en: 'Built a reproducible 3-stage audit across 100 TWSE stocks: 30-day rolling higher moments + Jarque-Bera → contemporaneous vs. next-period TAIEX OLS → Z-scored KMeans paired with automated pre-flight outlier screening.',
      },
      impactBullets: [
        {
          zh: '98/100 檔個股於 Jarque-Bera 檢定中顯著拒絕常態分布，具體證實金融市場厚尾與偏態風險。',
          en: '98 of 100 stocks rejected Gaussian normality under Jarque-Bera testing, evidencing pervasive fat tails and skewness.',
        },
        {
          zh: '同期與下一期多因子 OLS 對照顯示僅市場因子 beta 維持跨期顯著（p=0.018），落實嚴謹的樣本外泛化判讀標準。',
          en: 'Parallel contemporaneous vs. next-period OLS confirmed only beta remained out-of-sample significant (p=0.018).',
        },
        {
          zh: '於 KMeans 分群察覺單一群組平均報酬逾 300% 時主動回溯底層個股，揪出 2 檔極端暴漲股主導群心，並將缺漏值與離群值檢核內建為前置程序。',
          en: 'Traced an anomalous >300% KMeans cluster return down to 2 extreme outlier tickers and embedded automated pre-flight screening.',
        },
      ],
    },
    architecture: [
      {
        id: 'tw-1',
        step: '01',
        title: { zh: '事前資料健檢與防錯篩查', en: '01 · Pre-Flight Data Audit' },
        summary: { zh: '於建模前掃描 100 檔個股之缺漏值、樣本過短與極端異常', en: 'Screens 100 stocks for missing dates, short samples & spikes' },
        detail: {
          zh: '先確保原始日資料品質，標記異常值與不完整區間，從源頭防止髒資料進入統計報表。',
          en: 'Validates sample completeness and flags extreme jumps before downstream modeling begins.',
        },
        io: { zh: '100 檔三年日資料 → 品質驗證資料集 + 異常標記', en: '100-stock 3Y panel → Clean panel + anomaly flags' },
        guardrail: { zh: '將缺漏值與極端值檢核固化為管線第一道必經關卡', en: 'Hardcoded pre-flight checks stop bad series at entry' },
      },
      {
        id: 'tw-2',
        step: '02',
        title: { zh: '30 日滾動高階動差與 Jarque-Bera 檢定', en: '02 · Rolling Moments & Jarque-Bera' },
        summary: { zh: '量化報酬、波動、偏態與峰態，驗證常態假設是否成立', en: 'Computes 30D rolling skew/kurtosis & JB normality tests' },
        detail: {
          zh: '檢定結果 98/100 檔顯著拒絕常態假設，為風險管理與精算模型修正厚尾假設提供實證依據。',
          en: 'Confirms 98/100 stocks reject normality, guiding tail-risk and actuarial assumption adjustments.',
        },
        io: { zh: '日報酬序列 → 滾動動差特徵 + 98% 非態實證', en: 'Daily returns → Moment features + 98% non-normality' },
        guardrail: { zh: '先驗證假設成立條件，拒絕盲目套用常態近似', en: 'Verifies statistical assumptions before model deployment' },
      },
      {
        id: 'tw-3',
        step: '03',
        title: { zh: '加權指數同期與跨期 OLS 多因子驗證', en: '03 · In-Sample vs. OOS OLS' },
        summary: { zh: '對照同期解釋力與下一期預測力（僅 beta p=0.018 顯著）', en: 'Contrasts contemporaneous fit vs. next-period significance' },
        detail: {
          zh: '以台灣加權指數為市場因子建立嚴格跨期檢驗，確認「統計顯著不等於可預測」，避免過度擬合解讀。',
          en: 'Separates in-sample fit from next-period generalization, confirming only market beta holds (p=0.018).',
        },
        io: { zh: '個股報酬 + 加權指數因子 → 同期/跨期顯著性矩陣', en: 'Returns + TAIEX factor → In-sample vs. OOS matrix' },
        guardrail: { zh: '嚴格區分期數以杜絕前視偏誤（Look-Ahead Bias）', en: 'Strict lag alignment prevents look-ahead bias' },
      },
      {
        id: 'tw-4',
        step: '04',
        title: { zh: 'KMeans 非監督分群與離群值歸因', en: '04 · KMeans & Outlier Forensics' },
        summary: { zh: '標準化特徵分群並追查 >300% 異常群心之底層來源', en: 'Z-scored clustering + raw-member audit of >300% mean' },
        detail: {
          zh: '對單一群組 >300% 異常高報酬保持警覺，逐檔回溯查出由 2 檔極端暴漲股拉高平均，避免錯誤投資歸因。',
          en: 'Audits cluster constituents when averages spike >300%, isolating 2 extreme outliers skewing the centroid.',
        },
        io: { zh: '標準化特徵 → 穩健分群結論 + 離群值歸因報告', en: 'Standardized features → Robust clusters + outlier report' },
        guardrail: { zh: '對任何異常亮眼統計指標一律回溯底層樣本與中位數', en: 'Mandates constituent-level inspection on anomalous means' },
      },
    ],
    deepDive: [
      {
        id: 'tw-dd-1',
        badge: { zh: '假設驗證', en: 'Distributions' },
        title: { zh: '98/100 檔拒絕常態——以實證修正風險假設', en: '98/100 Non-Normal — Challenging Gaussian Defaults' },
        description: {
          zh: '透過 30 日滾動偏態、峰態與 Jarque-Bera 檢定具體量化台股厚尾特徵，呼應精算與風險理論對極端損失的重視。',
          en: 'Quantifies skewness and excess kurtosis across 100 stocks, informing conservative risk and actuarial modeling.',
        },
      },
      {
        id: 'tw-dd-2',
        badge: { zh: '跨期紀律', en: 'Out-of-Sample' },
        title: { zh: '僅 Beta 跨期顯著（p = 0.018）', en: 'Only Market Beta Survives Out-of-Sample (p = 0.018)' },
        description: {
          zh: '落實「樣本內顯著不等於下一期可預測」的研究準則，確保因子判讀經得起跨期檢驗。',
          en: 'Enforces out-of-sample discipline so contemporaneous correlation is never mistaken for predictive alpha.',
        },
      },
      {
        id: 'tw-dd-3',
        badge: { zh: '異常排查', en: 'Data QA' },
        title: { zh: '主動揪出 >300% 群心背後的 2 檔極端個股', en: 'Exposing 2 Extreme Outliers Behind a >300% Cluster' },
        description: {
          zh: '不輕信表面平均數字，回溯原始樣本找出主導群心的兩檔極端個股，並將事前檢核內建為每次分析標準程序。',
          en: 'Instinctively drills into raw records whenever summary statistics look too good, turning findings into automated guards.',
        },
      },
    ],
    benchmarks: [
      {
        id: 'bm-jb',
        label: { zh: 'Jarque-Bera 常態性檢定結果（100 檔上市個股）', en: 'Jarque-Bera Normality Test (100 TWSE Stocks)' },
        beforeLabel: { zh: '未拒絕常態假設：2 檔（2%）', en: 'Fail to Reject Normality: 2 stocks (2%)' },
        afterLabel: { zh: '顯著拒絕常態假設：98 檔（98%）', en: 'Reject Normality: 98 stocks (98%)' },
        beforePct: 2,
        afterPct: 98,
        highlight: { zh: '98% 具厚尾／偏態特徵', en: '98% Non-Normal / Fat-Tailed' },
        note: { zh: '三年日資料實證清楚顯示常態近似不足以刻畫個股極端波動風險。', en: 'Empirical 3-year daily evidence against naive Gaussian risk models.' },
      },
    ],
    visuals: [
      {
        id: 'vis-twse-audit',
        src: './assets/chart-twse-quant.svg',
        title: { zh: '台股 100 檔厚尾檢定、OLS 與離群值排查圖', en: 'TWSE 100-Stock Fat-Tail, OLS & Outlier Audit Visual' },
        caption: {
          zh: '對照實證厚尾分配（98/100 拒絕常態）、同期與跨期 OLS（僅 beta p=0.018 顯著）及 KMeans >300% 兩檔極端離群值。',
          en: 'Empirical fat-tail curve (98/100 non-normal), in-sample vs. OOS OLS (only beta p=0.018), and 2 extreme KMeans outliers.',
        },
      },
    ],
  },
  {
    id: 'gephi-network-analysis',
    code: 'PRJ-05',
    category: 'network-data',
    categoryTag: 'DATA',
    tracks: ['quant', 'ai'],
    period: { zh: '社會網絡與空間拓樸專題', en: 'Graph & Spatial Network Study' },
    title: {
      zh: '都市路網與旅遊美食社會網絡分析 Gephi',
      en: 'Urban Street & Culinary Semantic Network Analysis (Gephi)',
    },
    summary: {
      zh: '萬華區都市路網 770 節點 / 1,219 邊（Modularity 0.8489，16 社群）與台北旅遊美食 45 文檔 / 56 節點 6 社群結構化分析與 ForceAtlas2 視覺化對比。',
      en: 'Graph analytics in Gephi comparing Wanhua’s 770-node, 1,219-edge street grid (Modularity 0.8489, 16 clusters) and a 45-doc, 56-node Taipei culinary semantic network (6 communities) with ForceAtlas2 visuals.',
    },
    metaPills: ['770 Nodes / 1,219 Edges', 'Modularity 0.8489', '6 Semantic Communities'],
    featuredMetrics: [
      { label: { zh: '萬華路網規模', en: 'Wanhua Urban Grid' }, value: { zh: '770 節點', en: '770 Nodes' }, delta: { zh: '1,219 邊・Modularity 0.8489', en: '1,219 edges · Mod 0.8489' } },
      { label: { zh: '語意共現網絡', en: 'Semantic Graph' }, value: { zh: '56 節點', en: '56 Nodes' }, delta: { zh: '45 文檔・303 邊・6 社群', en: '45 docs · 303 edges · 6 clusters' } },
      { label: { zh: '核心橋接樞紐', en: 'Top Bridge Hub' }, value: { zh: 'BC 0.376', en: 'BC 0.376' }, delta: { zh: '「夜市」加權度數 83', en: '"Night Market" wDeg 83' } },
    ],
    tags: ['Gephi', 'Graph Theory', 'Betweenness Centrality', 'Modularity', 'ForceAtlas2', 'Data Visualization'],
    overview: {
      challenge: {
        zh: '如何從複雜都市街道拓樸與非結構化旅遊美食文本中，量化找出最具跨區橋接影響力的樞紐節點與自然聚落邊界，並以高可讀性的網絡圖呈現？',
        en: 'How to quantitatively extract high-leverage bridge hubs and natural community structures from both urban street topologies and unstructured travel text, and make them visually intuitive?',
      },
      solution: {
        zh: '建置標準化 GEXF／CSV 節點邊表，透過 Gephi 計算中介中心性（Betweenness Centrality）、加權度數與 Modularity 社群偵測，並對照不同 ForceAtlas2 參數呈現清晰社群結構。',
        en: 'Built weighted GEXF/CSV schemas, computed Betweenness Centrality, Weighted Degree, and Louvain Modularity in Gephi, and benchmarked ForceAtlas2 layout parameters.',
      },
      impactBullets: [
        {
          zh: '萬華都市路網（770 節點、1,219 邊、平均度數 3.166）：偵測出 16 個高度模組化街廓社群（Modularity = 0.8489），精準定位「西園路一段 × 大理街」（BC 63,862）等核心主幹路口。',
          en: 'Wanhua Street Grid (770 nodes, 1,219 edges, avg deg 3.166): uncovered 16 communities (Modularity 0.8489), pinpointing Xiyuan Rd Sec 1 × Dali St (BC 63,862) as top traffic hub.',
        },
        {
          zh: '台北／台灣旅遊美食網絡（45 文檔、56 詞、303 邊、密度 0.1968）：偵測出 6 大主題與區域社群（Modularity = 0.4436），「夜市」（wDeg 83、正規化 BC 0.3765）、「捷運」、「老街」為跨群橋樑。',
          en: 'Culinary Semantic Graph (45 docs, 56 terms, 303 edges, density 0.1968): detected 6 clusters (Modularity 0.4436), bridged by Night Market (wDeg 83, norm BC 0.3765), MRT, and Old Streets.',
        },
        {
          zh: '產出 3 張高解析網絡分析與 ForceAtlas2 對比圖（點選「數據視覺」分頁可放大檢視）。',
          en: 'Delivered 3 high-resolution network & ForceAtlas2 comparison figures (zoomable in the Evidence tab).',
        },
      ],
    },
    architecture: [
      {
        id: 'gp-1',
        step: '01',
        title: { zh: '節點與邊表建置（GEXF / CSV）', en: '01 · Node & Edge Schema Build' },
        summary: { zh: '將空間交叉口與 45 篇文本詞彙共現轉為帶權圖檔', en: 'Converts street junctions & 45-doc co-occurrences to GEXF' },
        detail: {
          zh: '整理路網拓樸邊表與旅遊美食關鍵詞權重，清理重複邊並驗證連通結構。',
          en: 'Standardizes weighted node/edge tables and removes duplicate artifacts prior to graph metrics.',
        },
        io: { zh: '空間/文本原始表 → GEXF 圖檔', en: 'Raw spatial/text tables → Clean GEXF graphs' },
      },
      {
        id: 'gp-2',
        step: '02',
        title: { zh: '中心性與 Modularity 社群運算', en: '02 · Centrality & Modularity' },
        summary: { zh: '計算 Betweenness Centrality、加權度數與社群切分', en: 'Computes Betweenness, Weighted Degree & Louvain Modularity' },
        detail: {
          zh: '萬華路網獲 Modularity 0.8489（16 社群）；美食語意網絡獲 0.4436（6 社群），並產出 Top 10 樞紐節點 JSON 統計摘要。',
          en: 'Yielded Modularity 0.8489 (16 clusters) on urban streets and 0.4436 (6 clusters) on semantic text with ranked hub JSON outputs.',
        },
        io: { zh: 'GEXF 圖檔 → 中心性排名 + 社群標籤', en: 'GEXF topology → Ranked centralities + cluster IDs' },
      },
      {
        id: 'gp-3',
        step: '03',
        title: { zh: 'ForceAtlas2 佈局調校與視覺化', en: '03 · ForceAtlas2 Visual Synthesis' },
        summary: { zh: '對照力導向演算法參數，強化社群邊界與核心樞紐辨識', en: 'Benchmarks ForceAtlas2 settings for cluster legibility' },
        detail: {
          zh: '以節點尺寸編碼中介中心性、色彩編碼社群歸屬，輸出高解析對比圖表輔助口頭與簡報敘事。',
          en: 'Encodes centrality in node scale and communities in color, producing side-by-side layout comparisons.',
        },
        io: { zh: '指標數據 → 高解析網絡圖與對比視覺', en: 'Graph metrics → High-res network & comparison visuals' },
      },
    ],
    deepDive: [
      {
        id: 'gp-dd-1',
        badge: { zh: '空間拓樸', en: 'Spatial Grid' },
        title: { zh: '西園路一段沿線主導萬華前三大橋接路口', en: 'Xiyuan Rd Sec 1 Dominates Top 3 Bridge Junctions' },
        description: {
          zh: '「西園路一段 × 大理街」（BC 63,862）、「和平西路三段 × 西園路一段」（BC 62,177）、「艋舺大道 × 西園路一段」（BC 56,460）清楚勾勒區域交通骨幹。',
          en: 'Top 3 betweenness intersections all align along Xiyuan Rd Sec 1, objectively surfacing Wanhua’s core traffic spine.',
        },
      },
      {
        id: 'gp-dd-2',
        badge: { zh: '語意社群', en: 'Semantic Clusters' },
        title: { zh: '自然浮現 6 大台灣旅遊美食生活圈', en: '6 Cohesive Regional & Thematic Culinary Clusters' },
        description: {
          zh: '涵蓋台北夜市小吃（17詞）、文青商圈伴手禮（12詞）、北台灣山海老街（10詞）與台南、高雄、台中三都子群。',
          en: 'Cleanly partitions Taipei Night Markets (17), Artisan/Souvenirs (12), Northern Old Streets (10), plus Tainan, Kaohsiung, and Taichung.',
        },
      },
    ],
    benchmarks: [
      {
        id: 'bm-gephi-mod',
        label: { zh: '雙網絡社群模組度（Modularity）比較', en: 'Modularity Comparison Across Both Graphs' },
        beforeLabel: { zh: '台北旅遊美食語意網絡（6 社群）：0.4436', en: 'Culinary Semantic Graph (6 clusters): 0.4436' },
        afterLabel: { zh: '萬華都市路網拓樸（16 社群）：0.8489', en: 'Wanhua Street Topology (16 clusters): 0.8489' },
        beforePct: 44,
        afterPct: 85,
        highlight: { zh: '0.8489 高度模組化', en: '0.8489 High Modularity' },
        note: { zh: '空間街道受地理鄰接約束呈現高模組度；文本語意因「夜市 / 捷運」跨區共現具較高連結密度（0.1968）。', en: 'Spatial adjacency yields high modularity, whereas shared hub terms create denser semantic connectivity (0.1968).' },
      },
    ],
    visuals: [
      {
        id: 'vis-travel',
        src: './assets/gephi-travel-network.png',
        title: { zh: '台北／台灣旅遊美食語意網絡圖', en: 'Taipei & Taiwan Culinary Semantic Network' },
        caption: {
          zh: '56 節點、303 邊、6 大社群（Modularity = 0.4436），「夜市」為全圖核心橋接節點。',
          en: '56 nodes, 303 edges, 6 semantic communities (Modularity 0.4436) anchored by Night Market.',
        },
      },
      {
        id: 'vis-wanhua',
        src: './assets/gephi-wanhua-network.png',
        title: { zh: '萬華區都市路網拓樸社群圖', en: 'Wanhua Urban Street Topology Graph' },
        caption: {
          zh: '770 個路口節點、1,219 條路段邊、16 個街廓社群（Modularity = 0.8489）。',
          en: '770 street nodes, 1,219 edges, and 16 detected neighborhood clusters (Modularity 0.8489).',
        },
      },
      {
        id: 'vis-compare',
        src: './assets/gephi-wanhua-comparison.png',
        title: { zh: '萬華路網 ForceAtlas2 佈局對比圖', en: 'ForceAtlas2 Layout Parameter Comparison' },
        caption: {
          zh: '比較不同 ForceAtlas2 參數下萬華路網的社群分離度與主幹節點視覺表現。',
          en: 'Side-by-side evaluation of ForceAtlas2 layout tuning on cluster separation and hub readability.',
        },
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'skill-ai-agent',
    code: 'SKL-01',
    track: 'ai',
    title: { zh: 'AI Agent 與 Context 工程', en: 'AI Agent & Context Engineering' },
    stackSummary: 'DeepSeek Harness / Tool & Plugin 封裝 / Prompt & Context 設計 / 分層記憶檢索 / Skill 固化 / AI 規範文件 (.md)',
    applicationCase: {
      zh: '實戰落地於 dsh-threads-tools 7 工具自主插件與個人多工作區三層記憶系統，兼顧動態演化與上下文防污染。',
      en: 'Applied directly in dsh-threads-tools (7 autonomous tools) and personal 3-tier memory + Skill architecture.',
    },
    skills: [
      { name: 'Tool / Plugin 封裝', detail: { zh: '封裝 7 項可自主呼叫工具並整合操作狀態驗證', en: 'Encapsulated 7 autonomous tools with state verification' } },
      { name: '分層記憶與按需檢索', detail: { zh: '日誌／專案筆記／跨專案偏好三層分離與自動交接摘要', en: '3-tier logs/notes/preferences + automatic limit handoff' } },
      { name: 'Skill 固化與規範 (.md)', detail: { zh: '將跨會話高頻工作流沉澱為可複用規範文件', en: 'Crystallizing repeatable workflows into portable `.md` specs' } },
    ],
    relatedProjectIds: ['dsh-threads-tools', 'agent-memory-architecture'],
  },
  {
    id: 'skill-fineng',
    code: 'SKL-02',
    track: 'quant',
    title: { zh: '財務工程與精算數理', en: 'Financial Engineering & Actuarial Math' },
    stackSummary: '財務工程 / 保險精算 / 保險數理 / 風險理論 / 投資組合配置 / 限制條件最佳化 (Max Sharpe & Min Variance)',
    applicationCase: {
      zh: '本科數理訓練結合實務建模，完成 26 檔資產 × 7 賽道去重與帶下限約束的兩階段最大夏普最佳化系統。',
      en: 'Academic training applied in the 26-asset, 7-track constrained Max Sharpe optimizer with Min Variance fallback.',
    },
    skills: [
      { name: '限制條件最佳化', detail: { zh: '帶下限約束兩階段最大夏普與無解自動降級最小變異數', en: '2-stage constrained Max Sharpe + automatic Min-Var fallback' } },
      { name: '風險理論與保險數理', detail: { zh: '厚尾風險判讀、利率頻率換算與精算模型邏輯核對', en: 'Tail-risk interpretation, rate conversion & model verification' } },
      { name: '跨來源資料口徑治理', detail: { zh: '跨標的交易日對齊與「越窄定義優先」去重歸戶', en: 'Cross-calendar alignment & narrowest-first deduplication' } },
    ],
    relatedProjectIds: ['multi-asset-portfolio'],
  },
  {
    id: 'skill-quant-stats',
    code: 'SKL-03',
    track: 'quant',
    title: { zh: '機率統計與機器學習基礎', en: 'Statistics, Econometrics & ML' },
    stackSummary: '機率統計 / 線性代數 / Jarque-Bera 假設檢定 / OLS 多因子迴歸 / KMeans 非監督分群 / 機器學習基礎',
    applicationCase: {
      zh: '於 100 檔上市台股三年日資料研究中實踐高階動差檢定、跨期泛化驗證與異常離群值根因回溯。',
      en: 'Applied across 100 TWSE stocks for Jarque-Bera normality tests, out-of-sample OLS, and KMeans outlier forensics.',
    },
    skills: [
      { name: '分配與假設檢定', detail: { zh: '30 日滾動高階動差與 Jarque-Bera 常態檢定（98/100 拒絕）', en: '30D rolling moments & Jarque-Bera tests (98/100 rejected)' } },
      { name: '跨期 OLS 迴歸驗證', detail: { zh: '對照同期與下一期多因子迴歸（僅 beta 跨期顯著 p=0.018）', en: 'Contemporaneous vs. next-period OLS (only beta p=0.018)' } },
      { name: '非監督分群與異常歸因', detail: { zh: '標準化 KMeans 分群並揪出 >300% 群心背後的 2 檔極端值', en: 'Z-scored KMeans uncovering 2 extreme stocks behind >300% cluster' } },
    ],
    relatedProjectIds: ['twse-quant-study', 'multi-asset-portfolio'],
  },
  {
    id: 'skill-dev',
    code: 'SKL-04',
    track: 'all',
    title: { zh: '程式開發與流程自動化', en: 'Programming & Workflow Automation' },
    stackSummary: 'Python / Node.js / Playwright / 模型 API 串接 / C++ / VBA / Excel / PowerPoint / Word',
    applicationCase: {
      zh: '橫跨瀏覽器自動化插件開發、四層量化資料管線與商務報表整理，將例行作業標準化與自動化。',
      en: 'Spans Playwright browser plugins, Python quantitative pipelines, and Excel/VBA analytical reporting.',
    },
    skills: [
      { name: 'Python 資料與量化管線', detail: { zh: '端對端資料擷取、多層欄位清洗、統計檢定與最佳化建模', en: 'End-to-end ingestion, multi-index cleaning & modeling' } },
      { name: 'Node.js & Playwright', detail: { zh: '動態網頁操作封裝、會話狀態管理與模型 API 串接', en: 'Browser automation plugins, session handling & LLM API integration' } },
      { name: 'C++ / VBA / Office 報表', detail: { zh: '演算法實作、試算表資料彙整與專題簡報交付', en: 'Algorithmic foundations, VBA automation & structured decks' } },
    ],
    relatedProjectIds: ['dsh-threads-tools', 'multi-asset-portfolio'],
  },
  {
    id: 'skill-reliability',
    code: 'SKL-05',
    track: 'all',
    title: { zh: '測試、除錯與工程可靠性', en: 'Testing, Debugging & Reliability' },
    stackSummary: '單元測試 (18 Tests) / GitHub Actions CI / 錯誤恢復與日誌追蹤 / 效能基準優化 / 異常離群值排查 / 事前防錯設計',
    applicationCase: {
      zh: '貫穿所有專案的核心習慣：從 dsh-threads-tools 18 項 CI 測試與請求調優，到金融模型邊界降級與前置資料篩查。',
      en: 'Shared engineering discipline across all builds: CI-tested guardrails, request benchmarking, and pre-flight data checks.',
    },
    skills: [
      { name: '單元測試與 CI', detail: { zh: '建立 18 項單元測試與 GitHub Actions 自動化檢核', en: '18 unit tests wired into GitHub Actions CI' } },
      { name: '效能基準量測', detail: { zh: '剖析工具呼叫路徑將模型請求數降低 31–38%', en: 'Trace profiling delivering 31–38% fewer LLM calls' } },
      { name: '根因定位與事前防錯', detail: { zh: '追蹤 API 欄位更名殘留與極端離群值，將檢核固化於程式', en: 'Root-cause tracing on stale specs & extreme outliers' } },
    ],
    relatedProjectIds: ['dsh-threads-tools', 'agent-memory-architecture', 'twse-quant-study'],
  },
  {
    id: 'skill-network',
    code: 'SKL-06',
    track: 'quant',
    title: { zh: '社會網絡分析與研究交付', en: 'Network Science & Research Delivery' },
    stackSummary: 'Gephi / Betweenness Centrality / Modularity 社群偵測 / ForceAtlas2 / 資料清洗驗證 / 英文專題報告',
    applicationCase: {
      zh: '運用圖論指標剖析萬華 770 節點路網與台北 45 篇旅遊美食語意社群，並具獨立撰寫英文量化專題報告經驗。',
      en: 'Graph topology and community analytics across urban streets and semantic corpora, plus English technical reporting.',
    },
    skills: [
      { name: '圖論中心性與社群偵測', detail: { zh: '萬華路網 Modularity 0.8489 (16 社群) 與美食語意 6 社群', en: 'Wanhua Modularity 0.8489 (16 clusters) & 6 semantic groups' } },
      { name: 'ForceAtlas2 視覺敘事', detail: { zh: '參數對比調校並輸出高解析網絡結構圖表', en: 'Parameter comparison & high-resolution graph visuals' } },
      { name: '雙語文件與技術報告', detail: { zh: '撰寫多資產配置英文專題報告與結構化研究交付', en: 'Authored English portfolio research report & structured deliverables' } },
    ],
    relatedProjectIds: ['gephi-network-analysis', 'multi-asset-portfolio'],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'edu-scu',
    code: 'EDU.01',
    dateLabel: { zh: '2023.09 — 2027.06 (EDU.01)', en: '2023.09 — 2027.06 (EDU.01)' },
    title: { zh: '財務工程與精算數學系（預計畢業）', en: 'B.S. in Financial Engineering & Actuarial Mathematics' },
    organization: { zh: '東吳大學 Soochow University', en: 'Soochow University' },
    summary: {
      zh: '奠定機率統計、保險數理、風險理論與線性代數的紮實數理基礎，並延伸投入 Python 量化建模與自主型 AI Agent 實戰開發。',
      en: 'Building rigorous quantitative foundations in probability, actuarial math, risk theory, and linear algebra while shipping Python quant pipelines and autonomous AI Agent systems.',
    },
    disclosureLabel: { zh: '核心修課與專題累積', en: 'Core Coursework & Research' },
    details: [
      {
        zh: '核心修課：保險數理、風險理論、機率統計、線性代數、Python、機器學習基礎。',
        en: 'Core Coursework: Actuarial Mathematics, Risk Theory, Probability & Statistics, Linear Algebra, Python, Machine Learning Foundations.',
      },
      {
        zh: '代表專題：26 檔多資產投資組合配置模型（含英文專題報告）、100 檔上市台股量化異常檢核、Gephi 都市與語意網絡分析。',
        en: 'Key Projects: 26-asset portfolio optimization model (with English report), 100-stock TWSE empirical audit, Gephi urban & semantic network studies.',
      },
      {
        zh: '語言能力：英文聽說讀寫中等，持續透過技術文件閱讀與英文專題撰寫精進。',
        en: 'Languages: Native Traditional Chinese; Intermediate English (technical documentation & quantitative report writing).',
      },
    ],
  },
  {
    id: 'lead-badminton',
    code: 'LEAD.01',
    dateLabel: { zh: 'CAMPUS LEADERSHIP (LEAD.01)', en: 'CAMPUS LEADERSHIP (LEAD.01)' },
    title: { zh: '系羽球隊隊長', en: 'Department Badminton Team Captain' },
    organization: { zh: '東吳大學 財務工程與精算數學系', en: 'Financial Engineering & Actuarial Math, SCU' },
    summary: {
      zh: '統籌球隊訓練排程、跨年級成員溝通與賽事籌備協調，在團隊運作與競技壓力下累積高度 Ownership 與協作領導力。',
      en: 'Led team training plans, cross-year member coordination, and tournament logistics, developing ownership and collaborative leadership.',
    },
    disclosureLabel: { zh: '團隊統籌與領導實務', en: 'Leadership & Coordination' },
    details: [
      {
        zh: '規劃分級訓練節奏與場地資源排程，維持跨年級隊員穩定參與與團隊凝聚力。',
        en: 'Coordinated tiered training schedules and court logistics to sustain cross-cohort engagement.',
      },
      {
        zh: '統籌對外賽事報名、陣容協調與臨場溝通，確保團隊運作順暢。',
        en: 'Managed tournament registration, lineup coordination, and live match communication.',
      },
    ],
  },
  {
    id: 'work-scu-cdc',
    code: 'EXP.01',
    dateLabel: { zh: '2024.07 — 2024.08 (EXP.01)', en: '2024.07 — 2024.08 (EXP.01)' },
    title: { zh: '專案工讀生', en: 'Project Research Assistant' },
    organization: { zh: '東吳大學 生涯發展中心', en: 'Soochow University Career Development Center' },
    summary: {
      zh: '依專案作業規範執行暑期專案調查，負責資料收集、結構化建檔整理與統計分析，確實核對資料正確性並如期完成結案交付。',
      en: 'Executed summer survey project under strict protocols covering data collection, structured filing, and statistical analysis for on-time closeout.',
    },
    disclosureLabel: { zh: '工作職責與交付成果', en: 'Responsibilities & Deliverables' },
    details: [
      {
        zh: '系統性收集與結構化整理暑期調查資料，統一建檔口徑以利後續統計彙整。',
        en: 'Standardized survey collection and structured data entry for reliable downstream statistics.',
      },
      {
        zh: '落實數據正確性與完整性交叉核對，支援團隊如期完成結案交付。',
        en: 'Verified dataset completeness and accuracy across checks to meet final closeout deadlines.',
      },
    ],
  },
  {
    id: 'work-tutoring',
    code: 'EXP.02',
    dateLabel: { zh: '2023.06 — 2023.09 (EXP.02)', en: '2023.06 — 2023.09 (EXP.02)' },
    title: { zh: '助教', en: 'Teaching Assistant' },
    organization: { zh: '私立天龍文理短期補習班', en: 'Tianlong Cram School' },
    summary: {
      zh: '協助維護班級常規、出勤紀錄與教材整備；擔任親師溝通窗口主動釐清需求與即時協調疑慮，同步支援行政與招生推廣。',
      en: 'Maintained class operations, attendance records, and teaching materials while serving as parent-teacher liaison and supporting administrative & outreach tasks.',
    },
    disclosureLabel: { zh: '工作職責與協作能力', en: 'Responsibilities & Collaboration' },
    details: [
      {
        zh: '擔任親師溝通橋樑，傾聽家長與學生需求並即時協調處理疑慮，培養清晰表達與跨對象協作能力。',
        en: 'Acted as primary liaison between parents, students, and staff—clarifying concerns and coordinating prompt resolutions.',
      },
      {
        zh: '維護出勤紀錄檔案、教材整備與日常行政支援，同步協助招生推廣作業。',
        en: 'Managed attendance logs, material preparation, administrative workflows, and enrollment outreach.',
      },
    ],
  },
];

export const RESUME_FILES: ResumeFileItem[] = [
  {
    id: 'resume-ai',
    track: 'ai',
    label: { zh: 'AI Agent 版履歷 PDF', en: 'AI Agent Track CV (PDF)' },
    fileName: 'Charles_Lai_AI_Agent_Resume.pdf',
    href: './resumes/Charles_Lai_AI_Agent_Resume.pdf',
  },
  {
    id: 'resume-quant',
    track: 'quant',
    label: { zh: '財務量化版履歷 PDF', en: 'Quant Finance Track CV (PDF)' },
    fileName: 'Charles_Lai_Quant_Finance_Resume.pdf',
    href: './resumes/Charles_Lai_Quant_Finance_Resume.pdf',
  },
];

export const ABOUT_DATA: AboutData = {
  statusPill: {
    zh: '開放實習 / 兼職合作 · 每週可配合 3–5 天',
    en: 'Open for Internships · Available 3–5 Days / Week',
  },
  roleLine: {
    zh: '東吳大學 財務工程與精算數學系（2023–2027）',
    en: 'Soochow University · Financial Engineering & Actuarial Math',
  },
  angles: [
    {
      id: 'identity',
      code: '01 / WHO I AM',
      tabLabel: { zh: '跨界定位', en: 'Who I Am' },
      quote: {
        zh: '我不只把 AI 當成輔助寫程式的工具，而是把它打造成能自主執行、驗證結果並持續迭代的「數位工作夥伴」。',
        en: 'I don’t just use AI as a coding assistant—I engineer autonomous digital teammates that execute, verify, and iterate reliably.',
      },
      paragraphs: [
        {
          zh: '我是賴宥丞（Charles Lai），就讀於東吳大學財務工程與精算數學系。大學訓練給了我機率統計、風險理論與嚴謹驗證的數理底子，而對新工具的強烈好奇心，讓我一路從 AI 輔助開發，進階到自行串接模型 API、撰寫 Agent 規範（.md）、設計分層記憶與封裝 Playwright 工具插件。',
          en: 'I’m Charles Lai, an undergraduate in Financial Engineering & Actuarial Mathematics at Soochow University. Quantitative coursework built my rigor in statistics and risk theory, while hands-on curiosity took me from AI-assisted coding to wiring model APIs, writing `.md` agent specs, architecting tiered memory, and shipping live Playwright tool plugins.',
        },
        {
          zh: '對我來說，財務工程與 AI Agent 並不是兩條平行線——前者訓練我看懂風險邊界與量化成效，後者讓我把複雜流程自動化並真正部署上線。',
          en: 'To me, financial engineering and AI Agents are complementary: one trains me to spot distributional assumptions and tail risks; the other lets me automate complex workflows and ship them into production.',
        },
      ],
      proofCta: {
        label: { zh: '看我的代表作：dsh-threads-tools 深度解析', en: 'Inspect Flagship Build: dsh-threads-tools' },
        projectId: 'dsh-threads-tools',
      },
    },
    {
      id: 'approach',
      code: '02 / HOW I SOLVE',
      tabLabel: { zh: '解題哲學', en: 'How I Solve' },
      quote: {
        zh: '遇到模糊需求或異常數字時，我不猜測——先拆解流程、建立事前防錯檢核，並一路追溯到底層樣本定位根因。',
        en: 'When requirements are ambiguous or metrics look too good to be true, I never guess—I decompose, add pre-flight guards, and trace root causes down to raw records.',
      },
      paragraphs: [
        {
          zh: '在打造 Threads 自主型 Agent 時，我系統性追蹤每一輪上下文讀取與工具回傳，把每則回覆的模型請求數硬是壓低了 31–38%（14.9 次降至 9.3–10.3 次），並補齊 18 項單元測試與 CI。',
          en: 'While building my autonomous Threads agent, tracing every context read and tool payload cut model requests by 31–38% (14.9 down to 9.3–10.3 calls), backed by 18 unit tests and GitHub Actions CI.',
        },
        {
          zh: '做台股 100 檔量化研究時，看見某個 KMeans 分群平均報酬逾 300%，我選擇直接鑽取底層個股，揪出僅由兩檔極端暴漲股拉高群心；做多資產配置時，也特別替最大夏普無解情境寫好自動降級最小變異數機制。',
          en: 'In my 100-stock TWSE study, spotting a >300% KMeans cluster return led me to audit raw tickers and expose 2 extreme outliers; in my multi-asset optimizer, I engineered an automatic Min-Variance fallback whenever Max Sharpe is infeasible.',
        },
      ],
      proofCta: {
        label: { zh: '看量化異常排查：台股 100 檔實證專題', en: 'Inspect Empirical Audit: 100 TWSE Stocks' },
        projectId: 'twse-quant-study',
      },
    },
    {
      id: 'beyond',
      code: '03 / BEYOND CODE',
      tabLabel: { zh: '團隊與日常', en: 'Beyond Code' },
      quote: {
        zh: '在羽球場上學團隊節奏，在溝通窗口學換位思考——好系統與好團隊一樣，都需要清楚的邊界與信任。',
        en: 'Badminton taught me team tempo; liaison work taught me empathy—great systems and great teams both rely on clear contracts and trust.',
      },
      paragraphs: [
        {
          zh: '程式與模型之外，我擔任財精系羽球隊隊長，負責規劃訓練節奏、跨年級溝通與賽事調度；也曾在東吳生涯發展中心負責暑期專案調查建檔與統計分析，並在補習班擔任助教作為親師溝通橋樑。',
          en: 'Outside code and models, I captain the department badminton team—coordinating training schedules and tournament lineups across cohorts—and previously handled survey analytics at Soochow’s Career Development Center and parent-teacher communication as a teaching assistant.',
        },
        {
          zh: '這些跨角色經驗讓我習慣把複雜的技術與數據轉成聽眾秒懂的語言，也很享受和不同領域夥伴並肩把點子推進到真正交付。',
          en: 'Working across different stakeholders trained me to translate dense technical findings into clear decisions, and made me genuinely enjoy collaborating to ship ideas across the finish line.',
        },
      ],
      proofCta: {
        label: { zh: '往下瀏覽完整經歷與學歷時間軸', en: 'Jump to Experience & Leadership Timeline' },
        href: '#experience',
      },
    },
  ],
  traits: [
    {
      id: 'trait-builder',
      badge: { zh: '實戰落地', en: 'BUILDER' },
      title: { zh: '不只做 Demo，重視真實上線', en: 'Ships Beyond Local Demos' },
      story: {
        zh: 'dsh-threads-tools 實際部署運作 3 天累積 5.5 萬次觀看、1.5 萬不重複瀏覽者，單篇最高 1.78 萬觀看與 523 個讚。',
        en: 'dsh-threads-tools ran live for 3 days, earning 55K views, 15K unique viewers, and a top post with 17.8K views and 523 likes.',
      },
    },
    {
      id: 'trait-verifier',
      badge: { zh: '防錯驗證', en: 'VERIFIER' },
      title: { zh: '事前防錯與可重現思維', en: 'Pre-Flight Guardrails First' },
      story: {
        zh: '從防重複額度閘門、18 項單元測試 CI，到 7 賽道越窄定義優先去重與無解降級，堅持從源頭降低修正成本。',
        en: 'From anti-duplicate quotas and 18 CI tests to 7-track deduplication and Min-Var fallbacks, I block defects at the source.',
      },
    },
    {
      id: 'trait-bridge',
      badge: { zh: '雙軌橋樑', en: 'BRIDGE' },
      title: { zh: '兼具金融數理與工程自動化', en: 'Quant Rigor × Automation' },
      story: {
        zh: '既能執行 Jarque-Bera 檢定、OLS 跨期驗證與精算數理判讀，也能獨立寫出 Python 與 Node.js 自動化管線。',
        en: 'Fluent in both Jarque-Bera / out-of-sample OLS / actuarial math and shipping Python & Node.js automation pipelines.',
      },
    },
  ],
  quickFacts: [
    { label: { zh: '主修背景', en: 'MAJOR' }, value: { zh: '財務工程與精算數學', en: 'FinEng & Actuarial Math' } },
    { label: { zh: '校園角色', en: 'LEADERSHIP' }, value: { zh: '系羽球隊隊長', en: 'Badminton Team Captain' } },
    { label: { zh: '工作地點', en: 'LOCATION' }, value: { zh: '雙北／桃園／遠端皆可', en: 'Taipei / Hybrid / Remote' } },
    { label: { zh: '求職面向', en: 'FOCUS' }, value: { zh: 'AI Agent · 量化與數據', en: 'AI Agent · Quant & Data' } },
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'claude-ai-fluency',
    code: 'CRT-01',
    issuer: {
      zh: 'Claude Academy',
      en: 'Claude Academy',
    },
    issuerKey: 'claude',
    title: {
      zh: 'AI 素養：核心框架與方法論基礎',
      en: 'AI Fluency: Framework and foundations',
    },
    summary: {
      zh: '完成 Claude Academy 系統化認證，掌握 AI 協作核心框架、任務拆解評估與負責任實務落地基礎。',
      en: 'Completed Claude Academy certification covering the core AI Fluency framework, structured collaboration, and responsible applied foundations.',
    },
    format: 'certificate',
    track: 'ai',
    recipient: 'YuCheng Lai',
    issuedDate: {
      zh: '2026.12.12',
      en: 'Dec 12, 2026',
    },
    issuedDateFull: {
      zh: '2026 年 12 月 12 日',
      en: 'December 12, 2026',
    },
    verifyUrl: 'https://academy.claude.com/verify/619b07180061d208e01dbc4c69306367',
    pdfSrc: './assets/certs/claude-ai-fluency.pdf',
    imageSrc: './assets/certs/claude-ai-fluency.png',
    imageWidth: 1600,
    imageHeight: 1172,
    imageAlt: {
      zh: 'Claude Academy 完課證書：AI Fluency: Framework and foundations，受頒者 YuCheng Lai',
      en: 'Claude Academy course completion badge: AI Fluency: Framework and foundations, presented to YuCheng Lai',
    },
    relatedProjectIds: ['agent-memory-architecture', 'dsh-threads-tools'],
    keywords: [
      'claude',
      'anthropic',
      'claude academy',
      'ai fluency',
      'fluency',
      'framework',
      'foundations',
      'cert',
      'certification',
      'certificate',
      '證書',
      '認證',
      'ai 素養',
      '框架',
    ],
  },
  {
    id: 'claude-human-agent-teams',
    code: 'CRT-02',
    issuer: {
      zh: 'Claude Academy',
      en: 'Claude Academy',
    },
    issuerKey: 'claude',
    title: {
      zh: '高效人機協作 Agent 團隊建構（Beta）',
      en: 'Building effective human-agent teams (beta)',
    },
    summary: {
      zh: '完成 Claude Academy 認證課程，聚焦人機協作的 AI Agent 分工邊界、任務委派與驗證護欄設計。',
      en: 'Completed Claude Academy course on structuring human-agent collaboration boundaries, task delegation, and verification guardrails.',
    },
    format: 'certificate',
    track: 'ai',
    recipient: 'YuCheng Lai',
    issuedDate: {
      zh: '2026.12.11',
      en: 'Dec 11, 2026',
    },
    issuedDateFull: {
      zh: '2026 年 12 月 11 日',
      en: 'December 11, 2026',
    },
    verifyUrl: 'https://academy.claude.com/verify/1eb9c7f5d27b87170f4495ab855a2925',
    pdfSrc: './assets/certs/claude-human-agent-teams.pdf',
    imageSrc: './assets/certs/claude-human-agent-teams.png',
    imageWidth: 1600,
    imageHeight: 1172,
    imageAlt: {
      zh: 'Claude Academy 完課證書：Building effective human-agent teams (beta)，受頒者 YuCheng Lai',
      en: 'Claude Academy course completion badge: Building effective human-agent teams (beta), presented to YuCheng Lai',
    },
    relatedProjectIds: ['dsh-threads-tools', 'agent-memory-architecture'],
    keywords: [
      'claude',
      'anthropic',
      'claude academy',
      'human-agent',
      'teams',
      'agent',
      'beta',
      'cert',
      'certification',
      '證書',
      '認證',
      '人機協作',
    ],
  },
  {
    id: 'claude-mcp-advanced',
    code: 'CRT-03',
    issuer: {
      zh: 'Claude Academy',
      en: 'Claude Academy',
    },
    issuerKey: 'claude',
    title: {
      zh: 'Model Context Protocol（MCP）進階專題',
      en: 'Model Context Protocol: Advanced topics',
    },
    summary: {
      zh: '完成 Claude Academy 進階認證，涵蓋 Model Context Protocol（MCP）工具協議整合、進階上下文串接與系統協同實務。',
      en: 'Completed Claude Academy advanced certification covering Model Context Protocol (MCP) tool integration and advanced context orchestration.',
    },
    format: 'certificate',
    track: 'ai',
    recipient: 'YuCheng Lai',
    issuedDate: {
      zh: '2026.12.11',
      en: 'Dec 11, 2026',
    },
    issuedDateFull: {
      zh: '2026 年 12 月 11 日',
      en: 'December 11, 2026',
    },
    verifyUrl: 'https://academy.claude.com/verify/a1687fb49aedcf3e471e868a90aa7a25',
    pdfSrc: './assets/certs/claude-mcp-advanced.pdf',
    imageSrc: './assets/certs/claude-mcp-advanced.png',
    imageWidth: 1600,
    imageHeight: 1172,
    imageAlt: {
      zh: 'Claude Academy 完課證書：Model Context Protocol: Advanced topics，受頒者 YuCheng Lai',
      en: 'Claude Academy course completion badge: Model Context Protocol: Advanced topics, presented to YuCheng Lai',
    },
    relatedProjectIds: ['dsh-threads-tools', 'agent-memory-architecture'],
    keywords: [
      'claude',
      'anthropic',
      'claude academy',
      'mcp',
      'model context protocol',
      'advanced',
      'protocol',
      'cert',
      'certification',
      '證書',
      '認證',
    ],
  },
  {
    id: 'openai-agents-workflows',
    code: 'CRT-04',
    issuer: {
      zh: 'OpenAI Academy',
      en: 'OpenAI Academy',
    },
    issuerKey: 'openai',
    title: {
      zh: 'AI Agents 與自動化工作流',
      en: 'Agents and Workflows',
    },
    summary: {
      zh: '取得 OpenAI Academy 官方認證徽章，涵蓋 AI Agents 任務編排、工具調用與自動化工作流設計核心原則。',
      en: 'Earned OpenAI Academy official badge focused on AI Agents orchestration, tool execution, and automated workflow patterns.',
    },
    format: 'badge',
    track: 'ai',
    imageSrc: './assets/certs/openai-agents-workflows.png',
    imageWidth: 400,
    imageHeight: 400,
    imageAlt: {
      zh: 'OpenAI Academy 官方認證徽章：Agents and Workflows',
      en: 'OpenAI Academy official badge: Agents and Workflows',
    },
    relatedProjectIds: ['dsh-threads-tools', 'agent-memory-architecture'],
    keywords: [
      'openai',
      'openai academy',
      'agents',
      'workflows',
      'automation',
      'badge',
      'cert',
      'certification',
      '徽章',
      '證書',
      '認證',
      '工作流',
    ],
  },
  {
    id: 'openai-ai-foundations',
    code: 'CRT-05',
    issuer: {
      zh: 'OpenAI Academy',
      en: 'OpenAI Academy',
    },
    issuerKey: 'openai',
    title: {
      zh: 'AI 基礎核心概念',
      en: 'AI Foundations',
    },
    summary: {
      zh: '取得 OpenAI Academy 官方認證徽章，奠定現代生成式 AI 運作機制、提示工程與實務應用基礎。',
      en: 'Earned OpenAI Academy official badge establishing core foundations of modern generative AI systems and applied prompting.',
    },
    format: 'badge',
    track: 'ai',
    imageSrc: './assets/certs/openai-ai-foundations.png',
    imageWidth: 400,
    imageHeight: 400,
    imageAlt: {
      zh: 'OpenAI Academy 官方認證徽章：AI Foundations',
      en: 'OpenAI Academy official badge: AI Foundations',
    },
    relatedProjectIds: ['agent-memory-architecture', 'dsh-threads-tools'],
    keywords: [
      'openai',
      'openai academy',
      'ai foundations',
      'foundations',
      'llm',
      'badge',
      'cert',
      'certification',
      '徽章',
      '證書',
      '認證',
      '基礎',
    ],
  },
];

