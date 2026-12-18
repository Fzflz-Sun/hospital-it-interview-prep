// Internationalization & Bilingual Rendering Helpers
window.I18N = {
  ui: {
    brandTitle: {
      zh: '医院信息中心工程师 · 面试实战营',
      en: 'Hospital IT Engineer · Interview Prep',
      dual: '医院信息中心工程师 · Hospital IT Interview Prep'
    },
    brandSub: {
      zh: '2027 校园公开招聘（第一批次）· 编程/数据 + AI 应用验证 + 医疗信息化',
      en: '2027 Campus Recruitment (Batch 1) · Code/Data + AI PoC + Healthcare IT',
      dual: '2027 校招（第一批次）· 2027 Campus Recruitment · Code/Data + AI PoC + HIT'
    },
    navDashboard: { zh: '岗位解码', en: 'JD & Plan', dual: '岗位解码 / JD' },
    navSprint6: { zh: '🔥 6分钟快问', en: '🔥 6-Min Q&A', dual: '🔥 6分钟快问 / 6-Min' },
    navQuestions: { zh: '高频题库', en: 'Questions', dual: '高频题库 / Q&A' },
    navMock: { zh: '全真模拟', en: 'Mock Sim', dual: '全真模拟 / Mock' },
    navDomain: { zh: '医疗IT×AI手册', en: 'HIT × AI Hub', dual: '医疗IT手册 / Hub' },
    navPrompt: { zh: 'AI 对练 Prompt', en: 'AI Prompt', dual: 'AI Prompt 工坊' },

    langZh: { zh: '中文', en: '中文', dual: '中文' },
    langDual: { zh: '中英双语', en: 'Bilingual', dual: '中英双语' },
    langEn: { zh: 'English', en: 'English', dual: 'English' },

    // Dashboard
    heroTag: {
      zh: '2027年校园公开招聘（第一批次）· 信息中心工程师',
      en: '2027 Campus Recruitment (Batch 1) · Information Center Engineer',
      dual: '2027年校园公开招聘（第一批次）· 信息中心工程师 / Information Center Engineer'
    },
    heroHeading: {
      zh: '把 5 条岗位要求，练成面试官无法拒绝的现场表达',
      en: 'Turn All 5 JD Requirements into Interview-Winning Answers',
      dual: '把 5 条岗位要求，练成面试官无法拒绝的现场表达'
    },
    heroDesc: {
      zh: '紧扣「4分钟 PPT 自我介绍 + 6分钟评委提问」最新考情与官方 5 大要求，深度结合个人履历（Java & SQL 工程主力 × Python AI 应用验证 × ANU 计算机硕士 × 智源 BAAI × 建行验收），内置 45 道双语真题、6 分钟高压快问实战舱、全真模拟与定制 AI Prompt。',
      en: 'Tailored to the exact 10-minute format (4-min PPT + 6-min Panel Q&A) and all 5 official JD signals, personalized to your resume (Java & SQL primary × Python AI PoC × ANU MComp × BAAI × CCB UAT). Includes 45 bilingual questions, a dedicated 6-minute Q&A sprint simulator, HIT hub, and AI prompts.',
      dual: '紧扣「4分钟 PPT + 6分钟评委提问」考情与 Java+SQL 主力 / Python AI 验证定位，内置 45 道双语真题、6 分钟快问舱与定制 Prompt。'
    },
    ctaStartSprint6: { zh: '🔥 进入 6 分钟快问实战舱', en: '🔥 Launch 6-Min Q&A Sprint', dual: '🔥 6分钟快问实战 / 6-Min Sprint' },
    ctaStartMock: { zh: '开始 15 分钟模拟面试', en: 'Start 15-Min Mock', dual: '开始模拟面试 / Start Mock' },
    ctaOpenPrompt: { zh: '复制 AI 对练 Prompt', en: 'Get AI Coach Prompt', dual: '获取 AI Prompt' },
    ctaBrowseQ: { zh: '进入题库精练', en: 'Browse Question Bank', dual: '题库精练 / Q&A' },

    statMastered: { zh: '已掌握题目', en: 'Mastered Qs', dual: '已掌握 / Mastered' },
    statPracticed: { zh: '已练习 / 作答', en: 'Practiced', dual: '已练习 / Practiced' },
    statFlashcards: { zh: '核心术语掌握', en: 'Terms Known', dual: '术语掌握 / Terms' },
    statMocks: { zh: '完成模拟场次', en: 'Mock Sessions', dual: '模拟场次 / Mocks' },

    sectionJdTitle: { zh: '官方 JD 5 大要求深度拆解', en: 'Deep Breakdown of the 5 Official JD Requirements', dual: '官方 JD 5 大要求深度拆解 · 5 JD Requirements Breakdown' },
    sectionJdSub: { zh: '点击任意要求可直接跳转到对应的专项训练题', en: 'Click any requirement to jump straight to targeted practice questions', dual: '点击任意要求跳转专项训练 / Click to drill targeted questions' },
    jdProbeLabel: { zh: '面试官真正想考察什么', en: 'What Interviewers Really Probe', dual: '面试官真实意图 / Interviewer Intent' },
    jdStrategyLabel: { zh: '2027 届校招高分策略', en: '2027 New-Grad Winning Strategy', dual: '2027 校招高分策略 / Winning Strategy' },
    jdDrillBtn: { zh: '去练对应题目 →', en: 'Practice Questions →', dual: '专项刷题 / Drill →' },

    sectionRadarTitle: { zh: '5 维能力备考进度', en: '5-Dimension Readiness Progress', dual: '5 维能力进度 · Readiness' },
    sectionSprintTitle: { zh: '考前冲刺 4 步建议', en: '4-Step Pre-Interview Sprint Plan', dual: '考前冲刺 4 步法 · Sprint Plan' },
    resetProgress: { zh: '重置学习进度', en: 'Reset Progress', dual: '重置进度 / Reset' },
    resetConfirm: {
      zh: '确定要清空所有已掌握标记、答题笔记和模拟记录吗？',
      en: 'Reset all mastery statuses, saved notes, and mock session history?',
      dual: '确定要重置全部本地学习进度吗？ / Reset all local progress?'
    },

    // Questions
    qSearchPlaceholder: {
      zh: '搜索关键词：如 RAG、HIS、SQL、脱敏、应急、英文...',
      en: 'Search keywords: RAG, HIS, SQL, privacy, outage, English...',
      dual: '搜索中英文关键词 / Search ZH or EN keywords...'
    },
    filterAll: { zh: '全部方向', en: 'All Tracks', dual: '全部 / All' },
    filterReqAll: { zh: '全部 JD 要求', en: 'All JD Reqs', dual: '全部要求 / All Reqs' },
    filterStatusAll: { zh: '全部状态', en: 'All Status', dual: '全部状态' },
    statusTodo: { zh: '未练习', en: 'Not Started', dual: '未练 / Todo' },
    statusReview: { zh: '待复习', en: 'Reviewing', dual: '复习中 / Review' },
    statusMastered: { zh: '已掌握', en: 'Mastered', dual: '已掌握 / Mastered' },
    showingCount: { zh: '共筛选出 {n} 道题', en: 'Showing {n} questions', dual: '共 {n} 题 / {n} Questions' },
    emptyQuestions: { zh: '没有找到匹配的题目，试试调整筛选条件。', en: 'No matching questions found. Try clearing filters.', dual: '无匹配题目 / No matching questions.' },

    intentTitle: { zh: '面试官考察意图', en: 'Interviewer Intent', dual: '面试官意图 / Interviewer Intent' },
    frameworkTitle: { zh: '答题框架 & 得分要点（可勾选自测）', en: 'Answer Framework & Key Points (Self-Check)', dual: '答题框架与得分点 / Framework & Checklist' },
    modelAnswerTitle: { zh: '高分参考回答（建议先自己说再展开）', en: 'Model Answer (Try answering first before peeking)', dual: '高分参考回答 / Model Answer' },
    toggleShowAnswer: { zh: '展开参考回答', en: 'Reveal Model Answer', dual: '展开参考 / Reveal' },
    toggleHideAnswer: { zh: '收起参考回答', en: 'Hide Model Answer', dual: '收起 / Hide' },
    followUpsTitle: { zh: '面试官高频追问（深挖准备）', en: 'Likely Follow-up Probes', dual: '高频追问 / Follow-up Probes' },
    pitfallsTitle: { zh: '避坑提醒', en: 'Red Flags to Avoid', dual: '避坑提醒 / Red Flags' },
    practicePadTitle: { zh: '实战计时作答区', en: 'Timed Practice Pad', dual: '实战计时作答 / Practice Pad' },
    voiceStart: { zh: '语音转文字', en: 'Voice Input', dual: '语音输入 / Voice' },
    voiceStop: { zh: '停止录音', en: 'Stop Recording', dual: '停止 / Stop' },
    voiceUnsupported: { zh: '当前浏览器不支持语音识别，请直接打字练习。', en: 'Web Speech API is not supported in this browser. Please type your notes.', dual: '浏览器不支持语音识别 / Speech API unsupported' },
    notesPlaceholder: {
      zh: '在这里打字或语音记录你的回答要点（自动保存到本地浏览器）...',
      en: 'Type or dictate your answer outline here (auto-saved locally)...',
      dual: '记录你的回答要点（自动保存）/ Type or speak your answer notes...'
    },
    copyEvalPrompt: { zh: '复制本题 AI 点评 Prompt', en: 'Copy AI Critique Prompt', dual: '复制 AI 点评 Prompt' },
    copiedToast: { zh: '已复制到剪贴板！直接粘贴给 AI 即可开始', en: 'Copied to clipboard! Paste directly into your AI assistant.', dual: '已复制到剪贴板 / Copied!' },
    prevQuestion: { zh: '← 上一题', en: '← Previous', dual: '← 上一题 / Prev' },
    nextQuestion: { zh: '下一题 →', en: 'Next →', dual: '下一题 / Next →' },

    // Mock Simulator
    mockTitle: { zh: '全真模拟面试舱', en: 'Live Mock Interview Simulator', dual: '全真模拟面试舱 · Mock Interview Simulator' },
    mockSub: {
      zh: '选择一种面试场景，系统自动抽题并开启倒计时。全程作答后可一键导出完整复盘 Prompt 交给 AI 打分。',
      en: 'Pick a realistic interview track with live timers and follow-up probes. Export your full session transcript as an AI grading prompt at the end.',
      dual: '选定场景模拟实战，结束后一键导出全套 AI 面试复盘打分 Prompt。'
    },
    mockPresetStandard: { zh: '标准综合面', en: 'Standard Panel', dual: '标准综合面 / Standard' },
    mockPresetStandardDesc: { zh: '6 题 · 覆盖自我介绍、编程数据、AI验证、医疗IT、应急排障与沟通', en: '6 Qs · Intro, Code/Data, AI PoC, HIT Domain, Incident & Soft Skills', dual: '6 题全维度覆盖（20 min）' },
    mockPresetTech: { zh: 'AI 与技术深挖面', en: 'AI & Tech Deep-Dive', dual: 'AI & 技术深挖 / Tech' },
    mockPresetTechDesc: { zh: '5 题 · 重点考核 Req 1（编程/数据）+ Req 2（AI框架验证）+ Req 5', en: '5 Qs · Heavy focus on Code/SQL, AI PoC Validation & Medical Data', dual: '5 题专攻编程、数据与 AI PoC（15 min）' },
    mockPresetScenario: { zh: '临床场景与压力面', en: 'Clinical & Stress Scenarios', dual: '临床应急与沟通 / Scenario' },
    mockPresetScenarioDesc: { zh: '5 题 · 重点考核 Req 3（排障沟通）+ Req 4（责任与服务意识）', en: '5 Qs · Troubleshooting, Clinical Communication & 24/7 Service Mindset', dual: '5 题专攻应急排障与沟通协作（15 min）' },
    mockPresetEnglish: { zh: '中英双语 / 英文专项', en: 'English Interview Drill', dual: '英文面试专项 / English' },
    mockPresetEnglishDesc: { zh: '4 题 · 英文自我介绍、Stuverse/AI项目讲解与高频英文追问', en: '4 Qs · English Self-Intro, Stuverse/AI Pitch & Technical Q&A', dual: '4 题全英文高频问答（10 min）' },
    mockPresetResume: { zh: '简历 & 项目深挖面', en: 'Resume & Project Deep-Dive', dual: '简历项目深挖 / Resume' },
    mockPresetResumeDesc: { zh: '5 题 · 专挖跨界履历、Stuverse(pgvector)、NanoGPT/Flow Matching、智源实习与建行验收', en: '5 Qs · Probes cross-domain arc, Stuverse (pgvector), NanoGPT/Flow Matching, BAAI & CCB UAT', dual: '5 题贴合真实简历高压追问（15 min）' },
    mockStartBtn: { zh: '开始模拟面试', en: 'Launch Session', dual: '开始模拟 / Start' },
    mockProgress: { zh: '第 {cur} / {total} 题', en: 'Question {cur} of {total}', dual: '第 {cur} / {total} 题' },
    mockRevealProbe: { zh: '触发面试官追问', en: 'Trigger Follow-up Probe', dual: '触发追问 / Follow-up' },
    mockPeekHints: { zh: '查看得分提示', en: 'Peek Scoring Hints', dual: '得分提示 / Hints' },
    mockNextBtn: { zh: '提交本题，进入下一题 →', en: 'Next Question →', dual: '下一题 / Next →' },
    mockFinishBtn: { zh: '完成面试，生成复盘报告', en: 'Finish & Generate Report', dual: '结束并生成报告 / Finish' },
    mockAbortBtn: { zh: '退出本次模拟', en: 'Exit Session', dual: '退出 / Exit' },
    mockReportTitle: { zh: '模拟面试复盘报告', en: 'Mock Interview Debrief Report', dual: '模拟面试复盘报告 · Debrief' },
    mockExportPrompt: { zh: '一键复制「整场 AI 深度复盘打分 Prompt」', en: 'Copy Full Session AI Grading Prompt', dual: '复制整场 AI 复盘 Prompt' },
    mockRestart: { zh: '再练一场', en: 'Start Another Mock', dual: '再来一场 / New Mock' },
    mockSelfScoreLabel: { zh: '本题自评（1-5分）：', en: 'Self-Rating (1-5):', dual: '本题自评 / Rating:' },

    // Domain Hub
    domainTitle: { zh: '医疗信息化 × AI 实战速查手册', en: 'Healthcare IT × AI Quick Reference Hub', dual: '医疗 IT × AI 速查手册 · Domain Hub' },
    domainSub: {
      zh: '哪怕此前没有医院实习经历，吃透这套系统架构、24 张双语核心术语卡和 3 个实战代码模板，也能在面试中讲出“懂行”的专业感。',
      en: 'Even without prior hospital work experience, mastering this architecture map, 24 bilingual flashcards, and 3 technical templates will make you sound domain-ready.',
      dual: '系统架构交互图谱 + 24 张双语术语闪卡 + 医疗 SQL/Python/RAG 实战模板。'
    },
    tabArch: { zh: '医院信息系统全景图', en: 'Hospital IT Architecture', dual: '医院系统全景 / Architecture' },
    tabCards: { zh: '24 张双语术语闪卡', en: '24 Bilingual Flashcards', dual: '24 张术语闪卡 / Flashcards' },
    tabDrills: { zh: '编程/SQL/AI验证速查', en: 'Code, SQL & AI PoC Drills', dual: '代码与 AI 速查 / Drills' },
    cardFlipHint: { zh: '点击卡片翻转查看解释与面试话术', en: 'Click card to flip for explanation & interview pitch', dual: '点击翻转 / Click to flip' },
    cardKnow: { zh: '✓ 已熟悉', en: '✓ Got It', dual: '✓ 已熟 / Got It' },
    cardReview: { zh: '↻ 稍后再看', en: '↻ Review Again', dual: '↻ 再看 / Review' },

    // Prompt Studio
    promptTitle: { zh: 'AI 模拟面试 Prompt 工坊', en: 'AI Mock Interview Prompt Studio', dual: 'AI 对练 Prompt 工坊 · Prompt Studio' },
    promptSub: {
      zh: '一键定制可直接发给 Gemini / ChatGPT / Claude / DeepSeek 的系统级面试官 Prompt，支持中文、英文或中英混合多轮实战追问与逐题打分。',
      en: 'Customize and copy a production-grade System Prompt for Gemini, ChatGPT, Claude, or DeepSeek to run interactive multi-turn mock interviews with live scoring.',
      dual: '一键生成并复制给任意 AI（Gemini / ChatGPT / Claude / DeepSeek），开启真实多轮面试模拟与点评。'
    },
    promptConfigTitle: { zh: '个性化配置你的 AI 面试官', en: 'Configure Your AI Interviewer', dual: '配置 AI 面试官 / Configure' },
    cfgLang: { zh: '面试语言', en: 'Interview Language', dual: '语言 / Language' },
    cfgMode: { zh: '面试官角色', en: 'Interviewer Persona', dual: '面试官角色 / Persona' },
    cfgLevel: { zh: '难度与风格', en: 'Difficulty & Style', dual: '难度风格 / Rigor' },
    cfgMajor: { zh: '你的专业/学历（选填）', en: 'Your Major & Degree (Optional)', dual: '专业/学历 / Major' },
    cfgStack: { zh: '擅长语言/数据/AI工具（选填）', en: 'Main Coding / Data / AI Stack (Optional)', dual: '技术栈 / Tech Stack' },
    cfgProject: { zh: '核心项目/经历简介（选填）', en: 'Key Project / Experience Highlight (Optional)', dual: '核心项目 / Key Project' },
    cfgHitExp: { zh: '医疗信息化实践经历', en: 'Healthcare IT Experience', dual: '医疗 IT 经历 / HIT Exp' },
    hitExpYes: { zh: '有相关实习/项目经历', en: 'Yes, have HIT internship/project', dual: '有相关经历 / Yes' },
    hitExpNo: { zh: '暂无医院实习（请帮我扬长避短迁移能力）', en: 'None yet (help me bridge transferable skills)', dual: '暂无（需能力迁移）/ No' },
    btnCopyPrompt: { zh: '一键复制完整 Prompt', en: 'Copy Full Prompt', dual: '复制完整 Prompt / Copy' },
    btnDownloadPrompt: { zh: '下载 .md 文件', en: 'Download .md', dual: '下载 .md / Download' },
    commandsTitle: { zh: '对练中途可用的快捷指令（直接发给 AI）', en: 'Mid-Interview Quick Commands (Send to AI)', dual: '对练快捷指令 / Quick Commands' },

    // 6-Minute Sprint Tab
    s6Title: { zh: '6 分钟评委提问 · 高压快问实战舱（4+6 实景版）', en: '6-Minute Panel Q&A · Live Sprint Simulator (4+6 Format)', dual: '6 分钟评委提问实战舱 · 6-Min Q&A Sprint' },
    s6Sub: {
      zh: '针对「4 分钟 PPT 自我介绍 + 6 分钟评委提问」的真实高压节奏设计：全局 06:00（360 秒）硬倒计时 + 单题 90 秒节奏灯，练出 30 秒亮结论、75 秒准时收口的实战肌肉记忆。',
      en: 'Built specifically for the real 4-min PPT + 6-min Panel Q&A format: global 06:00 countdown + per-question 90s pacing gauge so you lead with the conclusion in 30s and wrap crisply within 75–90s.',
      dual: '全局 06:00 硬倒计时 + 单题 90 秒节奏灯，专练 PPT 讲完后的 4 轮高频快问快答。'
    },
    s6StartSet: { zh: '开始 6 分钟计时实战', en: 'Start 6-Min Sprint', dual: '开始 6 分钟实战 / Start' },
    s6GlobalLeft: { zh: '6 分钟总剩余', en: '6-Min Total Left', dual: '6分钟总剩余 / Total' },
    s6QuestionElapsed: { zh: '本题已用时（建议 ≤ 90s）', en: 'Question Time (Target ≤ 90s)', dual: '本题用时 / Pace' },
    s6PaceGood: { zh: '节奏稳健 · 展开核心证据', en: 'Good pace · Give crisp evidence', dual: '节奏稳健 / Good Pace' },
    s6PaceWrap: { zh: '已过 65 秒 · 准备一句话收尾', en: 'Past 65s · Start wrapping up', dual: '准备收尾 / Wrap Up' },
    s6PaceOver: { zh: '已超 90 秒 · 立刻收口留时间给下题！', en: 'Over 90s · Finish now to protect remaining Qs!', dual: '超时提醒 / Over 90s!' },
    s6ShortAnswerBtn: { zh: '展开 60 秒精简收口示范', en: 'Show 60s Concise Answer', dual: '60秒精简示范 / 60s Answer' },
    s6ExportPrompt: { zh: '一键复制「6 分钟评委实战 AI 严格打分 Prompt」', en: 'Copy 6-Min Panel AI Grading Prompt', dual: '复制 6 分钟 AI 严格复盘 Prompt' }
  },

  // Safe inline markdown formatter (escapes HTML first, then renders **bold** and `code`)
  formatRichText(str) {
    const escaped = window.I18N.escapeHtml(str || '');
    return escaped
      .replace(/`([^`\n]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  },

  // Helper: pick text based on mode ('zh' | 'en' | 'dual')
  t(obj, mode) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    const m = mode || window.APP_LANG || 'dual';
    if (m === 'en') return obj.en || obj.zh || '';
    if (m === 'zh') return obj.zh || obj.en || '';
    return obj.dual || obj.zh || obj.en || '';
  },

  // Helper: render bilingual block HTML for content-rich strings
  renderBilingual(obj, mode, opts = {}) {
    if (!obj) return '';
    const m = mode || window.APP_LANG || 'dual';
    const tag = opts.tag || 'div';
    const cls = opts.className || '';
    if (typeof obj === 'string') {
      return `<${tag} class="${cls}">${window.I18N.formatRichText(obj)}</${tag}>`;
    }
    const zh = window.I18N.formatRichText(obj.zh || '');
    const en = window.I18N.formatRichText(obj.en || '');
    if (m === 'zh') return `<${tag} class="${cls}">${zh}</${tag}>`;
    if (m === 'en') return `<${tag} class="${cls}">${en}</${tag}>`;
    // dual mode
    return `<${tag} class="${cls} bilingual-block"><span class="bi-zh">${zh}</span><span class="bi-en">${en}</span></${tag}>`;
  },

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
};
