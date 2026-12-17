// Official JD Requirements Breakdown, Tracks & Hospital IT × AI Architecture Map
window.JD_DATA = {
  position: {
    zh: '2027年校园公开招聘（第一批次）· 信息中心工程师',
    en: '2027 Campus Recruitment (Batch 1) · Hospital Information Center Engineer'
  },

  requirements: [
    {
      id: 'req1',
      num: '01',
      badge: { zh: '硬技能基石', en: 'Core Tech Skill' },
      color: 'teal',
      original: {
        zh: '熟练掌握一种编程语言或数据工具',
        en: 'Proficient in at least one programming language or data tool'
      },
      shortTitle: { zh: '编程 / 数据工具', en: 'Coding & Data Tools' },
      probe: {
        zh: '你能否真正动手写脚本、查数据库、洗临床数据、搭自动化报表或小工具，而不是只停留在“听说过概念”？医院信息中心每天面对海量 HIS/EMR 业务数据、医保/院内运营报表和异构系统接口，最怕招到不会落地的纯理论派。',
        en: 'Can you actually write production-ready scripts, query HIS/EMR databases, clean messy clinical datasets, build automated dashboards, or wire up APIs—rather than only talking theory? Hospital IT teams deal daily with SQL reporting, data quality, and system integration.'
      },
      strategy: {
        zh: '锚定 1 门主力语言（如 Python/Java/C#）+ SQL 数据处理能力；准备 1 个完整“从脏数据到可交付成果”的闭环案例，强调数据准确性校验、性能意识（索引/批处理）和异常兜底。',
        en: 'Anchor on 1 primary language (e.g., Python/Java/C#) plus strong SQL/Pandas skills. Prepare one end-to-end case showing raw data cleaning, accuracy validation, query optimization, and error handling.'
      },
      keywords: ['Python / Java / C#', 'SQL & Window Functions', 'Pandas / ETL', 'BI / Reporting', 'REST API / Debugging']
    },
    {
      id: 'req2',
      num: '02',
      badge: { zh: '核心区分度', en: 'Key Differentiator' },
      color: 'blue',
      original: {
        zh: '能运用主流AI框架开展应用验证',
        en: 'Able to apply mainstream AI frameworks for application validation (PoC)'
      },
      shortTitle: { zh: 'AI 框架应用验证', en: 'AI Framework PoC' },
      probe: {
        zh: '这是本岗位最有含金量的信号！医院并非要你从零预训练千亿大模型，而是要你能用 PyTorch / HuggingFace / LangChain / vLLM / Ollama 等框架快速做出原型（PoC），并在医疗场景中科学验证：效果准不准、幻觉怎么控、本地私有化能否跑得动、临床医生愿不愿意用。',
        en: 'This is the sharpest differentiator in the JD! Hospitals do not need you to pre-train foundation models from scratch—they need engineers who use PyTorch, HuggingFace, LangChain, vLLM/Ollama to rapidly prototype, benchmark accuracy/hallucination/latency, enforce local data privacy, and prove clinical value.'
      },
      strategy: {
        zh: '用「需求界定 → 数据脱敏与构建 → 主流框架原型搭建（如私有化 RAG / 临床文本结构化）→ 量化评测指标（召回率/幻觉率/时延/医生盲评）→ 人工复核闭环」五步法来回答，直接拉满专业感。',
        en: 'Answer with a 5-step PoC framework: Clinical Problem Scoping → De-identified Dataset → Prototype via Mainstream Stack (e.g., on-prem RAG / clinical NLP) → Quantitative & Clinician Evaluation (Recall, Hallucination, Latency) → Human-in-the-Loop Safety Gate.'
      },
      keywords: ['PyTorch / HF', 'LangChain / RAG', 'vLLM / Ollama On-Prem', 'Hallucination Eval', 'PoC → Pilot']
    },
    {
      id: 'req3',
      num: '03',
      badge: { zh: '高频行为面', en: 'Problem Solving' },
      color: 'indigo',
      original: {
        zh: '具备良好学习能力、问题解决能力、有效沟通能力',
        en: 'Strong learning agility, problem-solving skills, and effective communication'
      },
      shortTitle: { zh: '学习 · 排障 · 沟通', en: 'Learn · Solve · Comm' },
      probe: {
        zh: '医院业务极其复杂（挂号、医嘱、医保、检验、影像、病案），新人必须快速啃下陌生业务；遇到“门诊系统卡顿”或“医生反馈数据对不上”时，能否分层排查定位根因，并用临床听得懂的语言沟通需求与边界。',
        en: 'Hospital workflows are deeply complex. Interviewers test whether you can rapidly learn unfamiliar clinical workflows, isolate root causes under pressure ("outpatient system is lagging"), and translate clinical pain points into clear technical specs without jargon.'
      },
      strategy: {
        zh: '用 STAR 法则准备 2 个硬核案例：① 快速自学陌生技术/业务并在短时间内交付；② 面对模糊反馈或突发故障，通过“先止血恢复 → 复现定位 → 根因修复 → 预防沉淀”化解危机。',
        en: 'Prepare two crisp STAR stories: (1) rapidly mastering an unfamiliar domain/tool to deliver under deadline; (2) resolving a vague user complaint or sudden incident via Stabilize → Isolate → Fix → Prevent.'
      },
      keywords: ['STAR Method', 'Root-Cause Isolation', 'Clinical Translation', 'Fast Onboarding', 'Structured Thinking']
    },
    {
      id: 'req4',
      num: '04',
      badge: { zh: '医院文化底线', en: 'Hospital Culture' },
      color: 'amber',
      original: {
        zh: '责任心强，具备服务和协作意识',
        en: 'Strong sense of responsibility, service mindset, and teamwork'
      },
      shortTitle: { zh: '责任 · 服务 · 协作', en: 'Service & Teamwork' },
      probe: {
        zh: '在医院，“信息中心”是保障临床生命线的服务与支撑部门。系统宕机直接影响患者就诊与医疗安全！面试官重点看你有没有“临床一线优先”的共情心态、遇到故障敢不敢扛责、以及和临床科室/同事/第三方厂商能否顺畅协作不推诿。',
        en: 'In a hospital, IT is a life-critical service backbone—downtime directly impacts patient care. Panels look for genuine empathy for stressed doctors/nurses, accountability during 24/7 emergencies, and blame-free collaboration across clinical departments and external vendors.'
      },
      strategy: {
        zh: '切忌流露“写代码高人一等、讨厌接客服/运维活”的傲慢；主动表达对医疗公益价值与患者安全的敬畏，强调“先把医生的问题解决好，再一起优化流程”的协作观。',
        en: 'Never sound dismissive of support/ops work. Show genuine respect for patient safety and frontline clinicians, emphasizing "resolve the clinical bottleneck first, then partner to prevent recurrence."'
      },
      keywords: ['Clinical-First Mindset', '7×24 Continuity', 'Empathy', 'Vendor Collaboration', 'Accountability']
    },
    {
      id: 'req5',
      num: '05',
      badge: { zh: '加分项 / 破局点', en: 'Bonus / Edge' },
      color: 'emerald',
      original: {
        zh: '有医疗信息化实践经历者优先',
        en: 'Prior practical experience in Healthcare IT is preferred'
      },
      shortTitle: { zh: '医疗信息化实践', en: 'Healthcare IT Edge' },
      probe: {
        zh: '考察你是否真正了解医院数字化生态（HIS/EMR/LIS/PACS/CDR、电子病历评级、互联互通、数据安全与隐私合规），而不是海投碰运气。',
        en: 'Tests whether you genuinely understand the hospital digital ecosystem (HIS, EMR, LIS, PACS, CDR, interoperability standards, privacy & MLPS 2.0 compliance) rather than mass-applying blindly.'
      },
      strategy: {
        zh: '有医疗经历则深挖业务指标与合规细节；若暂无医院实习，绝不心虚！主动展示你对医院核心系统架构的调研、用公开医疗数据集（如 MIMIC / CMeEE / 临床指南）做过的 AI 验证 Demo，证明极强的岗位匹配度与上手速度。',
        en: 'If you have HIT experience, highlight clinical metrics and compliance. If not, never apologize—bridge the gap by showing crisp knowledge of HIS/EMR/CDR architecture plus a hands-on PoC built on public medical datasets (e.g., clinical guidelines, MIMIC, CMeEE).'
      },
      keywords: ['HIS / EMR / LIS / PACS', 'CDR & ESB', 'HL7 / FHIR / DICOM', 'MLPS 2.0 & PHI Privacy', 'EMR Grading']
    }
  ],

  tracks: [
    { id: 'code_data', name: { zh: '编程与数据工具', en: 'Coding & Data' }, req: 'req1', icon: '⌘' },
    { id: 'ai_poc', name: { zh: 'AI 框架与应用验证', en: 'AI Frameworks & PoC' }, req: 'req2', icon: '✦' },
    { id: 'hit_domain', name: { zh: '医疗信息化领域', en: 'Healthcare IT Domain' }, req: 'req5', icon: '✚' },
    { id: 'problem_solving', name: { zh: '排障与情景应急', en: 'Troubleshooting & Ops' }, req: 'req3', icon: '⚡' },
    { id: 'service_comm', name: { zh: '沟通协作与服务', en: 'Service & Teamwork' }, req: 'req4', icon: '◎' },
    { id: 'bilingual_intro', name: { zh: '中英自我介绍与口语', en: 'Bilingual & English Q&A' }, req: 'req3', icon: '文' }
  ],

  sprintPlan: [
    {
      step: '01',
      title: { zh: '打磨 1 分钟 + 3 分钟中英文自我介绍', en: 'Polish 1-Min & 3-Min Bilingual Self-Intro' },
      desc: {
        zh: '按「背景标签 → 编程/数据硬实力 → AI 应用验证案例 → 对医院信息化的理解与动机」四段式准备，开口流畅不背稿。',
        en: 'Structure in 4 beats: Education → Coding/Data Depth → AI PoC Project → Passion for Healthcare IT & Patient Impact.'
      },
      actionTab: 'questions',
      actionFilter: 'bilingual_intro'
    },
    {
      step: '02',
      title: { zh: '背熟 1 个“王牌 AI 应用验证”完整闭环', en: 'Master 1 Flagship AI PoC Case End-to-End' },
      desc: {
        zh: '把你的核心项目改造成“问题→数据→主流框架原型→量化指标/幻觉评测→安全合规与落地建议”的叙事，能扛住 3 轮连续追问。',
        en: 'Reframe your best AI/data project around Problem → Data → Framework PoC → Quantitative Evaluation → Privacy & Clinical Guardrails.'
      },
      actionTab: 'questions',
      actionFilter: 'ai_poc'
    },
    {
      step: '03',
      title: { zh: '30 分钟速通医院 IT 全景图与 24 张术语卡', en: '30-Min Mastery of Hospital IT Map & 24 Terms' },
      desc: {
        zh: '搞清 HIS/EMR/LIS/PACS/CDR 的关系、HL7/FHIR 标准、等保 2.0 与数据脱敏，即使没去过医院实习也能聊得像“半个圈内人”。',
        en: 'Know how HIS, EMR, LIS, PACS, ESB, and CDR connect, plus HL7/FHIR, MLPS 2.0, and PHI de-identification so you speak the hospital language.'
      },
      actionTab: 'domain',
      actionFilter: null
    },
    {
      step: '04',
      title: { zh: '做 2 场全真模拟 + 用 AI Prompt 实战追问', en: 'Run 2 Live Mocks + AI Multi-Turn Stress Test' },
      desc: {
        zh: '先在本站完成 1 场标准综合面和 1 场技术深挖面，再复制「AI 对练 Prompt」给 AI 做语音/文字高压追问并迭代弱项。',
        en: 'Complete 1 Standard + 1 Tech Deep-Dive mock here, then paste the AI Prompt into your favorite AI for rigorous multi-turn follow-ups.'
      },
      actionTab: 'prompt',
      actionFilter: null
    }
  ],

  architectureLayers: [
    {
      id: 'layer_touch',
      level: 'L1',
      tag: { zh: '临床与患者触点层', en: 'Clinical & Patient Touchpoints' },
      nodes: [
        {
          id: 'outpatient',
          title: { zh: '门诊/急诊医生站 & 护士站', en: 'Outpatient/ER Doctor & Nurse Workstations' },
          role: { zh: '挂号分诊、电子病历书写、开立医嘱/处方、检验检查申请、费用结算。', en: 'Registration, triage, clinical notes, orders/prescriptions, lab/imaging requests, billing.' },
          interviewTip: { zh: '面试高频场景：早高峰 8:30-10:30 挂号收费和开医嘱并发最高，是性能排障和应急预案的重中之重。', en: 'Interview hotspot: 8:30–10:30 AM peak outpatient traffic is the #1 scenario for latency & outage troubleshooting.' }
        },
        {
          id: 'smart_service',
          title: { zh: '互联网医院 / 患者小程序 / 自助机', en: 'Patient Mini-App / Internet Hospital / Kiosks' },
          role: { zh: '预约挂号、智能预问诊/导诊、报告查询、诊间支付、诊后随访。', en: 'Online booking, AI pre-consultation/triage, report viewing, mobile billing, post-discharge follow-up.' },
          interviewTip: { zh: 'AI 应用验证最容易先落地的低风险入口：智能导诊、就医流程问答、检查前注意事项 RAG 助手。', en: 'Lowest-risk entry point for AI PoC validation: smart triage, patient FAQ RAG, and pre-exam preparation assistants.' }
        }
      ]
    },
    {
      id: 'layer_core',
      level: 'L2',
      tag: { zh: '医院核心业务系统层 (Core Clinical Systems)', en: 'Core Clinical Systems Layer' },
      nodes: [
        {
          id: 'his',
          title: { zh: 'HIS · 医院信息系统', en: 'HIS · Hospital Information System' },
          role: { zh: '医院的“大动脉”与人财物中枢：管挂号、收费、医保结算、药房药库、住院管理、医嘱流转。', en: 'The operational backbone: registration, billing, insurance settlement, pharmacy inventory, ADT (admission/discharge/transfer).' },
          interviewTip: { zh: '记住口诀：HIS 偏“管理与收费流转”，挂了全院看病缴费就瘫痪，所以稳定性第一。', en: 'Key takeaway: HIS drives operations & billing—any downtime halts hospital care, making HA/failover top priority.' }
        },
        {
          id: 'emr',
          title: { zh: 'EMR · 电子病历系统', en: 'EMR · Electronic Medical Record' },
          role: { zh: '以患者诊疗过程为核心：记录病程记录、入院/出院小结、手术记录、护理文书、知情同意书。', en: 'Patient-centric clinical documentation: progress notes, admission/discharge summaries, operative notes, nursing records.' },
          interviewTip: { zh: 'AI 大模型验证黄金场景：病历内涵质控、非结构化病历抽取、出院小结辅助生成（需医生审核签字）。', en: 'Prime LLM PoC ground: EMR quality control, unstructured text extraction (NER), and discharge summary drafting with doctor sign-off.' }
        },
        {
          id: 'lis',
          title: { zh: 'LIS · 实验室检验系统', en: 'LIS · Laboratory Information System' },
          role: { zh: '对接血常规、生化、免疫等检验仪器，管理标本条码流转、检验结果审核、危急值自动报警。', en: 'Connects lab analyzers, tracks specimen barcodes, validates lab results, and triggers critical-value alerts.' },
          interviewTip: { zh: 'SQL 与数据分析高频源头：时间序列结构化数值多，非常适合做趋势预警与异常检测验证。', en: 'Great structured numeric source for SQL analytics, trend visualization, and critical-value alerting.' }
        },
        {
          id: 'pacs',
          title: { zh: 'PACS / RIS · 医学影像系统', en: 'PACS / RIS · Picture Archiving & Communication' },
          role: { zh: '基于 DICOM 协议存储、传输和调阅 CT、MRI、X 光、超声等影像数据及放射科诊断报告。', en: 'Stores, routes, and renders CT, MRI, X-ray, and ultrasound images via DICOM along with radiology reports.' },
          interviewTip: { zh: '特点是文件体量极大、高带宽存储需求；也是医疗 CV（如肺结节辅助筛查）AI 验证的经典阵地。', en: 'Huge storage/bandwidth footprint; classic domain for medical computer-vision PoCs (e.g., lung nodule detection).' }
        }
      ]
    },
    {
      id: 'layer_integration',
      level: 'L3',
      tag: { zh: '集成互通与数据中心层 (Integration & Data Hub)', en: 'Integration & Clinical Data Layer' },
      nodes: [
        {
          id: 'esb',
          title: { zh: '信息集成平台 (ESB / HL7 / FHIR)', en: 'Integration Platform (ESB / HL7 / FHIR)' },
          role: { zh: '打破各厂商系统烟囱，通过标准消息（HL7 v2、FHIR、WebService/REST）实现主索引 EMPI 和统一消息总线交换。', en: 'Breaks vendor silos using standard protocols (HL7 v2, FHIR, REST) with Enterprise Master Patient Index (EMPI) and message routing.' },
          interviewTip: { zh: '医院买的是不同厂商的 HIS/LIS/PACS，没有集成平台就是“网状蜘蛛网接口”，集成平台是互联互通评级核心！', en: 'Hospitals run multi-vendor systems; ESB replaces fragile point-to-point spaghetti interfaces and powers interoperability grading.' }
        },
        {
          id: 'cdr',
          title: { zh: 'CDR 临床数据中心 & 运营数仓 (ODR/BI)', en: 'CDR (Clinical Data Repository) & ODR/BI' },
          role: { zh: '汇聚全院患者 360° 诊疗视图，支撑科研专病库、DRG/DIP 医保控费分析、院内运营管理报表。', en: 'Unifies a 360° patient clinical view to power research cohorts, DRG/DIP cost analysis, and hospital KPI dashboards.' },
          interviewTip: { zh: '对应 JD 第 1 条！你的 SQL、Python ETL 和数据治理能力主要在这里释放价值，注意切勿直接在生产 HIS 写重查询，应走备库或 CDR。', en: 'Maps directly to JD Req #1! Run heavy SQL/ETL on CDR or read replicas—never lock live production HIS tables.' }
        }
      ]
    },
    {
      id: 'layer_ai_sec',
      level: 'L4',
      tag: { zh: '私有化 AI 验证与安全合规底座 (On-Prem AI & Security)', en: 'On-Prem AI Validation & Compliance Foundation' },
      nodes: [
        {
          id: 'ai_platform',
          title: { zh: '院内私有化 AI 应用验证平台 (PoC Sandbox)', en: 'On-Premise AI PoC & Validation Sandbox' },
          role: { zh: '使用 vLLM/Ollama/PyTorch/LangChain 在院内 GPU 服务器部署开源模型与 RAG，开展临床辅助、质控、知识问答的小范围验证与量化评测。', en: 'Runs open-weight LLMs/CV models & RAG on hospital GPUs via vLLM, Ollama, PyTorch, and LangChain for controlled clinical piloting.' },
          interviewTip: { zh: '对应 JD 第 2 条！面试一定要强调“先脱敏、再私有化部署、设定明确临床评测基准与人工复核机制”，拒绝盲目调用外部公网 API。', en: 'Maps directly to JD Req #2! Always emphasize: de-identify first, deploy on-prem, benchmark rigorously, and keep clinicians in the loop.' }
        },
        {
          id: 'security',
          title: { zh: '安全与合规护城河 (等保 2.0 / 脱敏 / 容灾)', en: 'Security & Compliance (MLPS 2.0 / De-ID / DR)' },
          role: { zh: '遵循等保 2.0 三级、《数据安全法》《个保法》：内外网物理/网闸隔离、PHI 患者隐私脱敏、最小权限审计、双活容灾与应急演练。', en: 'Enforces MLPS 2.0 Level 3 & privacy laws: intranet/internet air-gapping, PHI de-identification, RBAC auditing, active-active DR, and downtime drills.' },
          interviewTip: { zh: '面试加分杀手锏：在回答任何数据或 AI 问题时主动提一句“患者隐私脱敏与数据不出院”，面试官好感度瞬间翻倍。', en: 'Instant credibility booster: proactively mentioning PHI scrubbing and on-prem data residency shows mature engineering judgment.' }
        }
      ]
    }
  ]
};
