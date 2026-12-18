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
        zh: '紧扣简历技术栈，突出最稳的主力组合「Java + SQL（工程主力与关系型建模）+ Python/TypeScript（全栈接口、监控工具与实验验证）」：在 Stuverse 全栈平台（PostgreSQL/pgvector、FastAPI、JWT、Docker）中重点深耕多对多建表、Posts 软删除与 60 秒一次性 Ticket 的 WebSocket 实时推送及测试；并在智源开发网页内容监控系统（Java 课程作业作为简历备考底牌）。',
        en: 'Align cleanly with your resume stack while leading with Java + SQL (primary comfort) + Python/TypeScript (full-stack, monitoring & experiments)—highlighting Stuverse (PostgreSQL/pgvector, FastAPI, JWT, Docker, plus your deepest work on many-to-many tables, soft-delete Posts & 60s-ticket WebSocket) and BAAI’s monitoring tool.'
      },
      keywords: ['Java & SQL (Primary)', 'PostgreSQL / pgvector', 'FastAPI · JWT · WS', 'Python / TypeScript', 'Docker & Testing']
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
        zh: '以简历两大 AI 实践为根本，补充代码与报告里的真实一手数据：① ANU 生成模型实验——NanoGPT 17 组语料配比（`train.bin/val.bin`，~90h，全量 PPL 26.34→21.23，4 类误差分析）与 Flow Matching（sinusoidal time embedding + Euler ODE，D=2/8/32 稳定性与消融权衡）；② 团队项目 Stuverse 中的 `sentence-transformers + pgvector` 语义检索协同实践。',
        en: 'Anchor in your resume’s AI work enriched with real numbers: (1) ANU generative benchmarks—NanoGPT 17-trial mixing (`train.bin/val.bin`, ~90h, full-test PPL 26.34→21.23, 4-class error analysis) & Flow Matching (sinusoidal time embedding + Euler ODE, D=2/8/32 stability & ablations); (2) Stuverse’s `sentence-transformers + pgvector` retrieval integration.'
      },
      keywords: ['PyTorch & HF Datasets', 'NanoGPT (17 Trials)', 'Flow Matching / ODE', 'pgvector & Embeddings', 'Controlled Eval']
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
        zh: '这是你的绝对强项！用「英语本科+2年建行一线→ANU 计算机硕士」证明超强跨界学习力；用「智源 FlagOS/国创中心跨部门推进 + 非洲联盟外籍专家接待」及「建行跨行支付测试验收与业务梳理」证明顶级沟通与落地排障能力。',
        en: 'Your standout edge! Prove rapid learning via your transition from English/Banking to an ANU Master of Computing, and prove communication/troubleshooting via BAAI cross-department projects and CCB cross-bank payment UAT.'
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
        zh: '亮出你远超纯校招生的成熟职场服务底色：建行 2 年一线客户服务（开立千余养老金账户、千万级产品与日常高频查询处理）+ 智源开发监控系统主动保障部门效率，展现“真诚共情、扛得住急事、不推诿”的靠谱气质。',
        en: 'Highlight your proven real-world service maturity: 2 years serving frontline clients at CCB (1,000+ pension accounts, high-trust communication) plus proactively building BAAI’s monitoring tool to protect team efficiency.'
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
        zh: '坦诚暂无直接医院实习、也未提前接触过院内真实生产系统（绝不装懂编造），精准打出“强合规行业迁移 + 踏实从一线学起”王牌：建行跨行支付金融系统测试验收与医院业务系统同属高可靠强监管民生场景，叠加扎实的数据留痕意识与谦虚执行力，能踏实跟前辈快速上手。',
        en: 'Be 100% candid about lacking hospital internships and live HIS exposure (never bluff)—highlight transferable rigor from CCB’s regulated cross-bank payment UAT plus a grounded, humble attitude to learn hospital workflows from senior staff.'
      },
      keywords: ['Honest & Grounded', 'Regulated UAT Transfer', 'Audit & Soft Delete', 'Data Privacy Red Lines', 'Fast Onboarding']
    }
  ],

  tracks: [
    { id: 'resume_deep', name: { zh: '简历与项目深挖', en: 'Resume & Projects' }, req: 'req2', icon: '★' },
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
      title: { zh: '背熟量身定制的 1.5 分钟中英文自我介绍', en: 'Master Your Personalized Bilingual Self-Intro' },
      desc: {
        zh: '把「ANU 计算机硕士 + 智源实习 + 建行跨行支付验收与一线服务 + 英语专八」串成诚实踏实的逻辑闭环，让面试官一听就信任你。',
        en: 'Connect ANU Master of Computing, BAAI internship, CCB payment UAT & client service, and TEM-8 English into one grounded, memorable narrative.'
      },
      actionTab: 'questions',
      actionFilter: 'bilingual_intro'
    },
    {
      step: '02',
      title: { zh: '攻克简历与真实项目深挖题（严守真实分工边界）', en: 'Nail Resume & Real-Commit Project Deep-Dives' },
      desc: {
        zh: '提前练透 Stuverse（多表/软删除/60s SHA-256 Ticket WebSocket）、NanoGPT 17 组实验/Flow Matching、智源监控、建行验收及 Java 作业备考题。',
        en: 'Rehearse real follow-ups on Stuverse (tables/soft-delete/60s SHA-256 WS ticket), NanoGPT/Flow Matching, BAAI monitor, CCB UAT, and Java resume backup.'
      },
      actionTab: 'questions',
      actionFilter: 'resume_deep'
    },
    {
      step: '03',
      title: { zh: '选学速览：医院 IT 基础名词与隐私红线速查', en: 'Optional Quick Reference: Hospital IT Terms & Privacy' },
      desc: {
        zh: '面试绝不硬装“提前学过 HIS/EMR”，但可花 15 分钟快速认个脸熟、记牢患者隐私与只读备库常识，听懂评委提问不发懵。',
        en: 'Never pretend you studied HIS/EMR beforehand—just skim core terminology and data-privacy red lines in 15 minutes so panel questions feel familiar.'
      },
      actionTab: 'domain',
      actionFilter: null
    },
    {
      step: '04',
      title: { zh: '专攻「🔥 6分钟快问」实战舱 + 定制 AI 追问', en: 'Drill the 🔥 6-Min Q&A Sprint + AI Panel' },
      desc: {
        zh: '按真实 4+6 考情，先用 360 秒全局倒计时刷完 3 套 6 分钟快问卷，再用 AI 对练的“6 分钟快问高压官”打磨 60-90 秒收口。',
        en: 'Rehearse the exact 4+6 format: run all 3 timed 360-second Q&A sets, then drill crisp 60–90s answers with the 6-Min AI Panel mode.'
      },
      actionTab: 'sprint6',
      actionFilter: null
    }
  ],

  // 4-Minute PPT + 6-Minute Q&A Battle Blueprint
  sprint6Blueprint: [
    {
      slot: '0:00 – 1:30',
      qNum: 'Q1',
      title: { zh: '紧盯 PPT 核实“本人实际承担的工作”与演示成果', en: 'Verify Personal Code Ownership & Demo Proof from PPT' },
      desc: { zh: '评委刚听完 4 分钟 PPT，第 1 问 90% 直接挑你最核心的项目追问“哪行代码是你亲手写的、哪些是队友写的、最难问题怎么排查、演示看哪 3 个细节”。', en: 'Right after your 4-min PPT, panels almost always probe which exact code/tables you personally wrote vs. teammates and what technical proof your demo shows.' }
    },
    {
      slot: '1:30 – 3:00',
      qNum: 'Q2',
      title: { zh: '编程、数据库与数据处理硬核实操', en: 'Coding, PostgreSQL/SQL & Clinical Data Hygiene' },
      desc: { zh: '紧扣通知“所用语言、数据库、工具”：Java 主力与 AI 辅助边界、SQL 慢查询排查、CTE + LAG() 窗口函数、脏数据校验或软删除与事务细节。', en: 'Targets the notice’s exact focus on languages, databases & tools: Java/AI coding honesty, slow SQL, CTE/window functions, dirty data checks, and soft-delete design.' }
    },
    {
      slot: '3:00 – 4:30',
      qNum: 'Q3',
      title: { zh: 'AI 实验验证 × 医院务实切入与隐私红线', en: 'AI Evaluation Rigor × Grounded Hospital Fit & Privacy' },
      desc: { zh: '考察课程 AI 实验的真实评估方法如何用到科室工具调研，以及是否守住数据不出内网、脱敏、不夸大临床 AI 的务实边界。', en: 'Tests how your empirical AI evaluation habits transfer to vetting tools for the department while staying humble and upholding strict data privacy.' }
    },
    {
      slot: '4:30 – 6:00',
      qNum: 'Q4',
      title: { zh: '跨界稳定性、临床服务心态与 60 秒收口', en: 'Cross-Domain Fit, Service Mindset & 60s Closer' },
      desc: { zh: '人事/主任拍板题：英语+建行转计算机为什么选医院、早高峰应急或临床投诉怎么处理、60 秒内给出真诚踏实的录用理由。', en: 'Final decision check from Director/HR: cross-domain motivation, frontline service & outage composure, or a tight 60-second sincere closer.' }
    }
  ],

  sprint6Rules: [
    { zh: '① 30 秒亮核心结论：先给“结论 + 分点框架”，再补 1 个具体数据/案例，绝不绕弯铺垫。', en: '① Lead with the answer in 30s: state conclusion + structure first, then 1 crisp example.' },
    { zh: '② 单题严控 60～90 秒：6 分钟要答 3～4 题，单题超 90 秒容易被打断且挤占高分题时间。', en: '② Cap each answer at 60–90s: rambling past 90s invites interruption and crowds out strong questions.' },
    { zh: '③ 实事求是不抢功不画饼：清晰切分本人提交与队友模块，坦诚未接触医院生产系统，绝不假大空。', en: '③ Razor-honest, zero hype: separate your commits from teammates, own lack of hospital exposure candidly, and stay grounded.' },
    { zh: '④ 守住工程与隐私常识：凡提数据库必提只读库/留痕，凡提 AI 评估必提数据不出内网、脱敏与客观评测。', en: '④ Anchor practical guardrails: pair SQL with read replicas/auditability, and AI evaluation with on-prem privacy & honest metrics.' }
  ],

  sprint6Sets: [
    {
      id: 'set_a',
      badge: { zh: '套卷 A · 标准 4+6 必考卷', en: 'Set A · Standard 4+6 Core' },
      title: { zh: 'PPT 实担核查 + SQL 实操 + Stuverse WebSocket 安全与软删除 + 跨界动机', en: 'PPT Ownership + Hospital SQL + Stuverse WS Security & Soft Delete + Career Arc' },
      desc: { zh: '最贴合刚讲完 4 分钟 PPT 后的真实三合一评委提问顺序，强烈建议考前至少刷 2 遍。', en: 'Mirrors the most likely 3-panel question sequence right after your 4-min PPT.' },
      qIds: ['q41', 'q02', 'q32', 'q31']
    },
    {
      id: 'set_b',
      badge: { zh: '套卷 B · 技术演示高压卷', en: 'Set B · Tech & Demo Deep-Dive' },
      title: { zh: 'Java主力与AI辅助边界 + SQL慢查询 + 幻觉评测原则 + 简历边界压力题', en: 'Java/AI Coding Honesty + Slow SQL + Hallucination Safety + Resume Gap Probe' },
      desc: { zh: '如果技术主任和架构骨干主导 6 分钟提问，专练 Java 主场把控、坦诚应对 Python/AI 辅助与课程作业边界追问。', en: 'High-density technical drill practicing Java home-turf strength, honest AI-assisted coding defense, and coursework boundaries.' },
      qIds: ['q45', 'q03', 'q08', 'q40']
    },
    {
      id: 'set_c',
      badge: { zh: '套卷 C · 务实定位与收口卷', en: 'Set C · Grounded Ops & Closer' },
      title: { zh: '信息中心务实切入 + 早高峰应急排障 + 建行验收迁移 + 60 秒终极收口', en: 'Grounded First Contributions + Outage Triage + CCB Transfer + 60s Closer' },
      desc: { zh: '聚焦新人务实定位、应急排障、服务意识与最后 60 秒真诚收尾，彻底杜绝假大空。', en: 'Focuses on humble junior-engineer fit, outage response, service DNA, and your sincere 60s closer.' },
      qIds: ['q43', 'q18', 'q37', 'q44']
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
