// 30 High-Frequency Bilingual Interview Questions Mapped to the 5 Official JD Requirements
window.QUESTIONS_DATA = [
  // ================= TRACK 1: CODING & DATA TOOLS (Req 1) =================
  {
    id: 'q01',
    track: 'code_data',
    req: 'req1',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '你最熟练的编程语言或数据工具是什么？请讲一个从需求到落地的完整实践案例。',
      en: 'What programming language or data tool are you most proficient in? Walk me through an end-to-end project you delivered.'
    },
    intent: {
      zh: '验证 JD 第 1 条真实水平：你是“真写过能跑的代码/数据流”，还是只在简历上堆名词；同时看你的工程规范意识和量化结果思维。',
      en: 'Verifies JD Req #1: whether you have genuine hands-on coding/data delivery depth—not just buzzwords—along with engineering discipline and measurable outcomes.'
    },
    framework: [
      { zh: '一句话亮明主力栈（如 Python + SQL/Pandas，或 Java/C# + SQL）及熟练场景', en: 'State your primary stack clearly (e.g., Python + SQL/Pandas or Java/C# + SQL) and where you excel' },
      { zh: '背景与痛点（STAR-S/T）：原始数据有多杂、手工流程有多耗时', en: 'Context & bottleneck (S/T): how messy the data or manual process was' },
      { zh: '技术实现细节（STAR-A）：清洗逻辑、关键数据结构/SQL查询、异常处理与自动化', en: 'Implementation details (A): cleaning pipeline, key SQL/algorithms, error handling, automation' },
      { zh: '可量化结果（STAR-R）：耗时缩短比例、准确率提升、可复用的脚本/工具沉淀', en: 'Quantified impact (R): time saved, accuracy gain, reusable tooling created' },
      { zh: '主动关联医院场景：说明该能力如何直接迁移到医院报表、数据治理或 AI 预处理', en: 'Bridge to hospital IT: explain how this transfers to hospital reporting, ETL, or AI data prep' }
    ],
    answer: {
      zh: '我最熟练的是 Python 和 SQL，日常数据分析与原型开发会配合 Pandas、FastAPI 和常见关系型数据库使用。在之前的项目中，团队每周需要汇总来自 4 个不同导出源的业务记录，原本靠人工 Excel 清洗核对要花近半天，还容易因字段格式不一出错。我用 Python + Pandas 写了一套自动化 ETL 校验脚本，先做主键去重、时间格式标准化与空值规则检查，再写入 MySQL 并用 SQL 窗口函数生成汇总指标，最后增加异常日志告警和校验报表。上线后把每周 4 小时的手工处理压缩到 2 分钟内，数据一致性错误归零。放到医院信息中心场景里，这套“标准化清洗 + 自动化校验 + SQL 汇总”的能力可以直接用来支撑临床科研数据提取、院内运营报表和 AI 验证前的数据准备工作。',
      en: 'My strongest stack is Python and SQL, paired with Pandas, FastAPI, and relational databases. In a recent project, my team spent nearly half a day every week manually reconciling records exported from four inconsistent sources in Excel. I built an automated Python/Pandas ETL and validation script that normalized timestamps, deduplicated primary keys, flagged missing or out-of-range fields, loaded clean tables into MySQL, and computed summary metrics via SQL window functions with automated error logging. It cut a 4-hour manual workflow down to under 2 minutes with zero reconciliation errors. In a hospital information center, this exact discipline translates directly to clinical reporting, data quality audits, and preparing reliable datasets for AI PoC validation.'
    },
    followUps: [
      { zh: '如果数据量从几万行涨到几千万行，你这套 Pandas 脚本内存爆了怎么办？', en: 'What if the dataset scales from 50k rows to 50M rows and Pandas runs out of memory?' },
      { zh: '你平时如何给自己的代码或 SQL 做测试和版本管理？', en: 'How do you test and version-control your scripts and SQL queries?' }
    ],
    pitfalls: {
      zh: '忌泛泛而谈“我会 Python/Java/C++/Go 全都会”，却讲不出一个具体的排错或优化细节；忌只讲调包不讲数据校验与边界异常。',
      en: 'Avoid claiming "I know 6 languages" without concrete debugging/optimization depth, or skipping edge-case validation.'
    }
  },
  {
    id: 'q02',
    track: 'code_data',
    req: 'req1',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '某临床科室临时需要统计全院近一年某病种的住院人次、平均住院日和 30 天再入院率，你如何用 SQL / Python 高效且安全地交付？',
      en: 'A clinical department urgently requests a 1-year report on inpatient admissions, average length of stay (ALOS), and 30-day readmission rate for a specific disease. How do you deliver it efficiently and safely?'
    },
    intent: {
      zh: '综合考察 SQL 核心能力（窗口函数/聚合）、医疗业务口径对齐、生产库安全红线以及患者隐私保护意识。',
      en: 'Tests SQL mastery (window functions/aggregations), clinical metric definition alignment, production database safety, and patient privacy awareness.'
    },
    framework: [
      { zh: '先对齐业务口径：按 ICD-10 主诊断还是包含次诊断？住院日怎么算？30 天再入院是否限同病种？', en: 'Align clinical definitions first: primary vs. secondary ICD-10 diagnosis? Same-disease or all-cause 30-day readmission?' },
      { zh: '安全与合规红线：绝不直连生产 HIS 跑全表重查询，优先查只读备库/CDR；审批单齐全且输出脱敏', en: 'Safety & compliance: never run heavy scans on live production HIS; use read replica/CDR, verify approval, strip PII/PHI' },
      { zh: 'SQL 技术实现：用 CTE 过滤时间与诊断码，用 LEAD/LAG 窗口函数按患者主索引（EMPI）计算相邻出入院间隔 ≤ 30 天', en: 'SQL implementation: CTE to filter dates & ICD codes, then LEAD/LAG window functions partitioned by Patient ID (EMPI) to flag ≤30-day readmissions' },
      { zh: '交叉核验：随机抽样 5-10 份病案核对明细，并与统计室/病案室历史总数对账，避免口径偏差', en: 'Cross-validation: spot-check 5–10 individual patient records and reconcile totals against Medical Records dept benchmarks' }
    ],
    answer: {
      zh: '我会按“先定口径、再保安全、后写代码、最后核账”四步交付。第一步先和科室确认清楚统计口径：病种是按病案首页 ICD-10 主诊断还是包含次诊断、未出院在院患者算不算、30 天再入院是指同病种还是全因再入院，避免返工。第二步守住安全红线：确认数据提取审批流程，绝不在门诊高峰直接对生产 HIS 跑大表扫描，而是走只读备库或 CDR 临床数据中心；若科室只需汇总指标，就不导出患者姓名、身份证号和手机号，若确需科研明细则做去标识化脱敏。第三步技术实现上，用 SQL 的 CTE 先过滤近一年已出院且匹配 ICD 编码的记录，利用 `DATEDIFF` 算平均住院日，再按患者唯一主索引（EMPI）用 `LAG()` 窗口函数按入院时间排序，判断本次入院距上次出院是否 ≤ 30 天，最后用 Python 做异常值检查（比如住院日为 0 或负数）并生成清晰图表。第四步交付前抽查 5-10 条原始病历核对，并与历史月报总数交叉验证无误后再反馈科室。',
      en: 'I would follow four steps: align definitions, safeguard systems & privacy, implement cleanly, and cross-verify. First, confirm exact clinical definitions with the department—primary vs. secondary ICD-10 codes, whether currently admitted patients are excluded, and all-cause vs. same-disease 30-day readmission. Second, follow hospital safety rules: confirm authorization, query a read replica or CDR instead of locking production HIS tables, and strip PII/PHI unless an approved de-identified dataset is explicitly needed. Third, write a readable SQL CTE filtering discharged cases by date and ICD-10, compute ALOS, and use the `LAG()` window function partitioned by patient EMPI ordered by admission date to flag intervals ≤30 days, then run a quick Python sanity check for negative/outlier durations. Finally, spot-check 5–10 patient records and reconcile overall counts against historical reports before delivery.'
    },
    followUps: [
      { zh: '同一个患者在医院办过两张就诊卡（不同 Patient_ID），你怎么避免再入院率算漏？', en: 'What if the same patient registered under two separate hospital card IDs—how do you avoid undercounting readmissions?' },
      { zh: '如果科室催着 1 小时后开会要用，你会如何排优先级和沟通预期？', en: 'If they need it for a meeting in 1 hour, how do you prioritize and manage expectations?' }
    ],
    pitfalls: {
      zh: '忌不问口径直接埋头写 `SELECT *`；忌忘记提“只读备库/CDR”和“数据脱敏审批”，这两点是医院信息中心最看重的工程素养。',
      en: 'Never jump straight to `SELECT *` on production tables without clarifying clinical definitions, read-replica usage, and privacy approval.'
    }
  },
  {
    id: 'q03',
    track: 'code_data',
    req: 'req1',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '一条原本几百毫秒的数据库查询突然变慢到十几秒，你如何排查与优化？',
      en: 'A database query that used to run in milliseconds suddenly takes over 10 seconds. How do you diagnose and optimize it?'
    },
    intent: {
      zh: '考察数据库底层基本功与排障逻辑：是否懂执行计划、索引失效、锁阻塞以及医院高并发业务库特性。',
      en: 'Assesses database fundamentals and troubleshooting discipline: execution plans, index invalidation, lock contention, and production database awareness.'
    },
    framework: [
      { zh: '先区分“单条慢”还是“全局慢”：看数据库 CPU/IO/连接数、是否存在慢查询堆积或锁等待（Lock Wait）', en: 'Isolate scope: check DB CPU/IO/connections and active lock waits to see if it is localized or system-wide' },
      { zh: '看执行计划（EXPLAIN）：关注 type 是否退化为全表扫描（ALL）、实际扫描行数 rows、是否触发 Using filesort/temporary', en: 'Inspect EXPLAIN plan: check for full table scans, high rows examined, filesorts, or temp tables' },
      { zh: '排查常见索引失效原因：对索引列做函数计算/隐式类型转换、前导模糊查询 LIKE "%xxx"、联合索引违背最左前缀、数据量暴涨导致统计信息过期', en: 'Check index killers: functions on indexed columns, implicit type casting, leading-wildcard LIKE, leftmost prefix violation, stale statistics' },
      { zh: '落地优化手段：只查必要字段避免 SELECT *、建合理覆盖/联合索引、分批/分页优化、大历史表按时间归档分区、读写分离', en: 'Apply fixes: drop SELECT *, add covering/composite indexes, paginate properly, archive/partition old tables, route reports to read replicas' }
    ],
    answer: {
      zh: '我会先判断是全局卡顿还是单条 SQL 的问题：先看数据库监控和当前活跃会话，排查有没有大事务锁表、连接池打满或别人正在跑全表导出报表。确认是单条 SQL 问题后，用 `EXPLAIN` 分析执行计划，重点看是否走索引、扫描行数以及有没有 `Using filesort` 或临时表。医院系统里常见“突然变慢”的根因通常有几类：一是表数据量增长过阈值，统计信息过期导致优化器选错索引；二是查询条件里对日期或病历号做了函数包装、隐式类型转换（比如字符串列传数字），或者写了 `LIKE "%关键词%"` 导致索引失效；三是 `SELECT *` 回表代价过高。优化时我会先重写 SQL 消除索引失效点并只取必要列，在测试环境验证建联合索引或覆盖索引的效果，长期则配合历史数据冷热归档和读写分离，避免报表查询拖垮在线业务库。',
      en: 'First, I distinguish between a global DB bottleneck and a single-query regression by checking CPU/IO, active sessions, and lock waits (e.g., an unindexed export locking tables). Once isolated to the query, I run `EXPLAIN` to inspect index usage, examined row counts, filesorts, or temporary tables. Common culprits for sudden slowdowns include data volume crossing a threshold with stale optimizer statistics, functions or implicit type casts on indexed columns (e.g., comparing a varchar patient ID to an integer), leading-wildcard `LIKE`, or heavy `SELECT *` lookups. I fix the SQL to preserve indexability, project only needed columns, validate composite/covering indexes in staging, and recommend read-replica routing or historical partitioning long-term.'
    },
    followUps: [
      { zh: '给一张几千万行的核心生产大表加索引，直接执行 `ALTER TABLE` 会有什么风险？', en: 'What is the risk of directly running `ALTER TABLE ADD INDEX` on a 50-million-row live table?' },
      { zh: '索引是不是越多越好？', en: 'Should we add indexes to every column we query?' }
    ],
    pitfalls: {
      zh: '忌只说“加索引”三个字就结束；忌忽视生产表直接加索引可能锁表影响临床业务的风险。',
      en: 'Avoid simply saying "add an index" without mentioning EXPLAIN, index-invalidation pitfalls, or online DDL locking risks.'
    }
  },
  {
    id: 'q04',
    track: 'code_data',
    req: 'req1',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '医疗数据往往“脏、杂、非结构化”（如编码不统一、空值、单位混用、自由文本），你在数据清洗与特征准备上有哪些实践经验？',
      en: 'Medical data is notoriously messy—inconsistent codes, missing values, mixed units, and free text. How do you approach data cleaning and quality validation?'
    },
    intent: {
      zh: '连接 JD 第 1 条和第 2/5 条：垃圾进垃圾出（GIGO），AI 验证与统计报表成败 70% 在数据质量。',
      en: 'Bridges JD Req #1, #2, and #5: garbage-in-garbage-out—70% of both hospital reporting and AI PoC quality depends on rigorous data cleaning.'
    },
    framework: [
      { zh: '先做数据画像（Data Profiling）：统计缺失率、分布、重复键、枚举值清单，不盲洗', en: 'Profile before cleaning: inspect missingness, distributions, duplicates, and distinct enum values' },
      { zh: '分层清洗规则：格式标准化（日期/单位换算）、编码映射（院内自定义码→ICD-10/标准字典）、异常值识别（如体温 370℃ 需区分录入错误与真实极值）', en: 'Layered cleaning: normalize dates/units, map local codes to standard dictionaries (ICD-10), separate data-entry typos (e.g., 370°C temp) from real clinical extremes' },
      { zh: '缺失值绝不一刀切：医疗场景中“某项检查缺失”本身可能有临床含义（医生认为无需检查），不能盲目填均值', en: 'Handle missingness carefully: in medicine, missing lab tests are often informative (not ordered by clinician)—never blindly impute means' },
      { zh: '建立自动化质控断言与血缘记录：保留原始层（Raw）→清洗层（Clean），每步输出质控报告，确保可追溯', en: 'Automated QA & lineage: preserve Raw → Clean layers with schema assertions and audit logs for full traceability' }
    ],
    answer: {
      zh: '处理复杂脏数据时，我的原则是“先画像、分规则、保溯源、不盲目填补”。拿到数据先用 Python/SQL 做全面探查，摸清缺失率、重复主键和值域分布。清洗时分三层：第一层做结构与单位标准化，比如统一时间戳、把不同仪器的检验单位做换算、将院内历史别名映射到标准编码表；第二层做逻辑与范围校验，比如出院时间早于入院时间、体温 370℃ 这类明显录入错误要单独隔离并反馈源系统，而不是直接静默删掉；第三层特别注意医疗语义下的缺失值——很多时候某项检验为空是因为临床上没必要查，如果盲目用均值填充反而会误导后续统计或 AI 模型，通常保留缺失标记或与业务方确认。整个过程坚持“原始数据只读留痕”，所有清洗规则代码化并输出每批次的质控报告，确保任何异常都能追溯。',
      en: 'My principle for messy data is: profile first, apply explicit rules, preserve lineage, and never impute blindly. I begin with Python/SQL profiling to measure missing rates, duplicate keys, and value distributions. Then I clean in layers: first standardize formats, units, and local-to-standard code mappings; second run logical sanity checks (like discharge before admission or impossible vitals like 370°C), quarantining anomalies with a log rather than silently dropping them; third treat clinical missingness cautiously—an unrecorded lab test often carries clinical meaning, so blind mean-imputation can distort models. Finally, I keep raw data immutable, version all cleaning rules in code, and emit an automated data-quality report per run.'
    },
    followUps: [
      { zh: '对于大段非结构化的医生自由文本病历，你会用什么方法抽取关键字段？', en: 'How would you extract structured fields from free-text clinical notes?' }
    ],
    pitfalls: {
      zh: '忌说出“缺失值直接删掉或全填平均值”；忌直接覆盖原始数据导致无法对账。',
      en: 'Avoid saying "just drop missing rows or fill with the mean," and never overwrite raw source data.'
    }
  },
  {
    id: 'q05',
    track: 'code_data',
    req: 'req1',
    freq: 'mid',
    difficulty: 'advanced',
    timeSec: 120,
    title: {
      zh: '如果让你开发一个轻量级院内工具（例如：定时校验两个系统账目/医嘱是否一致并自动推送告警），你会怎么设计？',
      en: 'If asked to build a lightweight internal hospital tool (e.g., scheduled reconciliation between two systems with automated anomaly alerts), how would you design it?'
    },
    intent: {
      zh: '考察基本软件工程思维：配置解耦、幂等性、日志监控、可维护性，能否写出“同事也能接手维护”的工程代码。',
      en: 'Tests practical software engineering: modular design, idempotency, observability, and maintainability so colleagues can run and inherit your tool.'
    },
    framework: [
      { zh: '架构极简可靠：定时任务调度 + 只读数据拉取模块 + 规则比对引擎 + 告警通知 + 结果持久化', en: 'Keep architecture lean: scheduler + read-only fetchers + diff/rule engine + alert dispatcher + audit store' },
      { zh: '工程可靠性：接口超时重试、失败降级、幂等执行（重跑不重复发垃圾告警）、限流避免影响业务系统', en: 'Reliability: timeouts/retries, idempotent reruns (no duplicate alert storms), rate-limiting to protect source systems' },
      { zh: '配置与安全：数据库连接串和密钥不硬编码（走环境变量/配置中心），支持差异明细导出方便快速对账', en: 'Security & config: no hardcoded credentials, externalized configs, actionable diff reports with record IDs' },
      { zh: '可交接性：写清 README、结构化日志、关键监控指标，方便团队其他工程师维护', en: 'Maintainability: structured logs, clear README, and health-check heartbeat so teammates can operate it easily' }
    ],
    answer: {
      zh: '对于院内工具，我更追求“简单稳健、好排错、好交接”而不是过度设计。我会拆成四个清晰模块：数据采集层（通过只读视图或标准接口限流分页拉取，避免给业务系统施压）、规则比对层（配置化定义对账字段和允许误差）、告警与留痕层（发现差异先落库记录再按等级推送企业微信/钉钉/邮件，并做去重防刷屏）以及调度监控层（加任务心跳监控，防止脚本静默挂掉没人知道）。工程细节上，严格做到敏感配置不写死在代码里、任务支持按日期幂等重跑、每条差异都附带可定位的单据号和完整日志，并附上简明文档方便同事维护。',
      en: 'For internal hospital tooling, I prioritize reliability, observability, and maintainability over over-engineering. I would structure it into four clean modules: rate-limited read-only extractors, a configurable reconciliation engine, an audit store with deduplicated alerts (avoiding alert fatigue), and a scheduled runner with a dead-man’s-switch heartbeat so silent failures get caught immediately. Credentials stay outside source code via environment variables, jobs are idempotent by date range for safe reruns, and every alert includes actionable record IDs plus clear runbooks for teammates.'
    },
    followUps: [
      { zh: '如果定时任务本身半夜挂了，怎么确保第二天一早你能发现？', en: 'If the cron job itself crashes overnight, how do you guarantee you notice by morning?' }
    ],
    pitfalls: {
      zh: '忌堆砌微服务/Kafka/K8s 等杀鸡用牛刀的架构；忌忘了说幂等、限流和监控告警。',
      en: 'Avoid over-engineering with unnecessary microservices/Kafka; never forget idempotency, rate limiting, and failure monitoring.'
    }
  },

  // ================= TRACK 2: AI FRAMEWORKS & POC VALIDATION (Req 2) =================
  {
    id: 'q06',
    track: 'ai_poc',
    req: 'req2',
    freq: 'must',
    difficulty: 'core',
    timeSec: 180,
    title: {
      zh: '请介绍你熟悉的主流 AI 框架，并详细讲一个你亲手做过 AI 应用验证（PoC）的项目。',
      en: 'Which mainstream AI frameworks are you comfortable with? Walk me through an AI Proof-of-Concept (PoC) you built and validated.'
    },
    intent: {
      zh: 'JD 第 2 条核心必考题！面试官想确认你懂整个“选型→搭原型→定量验证→发现短板并迭代”的闭环，而不只是把官网 Demo 跑通。',
      en: 'Core JD Req #2 must-ask! Evaluates whether you can own the full loop: framework selection → prototyping → quantitative validation → diagnosing failure modes and iterating.'
    },
    framework: [
      { zh: '清晰列出熟悉的主流框架分工：模型训练/推理（PyTorch / HuggingFace / vLLM / Ollama）、应用编排与检索（LangChain / LlamaIndex / 向量库）、传统 ML（Scikit-learn）', en: 'Map frameworks by role: training/inference (PyTorch, HF, vLLM/Ollama), orchestration & RAG (LangChain/LlamaIndex, vector DBs), classical ML (Scikit-learn)' },
      { zh: '业务场景与验证假设：要验证什么核心问题？成功标准提前怎么定的？', en: 'Hypothesis & success criteria: what question did the PoC test, and what metrics defined success upfront?' },
      { zh: '原型架构与迭代过程：Baseline 怎么搭？发现了什么失败案例（如检索不准、格式不稳定、推理太慢）？做了什么改进？', en: 'Architecture & iteration: baseline setup, concrete failure modes found (retrieval misses, format drift, latency), and targeted fixes' },
      { zh: '量化对比数据：改进前后的准确率/召回率/响应时延对比', en: 'Before vs. after metrics: accuracy, recall, latency, or human evaluation gain' },
      { zh: '诚实复盘局限与下一步：说明当前方案边界在哪里、落到医院场景还需要补哪些安全/合规环节', en: 'Honest limitations: boundaries of the PoC and what guardrails are needed for clinical rollout' }
    ],
    answer: {
      zh: '在主流 AI 框架方面，我平时深度使用 PyTorch 和 HuggingFace 做模型加载、微调与推理评测，在大模型应用验证上用过 LangChain/LlamaIndex 搭配 FAISS/Milvus 做 RAG 原型，也用过 Ollama 和 vLLM 做本地化推理部署。之前我做过一个垂直领域文档智能问答的 PoC 验证：痛点是制度和专业文档多、关键词搜索经常漏检。我先搭了一个最简 Baseline（固定长度切块 + 通用 Embedding + 开源 7B 模型），用自己构建的 100 条真实高频问答测试集跑评测，发现首版准确率只有 68%，主要错在专业术语召回不全和跨段落表格被切碎。随后我做了三轮针对性优化：一是按章节标题结构化切块并保留表格完整；二是升级为“向量检索 + BM25 关键词混合检索 + Rerank 重排”；三是在 Prompt 中强制要求“仅依据检索片段作答并标注出处，检索不到直接拒答”。最终测试集准确率和引用溯源率提升到 91%，单次响应控制在 2.5 秒内。这段经历让我深刻体会到：AI 应用验证的核心不是盲目追最大模型，而是用小成本快速建立评测集、精准定位瓶颈并迭代。',
      en: 'Across mainstream AI frameworks, I work hands-on with PyTorch and HuggingFace for model loading, fine-tuning, and evaluation, LangChain/LlamaIndex with FAISS/Milvus for RAG prototyping, and vLLM/Ollama for local serving. In a domain document QA PoC I built, keyword search kept missing specialized terminology. I started with a lean baseline (fixed chunking + general embeddings + local 7B LLM) and benchmarked it against a 100-question evaluation set. Initial accuracy was only 68% due to missed jargon and broken tables. I iterated in three steps: structure-aware chunking preserving tables, hybrid retrieval (dense vector + BM25 + cross-encoder reranking), and strict citation-grounded prompting with explicit abstention when evidence is absent. Accuracy and grounded citation rate rose to 91% with 2.5s latency. The big takeaway I bring to hospital IT is that real AI validation is driven by disciplined evaluation sets and failure analysis—not chasing model hype.'
    },
    followUps: [
      { zh: '你刚才提到的 100 条评测集是怎么构建的？怎么避免“自己出题自己考”导致虚高？', en: 'How did you build that 100-item evaluation set without leaking biases or overfitting to your own test cases?' },
      { zh: '为什么选混合检索 + Rerank？增加 Rerank 后延迟涨了多少？', en: 'Why add hybrid search and reranking, and what was the latency trade-off?' }
    ],
    pitfalls: {
      zh: '忌只说“调了 OpenAI API 做了个聊天机器人”；忌拿不出任何评测指标、失败案例和迭代过程。',
      en: 'Avoid saying "I called an API and made a chatbot" with zero metrics, failure analysis, or iteration.'
    }
  },
  {
    id: 'q07',
    track: 'ai_poc',
    req: 'req2',
    freq: 'must',
    difficulty: 'core',
    timeSec: 180,
    title: {
      zh: '如果医院想做一个「院内临床指南 / 医保政策智能问答助手（RAG）」，你怎么从 0 到 1 开展应用验证？',
      en: 'Suppose the hospital wants an internal RAG assistant for clinical guidelines and medical insurance policies. How do you design and execute the PoC from 0 to 1?'
    },
    intent: {
      zh: '极高频实战题！医院信息中心当前最主流的 AI 落地方向就是“私有化知识库 RAG”。考察你是否懂完整端到端验证工程。',
      en: 'Top real-world scenario in hospital IT today: on-premise RAG. Evaluates end-to-end engineering maturity from document ingestion to clinician evaluation.'
    },
    framework: [
      { zh: '1. 场景收敛与分级：先选高频、低直接诊疗风险的子集（如医保报销规则、院内感控/制度 SOP、检验注意事项），明确只做辅助参考不替代医嘱决策', en: '1. Scope safely: start with high-frequency, lower-risk corpora (insurance rules, hospital SOPs, exam prep) as decision support—not autonomous diagnosis' },
      { zh: '2. 知识库治理（成败关键）：PDF/扫描件 OCR、表格与流程图解析、按标题语义切分、挂接文档版本号与生效日期元数据（避免答出过期医保政策！）', en: '2. Document governance: clean OCR/tables, section-aware chunking, attach effective-date & version metadata (critical to avoid outdated policy answers!)' },
      { zh: '3. 私有化技术架构：院内部署中文/医疗 Embedding + BM25 混合检索 + Rerank + 私有化 LLM（vLLM/Ollama），强制溯源到原文页码/条款', en: '3. On-prem stack: local medical/Chinese embeddings + BM25 hybrid retrieval + reranker + on-prem LLM (vLLM/Ollama) with mandatory clause-level citations' },
      { zh: '4. 双层评测体系：检索层看 Recall@K/MRR，生成层看忠实度（Faithfulness）、幻觉率、拒答准确率与响应时间，最后邀请 3-5 位业务骨干盲测打分', en: '4. Two-tier evaluation: retrieval (Recall@K/MRR) + generation (faithfulness, hallucination rate, abstention accuracy, latency), validated by domain staff blind review' },
      { zh: '5. 灰度试点与反馈闭环：小范围科室试用 + 点赞/纠错收集 + 知识库定时更新机制', en: '5. Pilot & feedback loop: narrow-department pilot, thumbs-up/down error logging, and versioned doc refresh pipeline' }
    ],
    answer: {
      zh: '我会分五个阶段来做这个 PoC 验证。第一是收敛切入点：先挑 1-2 个痛点最明显、风险可控的文档域，比如医保结算政策和院感/护理制度，避开高风险直接开处方场景，并明确标注“辅助查询、以原文为准”。第二是文档预处理与元数据治理：医院文件很多是带复杂表格的 PDF 甚至扫描件，我会做好版面解析和表格结构化，并且给每个切片打上“文档名称、版本号、生效时间、适用科室”元数据——这点极其重要，能防止模型把 3 年前作废的医保条款检索出来。第三是搭私有化原型：在院内服务器用 vLLM/Ollama 部署开源中文大模型，检索端用“向量 + BM25 混合检索 + Rerank”，因为医疗和医保包含大量精确编码和专有名词，纯向量容易漏检；生成端强约束模型必须附带原文条款链接，检索证据不足时明确拒答。第四是构建评测集定量验证：拉医保办/医务科整理 80-100 个真实高频问题和陷阱题（无答案题），分别评估检索召回率、生成忠实度、幻觉率和时延。第五是小范围试点：达标后先在 1-2 个科室灰度开放，通过纠错按钮持续迭代文档切分和 Prompt，产出完整验证报告供领导决策是否正式推广。',
      en: 'I would run the PoC in five phases. First, narrow the scope to high-pain, lower-clinical-risk domains such as insurance reimbursement rules and hospital SOPs, clearly framed as reference support. Second, govern document ingestion: parse multi-column PDFs and tables cleanly, and attach metadata like version number, effective date, and department—vital so outdated insurance policies never resurface. Third, build an on-premise prototype using vLLM/Ollama with hybrid retrieval (vector + BM25 + reranker), since exact policy codes and medical terms often fail pure dense search, and enforce clause-level citations plus explicit abstention when evidence is missing. Fourth, benchmark quantitatively with 80–100 real questions plus unanswerable traps curated with domain staff, tracking Recall@K, faithfulness, hallucination rate, and latency. Fifth, run a small pilot with feedback buttons and produce an evidence-backed go/no-go report.'
    },
    followUps: [
      { zh: '如果一份医保政策下个月更新了新版本，旧文档怎么处理才不会干扰回答？', en: 'When an insurance policy is revised next month, how do you prevent stale chunks from polluting answers?' },
      { zh: '如何处理 PDF 里跨页的复杂医保目录表格？', en: 'How do you handle complex multi-page tables in policy PDFs?' }
    ],
    pitfalls: {
      zh: '忌忽略“文档版本时效性”（过时政策误导比答不出更危险）；忌只用纯向量检索不提 BM25 专有名词匹配；忌忘了提数据私有化与原文溯源。',
      en: 'Never overlook document versioning/expiration, exact-term BM25 matching, on-prem hosting, or mandatory source citations.'
    }
  },
  {
    id: 'q08',
    track: 'ai_poc',
    req: 'req2',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 150,
    title: {
      zh: '医疗场景对大模型“幻觉（Hallucination）”容忍度极低，你在 AI 应用验证阶段如何评测和抑制幻觉？',
      en: 'Healthcare has near-zero tolerance for LLM hallucinations. How do you measure and mitigate hallucinations during AI application validation?'
    },
    intent: {
      zh: '直接检验你是否具备医疗 AI 工程安全观，能否拿出具体可落地的评测方法与护栏手段，而不是空喊“调低 temperature”。',
      en: 'Tests clinical AI safety maturity—whether you have concrete mitigation & measurement techniques beyond just saying "lower the temperature."'
    },
    framework: [
      { zh: '1. 先把幻觉分类：事实性幻觉（编造指南/剂量）vs 忠实性幻觉（曲解或无视检索到的上下文）', en: '1. Categorize hallucinations: factual (inventing dosages/guidelines) vs. faithfulness (contradicting retrieved context)' },
      { zh: '2. 技术防线（事前抑制）：高质量 RAG 溯源 + 强制拒答机制 + 低温度解码 + 结构化输出约束（JSON Schema） + 关键规则/数值走确定性代码校验（如剂量范围、医保代码查表）', en: '2. Preventive guardrails: grounded RAG + explicit abstention + low temperature + JSON schema constraints + deterministic rule/lookup checks for dosages and codes' },
      { zh: '3. 事后验证与检测：规则校验（引用是否真存在于原文）、NLI/LLM-as-a-Judge 忠实度自动打分、拒答陷阱题专项测试', en: '3. Automated verification: verify cited spans exist, run NLI / LLM-as-a-Judge faithfulness checks, and test adversarial unanswerable prompts' },
      { zh: '4. 临床兜底（Human-in-the-Loop）：高亮原文证据供医生一键核对，涉及诊疗结论一律由医生最终确认签字', en: '4. Human-in-the-loop: highlight source excerpts for instant clinician verification; require physician sign-off on any clinical output' }
    ],
    answer: {
      zh: '在医疗 AI 验证中，我把控幻觉的核心思路是“不指望大模型自己绝对老实，而是用工程护栏 + 确定性校验 + 人工复核层层兜底”。具体分三层：在生成前，通过高质量 RAG 提供权威依据，并在 Prompt 和系统设计上要求“只基于给定上下文作答、逐句标注引用片段、证据不足必须明确拒答”，同时把确定性的校验交给代码而不是大模型——比如药品剂量阈值、检验危急值、ICD 编码直接查规则库或数据库。在验证评测阶段，我会专门准备两类测试集：正常业务题和“知识库里没有答案的陷阱题”，用忠实度（Faithfulness，回答里的每个论断能否在上下文中找到支撑）和正确拒答率作为硬指标，辅以 RAGAS / LLM-as-a-Judge 做自动化初筛，再由临床专家抽样盲评。在交互落地层，前端直接把模型引用的原文高亮展示在旁边，所有涉及临床的建议坚持“AI 辅助起草 + 医生审核确认”的人机协同闭环。',
      en: 'My philosophy for medical AI safety is never relying on an LLM to police itself—instead, I layer engineering guardrails, deterministic checks, and clinician review. Pre-generation, I ground outputs in curated RAG with mandatory span-level citations and explicit abstention when evidence is absent, while offloading deterministic facts—dosage limits, critical lab thresholds, ICD codes—to rule engines or database lookups. During validation, I benchmark both standard queries and unanswerable adversarial traps, measuring faithfulness and abstention accuracy via automated frameworks (like RAGAS / LLM-as-a-Judge) followed by blind clinician review. Finally, the UI highlights exact source excerpts side-by-side and enforces human-in-the-loop physician approval for any clinical action.'
    },
    followUps: [
      { zh: '如果用另一个大模型（LLM-as-a-Judge）来评测幻觉，裁判模型本身也会出错怎么办？', en: 'If you use LLM-as-a-Judge to score hallucinations, how do you guard against the judge model making mistakes?' }
    ],
    pitfalls: {
      zh: '忌只回答“调低 temperature 或多写几句 prompt 让它别胡说”；忌宣称靠某个算法就能“100% 消除幻觉”。',
      en: 'Never claim you can "100% eliminate hallucinations" or rely solely on lowering temperature and stern prompts.'
    }
  },
  {
    id: 'q09',
    track: 'ai_poc',
    req: 'req2',
    freq: 'high',
    difficulty: 'advanced',
    timeSec: 150,
    title: {
      zh: '医院算力资源有限（例如只有 1～2 张 24G/48G/80G 显卡），且严禁患者数据上公网，你如何做 AI 模型选型与本地部署验证？',
      en: 'Hospital GPU budgets are tight (e.g., one or two 24GB–80GB GPUs) and patient data cannot leave the hospital intranet. How do you select, quantize, and deploy models locally for PoC?'
    },
    intent: {
      zh: '非常贴合国内医院真实条件！考察你懂不懂显存估算、小尺寸模型选型、量化（AWQ/GPTQ/GGUF）和推理框架（vLLM/Ollama）。',
      en: 'Mirrors real hospital constraints! Tests practical knowledge of VRAM math, right-sized open models, quantization (AWQ/GPTQ/GGUF), and local serving (vLLM/Ollama).'
    },
    framework: [
      { zh: '按任务“量体裁衣”：能用轻量化 BERT/传统 ML/规则解决的分类抽取任务，不必硬上大模型，又快又省显存', en: 'Right-size the model: use lightweight BERT/classical ML/rules for structured classification or NER before jumping to large LLMs' },
      { zh: '显存账算得清：例如 7B/8B 模型 FP16 约占 14-16GB 显存，INT4 量化后仅 5-6GB；14B/32B 经 AWQ/GPTQ 量化可跑在单张 24G/48G 卡上，且需为 KV Cache 留足并发余量', en: 'Do the VRAM math: 7B–8B FP16 needs ~15GB (INT4 ~5–6GB); 14B–32B AWQ/GPTQ fits on 24GB–48GB GPUs—always reserve headroom for KV cache and context length' },
      { zh: '推理框架选型：快速单机验证用 Ollama 省心；多用户并发与吞吐压测切换 vLLM / SGLang（PagedAttention + 连续批处理）并暴露兼容 OpenAI 的本地 API', en: 'Serving stack: Ollama for rapid local prototyping; vLLM/SGLang (PagedAttention + continuous batching) with OpenAI-compatible local APIs for multi-user PoC load testing' },
      { zh: '对比验证量化损失：在同套医疗测试集上实测 FP16 vs INT8/INT4 的精度衰减、首字延迟（TTFT）和并发吞吐量', en: 'Benchmark quantization trade-offs: measure accuracy drop, TTFT, and throughput on the same hospital eval set across FP16 vs. INT8/INT4' }
    ],
    answer: {
      zh: '在医院算力受限又必须内网私有化的前提下，我的选型原则是“杀鸡不用牛刀、先算显存账、量化要实测”。首先看任务本身：如果只是病历命名实体抽取、文本分类或结构化预测，轻量级 BERT/医学预训练小模型甚至传统机器学习在单卡上就能毫秒级响应，性价比远高于直接上大模型。如果确实需要生成与复杂理解（如 RAG 问答、出院小结起草），我会优先选中文与医疗表现优秀的开源 7B～32B 模型（如 Qwen 系列开源模型），按显卡容量做精确规划：比如单张 24G 卡运行 14B INT4（AWQ/GPTQ）或 7B/8B FP16，同时给长上下文的 KV Cache 留足显存余量。部署工具上，早期快速验证可用 Ollama 几分钟拉起；进入科室多人并发试用验证时切换到 vLLM 或 SGLang，利用 PagedAttention 和连续批处理提高吞吐，并统一暴露本地 OpenAI 兼容接口方便后续平滑切换模型。最后一定在院内测试集上实测量化前后的效果差异、首字延迟（TTFT）和并发极限，把硬件成本和效果账一起写进验证报告。',
      en: 'Under tight hospital GPU budgets and strict on-prem data residency, I follow three principles: right-size the model, calculate VRAM carefully, and benchmark quantization empirically. First, for NER, triage classification, or tabular prediction, compact biomedical encoders or classical ML run in milliseconds at a fraction of the GPU cost. When generation or RAG reasoning is truly needed, I select strong open-weight 7B–32B models (e.g., Qwen family) sized to available VRAM—accounting for both weights (FP16 vs. AWQ/GPTQ INT4) and KV-cache headroom for long clinical notes. I use Ollama for rapid single-user prototyping and switch to vLLM or SGLang (PagedAttention + continuous batching) behind a standard local OpenAI-compatible API when testing multi-user concurrency. Crucially, I benchmark FP16 vs. quantized accuracy, time-to-first-token (TTFT), and concurrency limits on our evaluation set so leadership sees the real cost-performance trade-off.'
    },
    followUps: [
      { zh: '医院要求处理长达 1 万字的完整住院病程记录，显存突然 OOM 怎么优化？', en: 'If a full inpatient chart hits 10,000+ tokens and triggers GPU OOM, how do you optimize it?' }
    ],
    pitfalls: {
      zh: '忌动不动就说“买 8 张 H100 跑满血 671B”；忌对显存占用和量化概念毫无定量概念。',
      en: 'Never casually assume "just buy an 8xH100 cluster," and avoid vague answers lacking basic VRAM/quantization awareness.'
    }
  },
  {
    id: 'q10',
    track: 'ai_poc',
    req: 'req2',
    freq: 'high',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '如何科学评估一个 AI 应用验证（PoC）到底算不算“成功”？哪些指标决定它能否进入临床试点？',
      en: 'How do you scientifically evaluate whether an AI PoC is successful and ready to advance to a clinical pilot?'
    },
    intent: {
      zh: '区分“学生跑通实验”和“医院工程师做应用验证”的分水岭！看你懂不懂把技术指标翻译成临床价值与安全门槛。',
      en: 'Separates academic experiments from real healthcare engineering: translating ML metrics into clinical value, workflow speed, and safety gates.'
    },
    framework: [
      { zh: '维度一：算法与安全指标（分场景定红线）——筛查类重高召回/灵敏度（漏诊代价大），辅助问答重忠实度与零严重幻觉', en: '1. Clinical accuracy & safety gates: high Sensitivity/Recall for screening (missing cases is costly); faithfulness & zero critical hallucinations for QA' },
      { zh: '维度二：工程性能与稳定性——首字延迟 TTFT、端到端耗时、并发能力、异常降级不影响主业务（HIS/EMR）', en: '2. Engineering reliability: TTFT, total latency, peak concurrency, and graceful degradation without disrupting HIS/EMR' },
      { zh: '维度三：临床效率与采纳度——医生真实省了多少分钟？生成内容修改率（Edit Distance / 采纳率）是多少？', en: '3. Clinical workflow impact: actual minutes saved per note/patient, clinician acceptance rate, and edit ratio' },
      { zh: '维度四：合规与运维成本——隐私脱敏完备性、审计日志可追溯、GPU/人力维护成本是否可持续', en: '4. Compliance & TCO: PHI compliance, audit logs, and sustainable hardware/maintenance cost' }
    ],
    answer: {
      zh: '我认为判断医院里的 AI PoC 是否成功，绝不能只看离线 Accuracy 一个数，而是要过“四道门”。第一道是临床效果与安全门槛：根据场景挑对核心指标——比如危急值/影像初筛最怕漏诊，核心看灵敏度（Recall）和阴性预测值；病历问答最怕胡说，核心看忠实度和严重错误率为零。第二道是工程体验门槛：门诊医生看一个病人可能只有几分钟，如果模型推理要等 15 秒，再准也没人用，同时必须验证 AI 服务故障时能秒级降级，绝不拖慢原有 HIS/EMR。第三道是临床真实收益门槛：在对照试点里看医生实际节省了多少录入/查询时间、AI 草稿的“直接采纳率”和“修改比例”，如果医生改 AI 写的东西比自己写还累，那这个 PoC 就不算成功。第四道是合规与投入产出门槛：数据脱敏、操作留痕和单卡算力成本都在医院可承受范围内。四道门同时量化达标，才建议推进小范围临床试点。',
      en: 'In healthcare, a single offline accuracy score never makes a PoC successful—I evaluate across four gates. First, clinical safety & task-aligned metrics: high Sensitivity/Recall for screening where false negatives are dangerous, and high faithfulness with zero severe hallucinations for knowledge assistants. Second, engineering & UX viability: busy outpatient doctors cannot wait 15 seconds per query, and any AI outage must fail gracefully without slowing HIS/EMR. Third, real workflow value: measure minutes saved, clinician adoption rate, and edit ratio—if fixing AI drafts takes longer than writing from scratch, the PoC fails. Fourth, compliance and sustainability: PHI safeguards, audit logging, and manageable GPU/ops cost. Only when all four gates pass should we recommend a controlled clinical pilot.'
    },
    followUps: [
      { zh: '如果一个验证项目投入了两周，最终发现效果达不到临床门槛，你会怎么向领导汇报？', en: 'If a two-week PoC turns out not to meet clinical thresholds, how would you report that "negative" result to leadership?' }
    ],
    pitfalls: {
      zh: '忌只背准确率/F1；忌把“验证失败”当成丢脸的事——实际上快速证伪、帮医院省掉几十万盲目采购预算，本身就是极高价值的验证！',
      en: 'Avoid reciting only F1/accuracy, and remember: rigorously proving an approach is not ready—saving the hospital from a costly bad rollout—is a major PoC win!'
    }
  },
  {
    id: 'q11',
    track: 'ai_poc',
    req: 'req2',
    freq: 'high',
    difficulty: 'advanced',
    timeSec: 120,
    title: {
      zh: '在医院大模型应用验证中，什么时候用 Prompt 工程、什么时候用 RAG、什么时候才考虑微调（LoRA/SFT）？',
      en: 'When building hospital LLM PoCs, how do you decide between Prompt Engineering, RAG, and Fine-Tuning (LoRA/SFT)?'
    },
    intent: {
      zh: '考察技术选型的务实度与成本意识：避免盲目一上来就喊“微调训练医疗大模型”。',
      en: 'Tests engineering pragmatism and cost-awareness—knowing not to jump straight to fine-tuning when RAG or prompting is safer and cheaper.'
    },
    framework: [
      { zh: '演进原则：由轻到重（Prompt → RAG → LoRA/SFT），先用最低成本验证业务假设', en: 'Progressive escalation: Prompt → RAG → LoRA/SFT; always validate with the lightest tool first' },
      { zh: 'Prompt 工程适用：格式化抽取、文本润色、通用摘要、快速验证可行性（小时级迭代）', en: 'Prompting: formatting, summarization, quick few-shot extraction (hours to iterate)' },
      { zh: 'RAG 适用：需要注入院内动态变化的外部知识（医保政策、诊疗指南、院内 SOP），要求可溯源、随时更新且压低幻觉', en: 'RAG: injecting dynamic hospital knowledge (policies, guidelines, SOPs) where freshness, citations, and low hallucination matter' },
      { zh: '微调（LoRA/SFT）适用：需要稳定改变模型“风格/格式/院内特定书写规范”或把大模型能力蒸馏到小模型提速降本，且具备高质量标注数据', en: 'Fine-tuning (LoRA/SFT): teaching consistent hospital writing style, strict structured schemas, or distilling to a smaller/faster model—only when clean labeled data exists' }
    ],
    answer: {
      zh: '我的核心判断口诀是：**“知识更新靠 RAG，输出风格/格式规范靠微调，验证想法先靠 Prompt”**。具体到医院场景：第一阶段做快速可行性探索，先用 Few-shot Prompt 配合结构化输出，半天就能看出模型能力边界。第二阶段只要涉及“院内专有知识”或“会频繁更新的规则”——比如医保目录、医院规章、新版诊疗指南——首选一定是 RAG，而不是微调，因为微调既难保证不遗忘，政策一改又得重训，且没法精确溯源到哪一条原文。只有到了第三阶段，遇到两类情况我才会引入 LoRA 微调：一是需要模型严格遵循本院特有的病历书写风格、极复杂的 JSON 结构化抽取规则，靠 Prompt 塞不下或不够稳；二是希望把大模型验证好的能力蒸馏到一个 7B/3B 小模型上，以满足院内有限显卡的高并发低延迟需求，且前提是已经沉淀出经过脱敏和临床审核的高质量标注数据集。',
      en: 'My rule of thumb is: **Prompting to prototype, RAG for knowledge, Fine-tuning for style/format or small-model efficiency.** In hospital IT, I always start with structured few-shot prompting to probe feasibility in hours. Whenever the task depends on proprietary or evolving facts—like insurance policies, clinical guidelines, or hospital SOPs—RAG is strongly preferred over fine-tuning because knowledge updates take minutes and every answer stays traceable to source clauses. I only introduce LoRA/SFT when either (1) we need strict adherence to complex hospital note styles or extraction schemas that prompting cannot stabilize, or (2) we want to distill validated behavior into a fast, compact 3B–7B model to fit tight hospital GPU budgets—and only after we have clean, de-identified, clinician-verified training pairs.'
    },
    followUps: [
      { zh: 'RAG 和微调可以结合使用吗？请举一个医疗场景的例子。', en: 'Can RAG and fine-tuning be combined? Give a concrete hospital example.' }
    ],
    pitfalls: {
      zh: '忌认为“微调就是把医院文档全喂给模型记住”，这是对大模型微调最经典的误区。',
      en: 'Avoid claiming fine-tuning is the best way to "memorize hospital policy documents"—that is a classic LLM misconception.'
    }
  },
  {
    id: 'q12',
    track: 'ai_poc',
    req: 'req2',
    freq: 'high',
    difficulty: 'advanced',
    timeSec: 150,
    title: {
      zh: '如果让你验证一个「病历内涵质控」或「出院小结辅助生成」的 AI 应用，你怎么设计数据脱敏、验证方案和人机协同流程？',
      en: 'If asked to validate an AI PoC for EMR quality control or discharge summary drafting, how would you design PHI de-identification, validation, and human-in-the-loop workflows?'
    },
    intent: {
      zh: '高含金量综合场景题，同时串联 JD Req 2（AI 验证）+ Req 5（EMR 医疗合规与临床流程）。',
      en: 'Capstone scenario combining JD Req #2 (AI PoC) and Req #5 (EMR workflow & privacy compliance).'
    },
    framework: [
      { zh: '数据脱敏前置：在进入测试/验证管道前，用正则+NER 自动剥离或替换患者姓名、身份证、手机号、住址、住院号等 18 类直接/间接标识符（PHI）', en: 'Pre-pipeline de-identification: strip or pseudonymize names, national IDs, phones, addresses, and encounter IDs via regex + NER before entering any sandbox' },
      { zh: '分步验证设计（以病历质控为例）：把质控规则分成“确定性规则（必填项缺失、逻辑矛盾如男性孕产史）”和“语义内涵规则（主诉与诊断/检查是否逻辑一致）”，先规则后 AI', en: 'Hybrid validation design: handle deterministic rules (missing fields, gender/diagnosis mismatch) with code, and reserve LLMs for semantic consistency checks (chief complaint vs. diagnosis/orders)' },
      { zh: '评估与防误报：临床最烦“狼来了”式疯狂误报！重点控低误报率（高 Precision），同时抽样评估漏报率', en: 'Precision matters for clinicians: alert fatigue kills adoption—optimize for high precision alongside recall audits' },
      { zh: '人机协同边界：AI 只输出“待核查提醒 + 对应原文依据”或“草稿建议”，医生一键采纳/驳回并留痕，责任主体与签字权始终归属医师', en: 'Human-in-the-loop boundary: AI surfaces highlighted suggestions or drafts with source links; physicians retain sole sign-off authority with full audit trails' }
    ],
    answer: {
      zh: '以「病历内涵质控」验证为例，我会从合规、架构和人机协同三个层面来设计。首先是数据安全与脱敏：严格走院内审批，从 CDR 抽取历史病历进入隔离的私有化验证沙箱前，先跑一道“正则 + 医学 NER”脱敏脚本，替换姓名、身份证、电话、地址及精确住院号，并保留映射审计权限在安全区。其次是技术验证方案：不会把所有质控都塞给大模型，而是做“规则引擎 + 私有化 LLM”混合架构——像必填项漏填、性别与诊断冲突、入院时间晚于手术时间这类硬逻辑直接用代码秒级拦截；大语言模型专注语义内涵层，比如检查“主诉、查体、辅助检查结果和最终诊断之间是否存在明显矛盾或遗漏”，并输出结构化 JSON（问题类型、原文摘录、修改建议）。评测时除召回率外，我特别盯“精确率（低误报）”，因为频繁误报会让临床医生直接关掉插件。最后在人机协同上，定位清晰为“副驾驶提醒”：医生保存病历时侧边栏轻提示并高亮原文，支持一键采纳或忽略并记录原因，最终签字权与医疗责任严格归属医生。',
      en: 'Taking EMR quality control as an example, I design around three pillars: compliance, hybrid architecture, and human-in-the-loop UX. First, before historical notes enter our isolated on-prem sandbox, a regex + NER de-identification pipeline scrubs direct and indirect PHI identifiers under approved governance. Second, instead of throwing everything at an LLM, I combine a deterministic rule engine (catching missing fields, gender-diagnosis conflicts, timestamp errors in milliseconds) with a local LLM focused on semantic consistency—checking whether chief complaints, labs, and final diagnoses align—returning structured JSON with quoted evidence. During evaluation, I prioritize high Precision alongside Recall because excessive false alerts cause immediate clinician alert fatigue. Finally, the workflow stays strictly assistive: subtle sidebar prompts with highlighted evidence that doctors can accept or dismiss with one click, preserving full physician sign-off authority and auditability.'
    },
    followUps: [
      { zh: '自由文本病历里医生有时会手写患者家属电话或真实姓名，纯正则漏脱敏怎么办？', en: 'Clinicians sometimes type a family member’s name or phone inside free-text notes—how do you catch what regex misses?' }
    ],
    pitfalls: {
      zh: '忌忽视“误报导致医生反感关闭功能”；忌模糊 AI 与医生的法律责任边界。',
      en: 'Never ignore clinician alert fatigue or blur legal/medical sign-off accountability.'
    }
  },

  // ================= TRACK 3: HEALTHCARE IT DOMAIN (Req 5) =================
  {
    id: 'q13',
    track: 'hit_domain',
    req: 'req5',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '请简述医院核心信息系统 HIS、EMR、LIS、PACS 以及集成平台 / CDR 各自的定位和它们之间是如何协同流转的？',
      en: 'Explain the roles of HIS, EMR, LIS, PACS, the Integration Platform (ESB), and CDR in a hospital, and how data flows across them.'
    },
    intent: {
      zh: '医院信息中心最基础的“行话摸底题”！能否按一条真实的患者就诊动线把各大系统串起来，立刻看出你有没有认真做功课。',
      en: 'The foundational Healthcare IT literacy check! Explaining the systems via a real patient journey instantly proves you did your homework.'
    },
    framework: [
      { zh: '用“一次完整的患者看病流程”串联（比死背定义高明 10 倍！）', en: 'Narrate via a single patient journey (far stronger than reciting textbook definitions!)' },
      { zh: 'HIS（运营管理与收费主干）：挂号、缴费、医保结算、药品管理、医嘱流转', en: 'HIS (operations & billing backbone): registration, billing, insurance, pharmacy, order routing' },
      { zh: 'EMR（电子病历）：医生书写病史、体征、病程与诊断记录', en: 'EMR (clinical documentation): clinical notes, history, progress notes, diagnoses' },
      { zh: 'LIS（检验）与 PACS/RIS（影像）：接收申请单，分别回传抽血/生化数值报告和 CT/MRI 影像（DICOM）与诊断报告', en: 'LIS (lab) & PACS/RIS (imaging): receive orders and return structured lab results and DICOM imaging/radiology reports' },
      { zh: '集成平台（ESB）与 CDR：ESB 用 HL7/FHIR 标准消息打通各厂商烟囱避免网状接口；CDR 汇聚全院患者 360° 临床数据，支撑科研、运营分析与 AI 应用验证', en: 'ESB & CDR: ESB connects multi-vendor silos via HL7/FHIR standards; CDR unifies the 360° patient view for analytics, research, and AI validation' }
    ],
    answer: {
      zh: '我可以沿着一位患者来院看病的完整动线把它们串起来：患者先挂号缴费，进入 **HIS（医院信息系统）**，HIS 是全院人财物与收费流转的大动脉，负责挂号、划价结算、医保和药房管理。进入诊室后，医生在 **EMR（电子病历系统）** 里记录主诉、病史和诊疗过程，并开立检验检查申请。申请单通过 **信息集成平台（ESB）** 以 HL7/FHIR 等标准消息路由出去：抽血化验流向 **LIS（实验室检验系统）**，拍 CT/核磁流向 **PACS/RIS（医学影像系统，基于 DICOM 协议）**；结果审核完成后，再通过集成平台回传到医生工作站和患者端。因为这些系统往往来自不同厂商，集成平台避免了点对点的“蜘蛛网接口”，并通过患者主索引（EMPI）统一身份。最后，上述全过程产生的诊疗数据都会汇聚到 **CDR（临床数据中心）**，形成患者 360° 临床视图，进而支撑全院运营报表、科研专病库以及我们信息中心开展的 AI 应用验证。',
      en: 'The clearest way to explain them is through a single patient visit. First, the patient registers and handles billing in **HIS (Hospital Information System)**, the operational backbone managing registration, billing, insurance, and pharmacy. In the clinic, the doctor documents history and clinical notes in **EMR (Electronic Medical Record)** and places lab or imaging orders. Those orders route through the **Integration Platform (ESB)** using standard protocols like HL7/FHIR: blood tests go to **LIS (Laboratory Information System)**, while CT/MRI scans go to **PACS/RIS (Picture Archiving & Communication System, using DICOM)**. Validated results flow back via the ESB to the clinician workstation. Because hospitals rely on multiple vendors, the ESB eliminates brittle point-to-point interfaces and unifies identities via EMPI. Finally, all clinical records consolidate into the **CDR (Clinical Data Repository)**—creating a 360° patient view that powers hospital analytics, research cohorts, and our AI validation sandboxes.'
    },
    followUps: [
      { zh: '为什么医院很多时候不直接从 HIS 里查科研数据，而是要建 CDR？', en: 'Why do hospitals build a CDR instead of running research and AI queries directly against HIS?' }
    ],
    pitfalls: {
      zh: '忌把 HIS 和 EMR 混为一谈（HIS 偏运营/计费/流转，EMR 偏临床病历内容）；忌不知道集成平台的作用。',
      en: 'Do not conflate HIS (operations/billing) with EMR (clinical documentation), and never skip the role of the integration platform (ESB).'
    }
  },
  {
    id: 'q14',
    track: 'hit_domain',
    req: 'req5',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '岗位要求写着“有医疗信息化实践经历者优先”，如果你目前没有（或较少）医院实习经历，你的优势在哪里？怎么快速补齐短板？',
      en: 'The JD prefers prior Healthcare IT experience. If you lack direct hospital internship experience, why should we hire you and how will you ramp up fast?'
    },
    intent: {
      zh: '校招最高频“弱项压力题”！考察你的抗压心态、诚实度、能力迁移思维和是否真的为本岗位做过扎实准备。',
      en: 'Classic new-grad gap probe! Tests confidence under pressure, honesty, skill transferability, and whether you proactively prepared for this specific hospital role.'
    },
    framework: [
      { zh: '不卑不亢、坦诚承认：不编造经历，但立刻把话题转到“高匹配度核心能力”上', en: 'Acknowledge honestly without sounding apologetic, then pivot immediately to high-value strengths' },
      { zh: '亮出硬核差异化优势（紧扣 Req 1 & Req 2）：扎实的编程/SQL 数据工程功底 + 动手做过主流 AI 框架应用验证，正好匹配医院当下智能化转型最缺的复合能力', en: 'Highlight your edge (JD Req #1 & #2): strong coding/data foundation + hands-on AI PoC validation skills—exactly what modern hospital IT centers need right now' },
      { zh: '展示“已前置做功课”的证据：你已主动系统梳理了 HIS/EMR/LIS/PACS/CDR 架构、HL7/FHIR、电子病历评级与等保脱敏红线，甚至用公开医疗指南/数据集动手做过小型验证 Demo', en: 'Prove proactive preparation: demonstrate working knowledge of HIS/EMR/CDR, HL7/FHIR, privacy compliance, or a mini PoC built on public medical guidelines/datasets' },
      { zh: '给出清晰的入职 30-60-90 天上手计划：跟诊/跟运维懂业务 → 承接报表脚本/数据清洗 → 落地首个 AI 辅助验证原型', en: 'Share a crisp 30-60-90 day ramp-up plan: shadow clinical/ops workflows → own data/reporting tasks → deliver your first validated AI PoC' }
    ],
    answer: {
      zh: '非常坦诚地说，我目前确实没有在医院信息中心全职实习的经历，这也是我接下来最需要谦虚补课的地方。但我认为自己能快速胜任并带来独特价值，原因有三点：第一，岗位最核心的技术要求是编程/数据能力和主流 AI 框架应用验证，这恰恰是我最扎实的强项——我具备独立写清洗脚本、查复杂 SQL 以及用 PyTorch/LangChain/vLLM 搭原型并做量化评测的闭环能力，能直接帮团队把 AI 想法快速验证出来。第二，我不是临时海投，备考期间我已经系统学习了医院核心系统架构（HIS/EMR/LIS/PACS/CDR）、HL7/FHIR 标准、电子病历评级逻辑以及等保 2.0 和患者隐私脱敏红线，并且用公开临床指南动手验证过私有化 RAG 的检索溯源效果。第三，我学习业务的速度很快：如果能加入团队，前 30 天我会多跟着资深工程师和临床一线跑工单、熟悉院内表结构和真实痛点，60 天内独立承担日常数据提取、工具脚本与排障支持，90 天内结合科室需求完成第一个可量化的 AI 应用验证闭环。',
      en: 'I want to be completely transparent: I have not yet interned inside a hospital IT center, and I respect how deep hospital workflows are. However, I believe I can ramp up rapidly and add immediate value for three reasons. First, my strongest skills directly match the core technical requirements—Python/SQL data pipelines and end-to-end AI PoC validation using frameworks like PyTorch, LangChain, and vLLM. Second, I did not apply blindly: I have studied core hospital systems (HIS/EMR/LIS/PACS/CDR), HL7/FHIR interoperability, privacy de-identification, and built a small local RAG validation prototype on public clinical guidelines. Third, I have a concrete 30-60-90 day ramp-up plan: shadow engineers and frontline workflows in the first 30 days to learn the schema and pain points, own data reporting and tooling by day 60, and deliver a rigorously evaluated clinical AI PoC by day 90.'
    },
    followUps: [
      { zh: '如果入职前三个月让你先做枯燥的日常运维工单和基础 SQL 报表，还没安排你做 AI，你能接受吗？', en: 'If your first three months focus mostly on routine support tickets and SQL reports rather than AI, would you be okay with that?' }
    ],
    pitfalls: {
      zh: '忌说“医疗业务很简单，技术都相通，我几天就能学会”（极其傲慢！）；忌全盘自卑只说“我会努力学的”。',
      en: 'Never sound arrogant ("healthcare workflows are easy, tech is all the same") nor overly timid ("I know nothing, please give me a chance").'
    }
  },
  {
    id: 'q15',
    track: 'hit_domain',
    req: 'req5',
    freq: 'must',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '医院对「数据安全与患者隐私」高度敏感，在日常开发、提数和 AI 验证中你会坚守哪些红线？',
      en: 'Hospitals treat data security and patient privacy as mission-critical. What strict red lines do you follow in coding, data extraction, and AI validation?'
    },
    intent: {
      zh: '一票否决级别的红线题！考察等保 2.0、《数据安全法》《个保法》意识，杜绝把患者数据发给公网大模型或私自带出院的隐患。',
      en: 'Deal-breaker compliance question! Checks whether you understand MLPS 2.0, data privacy laws, and the absolute ban on uploading patient PHI to public LLM APIs.'
    },
    framework: [
      { zh: '红线一：患者数据绝对不出院、不喂公网 API（严禁把含患者信息的病历粘贴进外部 ChatGPT/公网模型）', en: 'Red Line 1: Never send PHI to public cloud APIs or external chatbots—use on-prem isolated models only' },
      { zh: '红线二：最小权限与审批留痕（谁申请、什么用途、审批单是否齐全、只提取必要字段、操作全日志审计）', en: 'Red Line 2: Least privilege & approval trails—verify authorization, extract minimum necessary columns, log every access' },
      { zh: '红线三：测试/科研/AI 验证数据必须彻底脱敏（去除姓名、身份证、电话、地址等 PHI，且防准标识符组合重识别）', en: 'Red Line 3: Strict de-identification for test/research/AI sandboxes—remove direct identifiers and guard against quasi-identifier re-identification' },
      { zh: '红线四：网络安全与物理隔离（遵守内外网隔离/网闸规范、不私接 U 盘/私拉热点、不把生产库密码写死进代码或上传 GitHub）', en: 'Red Line 4: Network & operational hygiene—respect air-gapped intranet boundaries, no unauthorized USBs, never commit credentials or schemas to external repos' }
    ],
    answer: {
      zh: '医疗数据属于国家法律法规界定的重要敏感个人信息，一旦泄露既是法律事故也是重大声誉危机，我会死守四条红线：第一是**数据不出院**：严禁将任何未脱敏的真实病历、检验数据发送给外部公网大模型 API，也绝不把数据拷贝到个人电脑或私人云盘，AI 验证必须在院内隔离沙箱中用私有化部署模型完成。第二是**审批与最小必要原则**：任何提数需求必须见规范审批流程，坚持最小字段原则——科室只要统计数绝不给明细，且全流程保留操作审计日志。第三是**严格脱敏与隔离**：测试环境与 AI 训练/评测集必须经过完整的 PHI 去标识化处理（姓名、证件号、手机号、住址、就诊卡号等），并注意罕见病+精确年龄+邮编这类准标识符组合的间接泄露风险。第四是**基础安全规范**：严守等保 2.0 三级和院内外网隔离要求，代码里绝不硬编码数据库密钥，定期检查接口鉴权和 SQL 注入等基础漏洞。',
      en: 'Patient records are highly regulated sensitive personal data, so I enforce four non-negotiable red lines. First, **strict data residency**: never send patient records to public LLM APIs or copy them to personal devices; all AI PoCs run inside isolated on-premise sandboxes. Second, **approval and least privilege**: require formal sign-off for every data extract, return only the minimum necessary fields, and preserve audit logs. Third, **thorough de-identification**: scrub all direct PHI identifiers (names, IDs, phones, addresses) before testing or AI evaluation, while guarding against quasi-identifier re-identification (e.g., rare disease + exact DOB + zip). Fourth, **MLPS 2.0 & code hygiene**: respect intranet air-gaps, never hardcode credentials, and protect internal tools against SQL injection and unauthorized access.'
    },
    followUps: [
      { zh: '如果一位相熟的临床主任私下微信发消息让你帮忙查一下某位熟人的病历或导出一份患者清单，你怎么处理？', en: 'What if a friendly department chief texts you privately asking for a quick patient record lookup or spreadsheet without formal approval?' }
    ],
    pitfalls: {
      zh: '忌说“脱敏就是把姓名删掉就行”（忽略身份证/电话/病历号/准标识符）；忌对“熟人私下提数”含糊其辞——必须礼貌但坚定走正规审批。',
      en: 'Never assume deleting patient names alone counts as de-identification, and never compromise on formal authorization even for senior doctors.'
    }
  },
  {
    id: 'q16',
    track: 'hit_domain',
    req: 'req5',
    freq: 'mid',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '你对国内医院常说的「电子病历分级评价」「互联互通测评」和「智慧医院建设」有什么理解？',
      en: 'What do you know about China’s EMR Grading, Interoperability Maturity Assessment, and "Smart Hospital" initiatives?'
    },
    intent: {
      zh: '极强加分项！医院信息中心年度 KPI 一大半围绕“三位一体智慧医院评级”转，答出精髓会让主任觉得你太懂行了。',
      en: 'Huge bonus differentiator! Much of a Chinese hospital IT center’s annual roadmap revolves around these three national ratings.'
    },
    framework: [
      { zh: '三位一体格局：智慧医疗（电子病历评级 0-8 级，面向医生诊疗闭环）、智慧服务（0-5 级，面向患者全流程体验）、智慧管理（0-5 级，面向医院精细化运营/DRG-DIP）', en: 'The "Three-in-One" Smart Hospital framework: Smart Clinical Care (EMR Grading L0–8 for doctors), Smart Service (L0–5 for patients), Smart Management (L0–5 for operations/DRG-DIP)' },
      { zh: '互联互通标准化成熟度测评（四甲/五乙等）：核心看全院数据标准统一、集成平台（ESB）交互与 CDR 共享利用', en: 'Interoperability Maturity Assessment: measures data standardization, ESB message exchange, and CDR sharing' },
      { zh: '信息中心工程师的价值：不只是为了“迎评凑材料”，而是借标准推动全院医疗闭环管理（如医嘱闭环、危急值闭环）、数据高质量治理，为临床 AI 辅助决策打牢数据底座', en: 'Engineer’s real role: not just chasing certificates, but building closed-loop clinical safety (medication/critical-value loops) and clean standardized data that makes AI PoCs possible' }
    ],
    answer: {
      zh: '据我了解，国家卫健委推进的“智慧医院建设”核心是“三位一体”：面向医务人员的**智慧医疗**（核心抓手是电子病历应用水平分级评价，很多三甲医院在冲刺五级、六级甚至更高级别，强调全流程闭环管理与智能临床决策支持 CDSS）、面向患者的**智慧服务**（预约导诊、移动支付、智能随访等）和面向院方的**智慧管理**（人财物精细化运营、DRG/DIP 控费分析）。而**互联互通标准化成熟度测评**则重点检验医院是否打破了信息孤岛，建好了标准化的集成平台和 CDR 数据中心。作为信息中心工程师，我觉得这些评级不是形式主义，它们其实帮医院把底层数据标准化和业务闭环打扎实了——只有数据干净、接口打通，我们后面做数据分析报表和 AI 应用验证才能真正跑得起来。',
      en: 'China’s Smart Hospital initiative follows a "three-in-one" framework: **Smart Clinical Care** (driven by EMR Grading L0–8, emphasizing closed-loop clinical workflows and CDSS), **Smart Service** (patient-facing triage, mobile payments, follow-up), and **Smart Management** (operational analytics and DRG/DIP cost control). Alongside those, **Interoperability Maturity Assessment** verifies standardized data exchange via ESB and CDR rather than isolated vendor silos. For an IT center engineer, these standards aren’t paperwork—they build the clean, closed-loop data foundation without which hospital analytics and AI PoCs cannot succeed.'
    },
    followUps: [
      { zh: '你刚才提到“闭环管理”，能举一个医院里的闭环例子吗？', en: 'You mentioned "closed-loop management"—can you give a concrete clinical example?' }
    ],
    pitfalls: {
      zh: '忌强行背错具体级别数字；懂“三位一体+闭环+互联互通打底”的本质逻辑比背条文更重要。',
      en: 'Focus on the core logic (Three-in-One, closed-loop safety, standardized data foundation) rather than guessing obscure sub-clauses.'
    }
  },
  {
    id: 'q17',
    track: 'hit_domain',
    req: 'req5',
    freq: 'mid',
    difficulty: 'advanced',
    timeSec: 120,
    title: {
      zh: '什么是 HL7、FHIR、DICOM 和 ICD-10？为什么医院信息化离不开这些标准？',
      en: 'What are HL7, FHIR, DICOM, and ICD-10, and why are interoperability and coding standards essential in hospitals?'
    },
    intent: {
      zh: '检验医疗信息化专业词汇准确度（尤其适合双语或技术面加分）。',
      en: 'Tests precision on core Healthcare IT standards—especially impressive in both Chinese and bilingual interviews.'
    },
    framework: [
      { zh: 'HL7 v2：医院传统消息交换主力协议（基于管道符文本消息，如患者入出转 ADT、医嘱 ORM、检验结果 ORU）', en: 'HL7 v2: workhorse pipe-delimited messaging protocol for ADT, orders (ORM), and lab results (ORU)' },
      { zh: 'FHIR（Fast Healthcare Interoperability Resources）：新一代基于 RESTful API + JSON/XML 的医疗互操作标准，更适合移动应用、互联网医院与现代 AI 服务对接', en: 'FHIR: modern RESTful JSON/XML healthcare interoperability standard ideal for mobile apps, APIs, and AI integrations' },
      { zh: 'DICOM：医学影像（CT/MRI/DR/超声）的国际统一存储与传输格式标准，包含像素图像+检查元信息', en: 'DICOM: universal format and transmission standard for medical imaging (CT/MRI/X-ray) combining pixel data with metadata' },
      { zh: 'ICD-10 / ICD-11：国际疾病分类编码标准，统一诊断表述，是医保 DRG/DIP 结算、统计上报和医疗 AI 疾病标签的基础', en: 'ICD-10/11: International Classification of Diseases—essential for DRG/DIP billing, epidemiology, and standardized AI labels' }
    ],
    answer: {
      zh: '医院就像一个多国联合国，HIS、LIS、PACS、手麻、病理往往是不同厂商做的，没有统一“普通话”数据就完全互通不了。这四个标准各司其职：**HL7 v2** 是院内传统最广泛的消息传输标准，负责在集成平台里实时同步入出转、医嘱和检验报告；**FHIR** 是 HL7 推出的新一代现代化标准，采用互联网友好的 RESTful API 和 JSON 格式，特别适合新系统对接以及给我们的 AI 应用提供标准化数据接口；**DICOM** 专管医学影像（CT、MRI 等）的文件格式与传输，既存图像像素也存设备与患者检查元数据；**ICD-10（及演进中的 ICD-11）** 则是国际统一的疾病诊断编码，防止不同医生把同一个病写出五种叫法，是医保 DRG/DIP 分组结算、医院统计和训练医疗 AI 模型标签体系的基石。',
      en: 'A hospital runs software from many different vendors, so without shared standards, systems cannot talk to each other. **HL7 v2** is the classic messaging workhorse for syncing admissions, orders, and lab results across integration engines. **FHIR** is the modern successor built on RESTful APIs and JSON—making it far cleaner for web apps and AI services to consume clinical data. **DICOM** governs storage and transmission of medical imaging (CT, MRI, X-ray) bundling pixels with scan metadata. **ICD-10 (and ICD-11)** standardizes disease diagnosis codes so different doctors don’t label the same illness five ways—essential for DRG/DIP insurance billing, reporting, and clean AI training labels.'
    },
    followUps: [
      { zh: '为什么很多老医院现在依然大量使用 HL7 v2，而不是全部立刻换成 FHIR？', en: 'Why do most hospitals still rely heavily on HL7 v2 rather than replacing everything with FHIR overnight?' }
    ],
    pitfalls: {
      zh: '忌把 DICOM 说成诊断编码、把 ICD 说成接口协议；分清“传输接口标准”和“医学术语编码标准”。',
      en: 'Keep messaging protocols (HL7/FHIR), imaging standards (DICOM), and clinical coding systems (ICD-10) clearly distinct.'
    }
  },

  // ================= TRACK 4: PROBLEM SOLVING & TROUBLESHOOTING (Req 3) =================
  {
    id: 'q18',
    track: 'problem_solving',
    req: 'req3',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '周一早上 9 点门诊最高峰，多个诊室突然打电话反映“HIS 开不了医嘱、页面一直转圈卡死”，作为信息中心值班工程师，你一步步怎么处理？',
      en: 'Monday at 9:00 AM peak outpatient hour, multiple clinics call reporting that HIS orders are freezing and spinning. As the on-duty IT engineer, what are your exact steps?'
    },
    intent: {
      zh: '医院信息中心第一经典情景题！考察临危不乱、应急优先级（先保临床恢复，再追根因）、分层排障思维与及时上报意识。',
      en: 'The #1 classic hospital IT scenario! Tests calm crisis execution: restore clinical care first, isolate layers systematically, communicate transparently, and prevent recurrence.'
    },
    framework: [
      { zh: '1. 先定级止血 + 快速同步（黄金 3 分钟）：确认影响范围（单个诊室 vs 全门诊）、立即上报值班主管/主任、安抚临床并视情况提醒启动纸质/离线应急预案，保患者就诊秩序', en: '1. Triage & communicate immediately: confirm blast radius (one clinic vs. hospital-wide), notify lead, keep clinicians informed, and prep downtime/paper contingency if needed' },
      { zh: '2. 分层快速定位（客户端→网络→应用→数据库→接口）：看监控大盘（CPU/内存/网络带宽/DB 活跃会话与锁等待/应用报错日志），先抓最可能阻塞全院的瓶颈（如数据库锁表、连接池耗尽、核心交换机异常）', en: '2. Isolate by layer (Client → Network → App → DB → External APIs): check dashboards for DB locks, exhausted connection pools, app errors, or network saturation' },
      { zh: '3. 先恢复业务再根治：如定位到某条违规全表查询或异常锁会话，按流程确认后终止异常会话或切换备用节点/重启异常应用实例，先让门诊恢复流畅', en: '3. Restore service before deep surgery: safely kill blocking rogue queries, fail over to standby, or restart stuck app nodes to restore outpatient flow fast' },
      { zh: '4. 事后复盘沉淀：确认全院恢复后回访报障诊室；写故障复盘报告（根因、时间线、改进措施如限流/慢查询拦截/加监控告警），避免二次踩坑', en: '4. Post-mortem & prevention: verify recovery with clinics, document timeline & root cause, and add guardrails (query limits, alerts, runbook updates)' }
    ],
    answer: {
      zh: '在门诊高峰遇到这种 P0 级突发状况，我的核心原则是**“先控影响保临床、分层定位快止血、恢复后再彻底复盘”**。第一步（1-3 分钟内）：先快速确认影响面——是某层楼网络问题还是全院门诊都卡？如果是全院性的，第一时间同步信息中心主管并通知门诊部做好安抚，必要时做好启动应急预案的准备，防止候诊大厅拥堵引发医患矛盾。第二步（分层排查）：按照“网络 → 应用服务器 → 数据库 → 外部医保/集成接口”顺序直奔监控大盘，重点盯数据库活跃会话、死锁/长事务锁等待、连接池使用率和核心应用错误日志——医院早高峰卡死最常见的根因往往是某条未走索引的慢查询或锁表把数据库连接池打满了，或者是医保接口超时拖垮了线程池。第三步（优先恢复）：一旦定位并经确认（例如发现有人在早高峰跑了重报表锁表，或某个应用节点假死），严格按应急流程终止异常阻塞或摘除故障节点切备机，以最快速度恢复临床开单。第四步（闭环复盘）：确认门诊全部恢复后主动回访报障科室，并输出无指责复盘报告——比如给报表查询加只读库强制路由、给医保调用加熔断超时、补充自动监控告警，防止下次再发生。',
      en: 'During a Monday 9 AM P0 outpatient freeze, my priority is **stabilize clinical flow first, isolate by layer, restore fast, then prevent recurrence.** Step 1 (first 1–3 minutes): determine blast radius—is it one clinic’s network or hospital-wide? If hospital-wide, alert the IT lead and outpatient management immediately so staff can manage patient queues and ready contingency workflows. Step 2 (layered diagnosis): inspect monitoring across Network → App Servers → Database → External Insurance/ESB APIs. Peak-hour HIS freezes are most commonly caused by DB lock contention, an unindexed report exhausting connection pools, or a stalled external insurance gateway blocking worker threads. Step 3 (restore first): following change/incident protocol, safely terminate the blocking query or fail over the degraded node to restore clinician ordering immediately. Step 4 (post-mortem): confirm recovery with affected clinics and write a blameless post-mortem implementing permanent guardrails—such as read-replica enforcement, API circuit breakers, and proactive alerts.'
    },
    followUps: [
      { zh: '如果检查了 10 分钟发现是市医保局外部专线超时导致挂号结算卡死，院内怎么应对？', en: 'If after 10 minutes you confirm the municipal medical insurance external line is timing out, what should the hospital do?' }
    ],
    pitfalls: {
      zh: '忌上来就“重启整个服务器试试”而不看影响面和上报；忌闷头查 1 小时完全不和主任及门诊沟通进展。',
      en: 'Never blindly reboot production servers without checking impact/escalating, and never go silent on clinical staff for an hour while investigating.'
    }
  },
  {
    id: 'q19',
    track: 'problem_solving',
    req: 'req3',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '某临床科室主任怒气冲冲反馈：“你们做的这个统计报表数据不对，根本没法用！”你如何沟通和定位问题？',
      en: 'A clinical department chief complains bluntly: "Your report numbers are completely wrong and unusable!" How do you handle the communication and root-cause analysis?'
    },
    intent: {
      zh: '同时考察情绪稳定度、有效沟通能力（把情绪化吐槽转为可复现的线索）和严谨的数据核查方法。',
      en: 'Tests emotional composure, converting vague frustration into reproducible evidence, and systematic data reconciliation.'
    },
    framework: [
      { zh: '先共情降温、不急着反驳：感谢主任及时指出，表达“我马上核查清楚，绝不耽误科室汇报”', en: 'De-escalate with empathy first—never get defensive; thank them and commit to resolving it before their deadline' },
      { zh: '精准追问拿“最小复现样本”：问清是哪一天/哪一栏指标觉得不对？主任手头参照的基准数来源是什么（手工本子/病案室/HIS明细）？抽 2-3 个具体病历号做对照', en: 'Ask for a concrete minimal example: which date/metric looks off, what baseline they compared against, and 2–3 specific patient/case IDs' },
      { zh: '定位差异根因（90% 属两类）：① 口径差异（如出院时间 vs 结算时间、转科归属、退费冲红）② 代码/ETL Bug（重复关联 Join 翻倍、漏了某状态码）', en: 'Diagnose root cause (usually one of two): (1) metric definition mismatch (discharge vs. billing date, ward transfers, refunds) or (2) a real SQL/ETL bug (duplicate join, missed status code)' },
      { zh: '透明反馈 + 预防固化：若是代码错立刻道歉修复重跑；若是口径差用通俗对比表解释清楚并请主任确认标准，随后把口径说明直接写进报表底部注释', en: 'Close the loop cleanly: if it is a bug, own it and fix fast; if it is a definition gap, show a side-by-side comparison, confirm the preferred rule, and embed the definition right in the report footnote' }
    ],
    answer: {
      zh: '面对这种情况，我第一步绝对不会条件反射式辩解“我 SQL 逻辑没问题”，而是先稳住情绪、表达重视：“主任您别急，谢谢您第一时间指出来，我马上帮您核对清楚，保证不耽误您使用。”第二步迅速把模糊吐槽转化为具体线索：请主任指出具体哪一列数字和预期差得多，手头对照的是哪份统计（比如病案室报表或护士站手工登记），并随机挑 2-3 位具体患者的住院号做样本比对。第三步回到数据侧排查：医院报表“对不上”通常逃不开两类原因——要么是真实的技术 Bug（比如多表关联没去重导致人次翻倍、漏滤了退号/作废医嘱），要么是隐含的业务口径不一致（比如按“出院日期”还是按“医保结算日期”、转科患者算前科还是后科）。如果是我的脚本 Bug，立刻坦诚认错、快速修复并加自动化校验；如果是口径差异，我会用这 2-3 个具体病例做一张通俗直观的对比表向主任汇报，请他拍板定准口径，再把统计口径清晰标注在报表备注里，以后谁看都不会再误会。',
      en: 'First, I stay calm and never react defensively with "my SQL is fine." I acknowledge the urgency: "Thank you for flagging this right away—let me verify it immediately so it doesn’t hold up your work." Second, I turn the broad complaint into a concrete sample by asking which column looks off, what baseline they compared against, and 2–3 specific case IDs. Third, I investigate the two classic causes of hospital report mismatches: either an actual technical bug (like a duplicate join or forgetting canceled/refunded orders) or a hidden definition mismatch (e.g., grouping by discharge date vs. billing date, or how transferred patients are attributed). If it is my bug, I own it transparently, fix it fast, and add a regression check; if it is a definition gap, I walk the chief through the 2–3 concrete cases side-by-side, align on the official definition, and add clear metric footnotes directly into the report.'
    },
    followUps: [
      { zh: '如果核实后发现其实是临床科室自己录错了基础数据导致报表异常，怎么沟通才不伤和气？', en: 'What if the investigation reveals the clinic entered the source data incorrectly—how do you tell them constructively?' }
    ],
    pitfalls: {
      zh: '忌在没核查前甩锅给临床或上游系统；忌甩一大堆技术术语（LEFT JOIN、ETL 延迟）跟主任硬刚。',
      en: 'Never blame the clinic upfront or throw raw SQL jargon at a busy doctor.'
    }
  },
  {
    id: 'q20',
    track: 'problem_solving',
    req: 'req3',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '医院系统涉及多家外部厂商（如 HIS、LIS、AI 厂商），当接口联调出故障、两家厂商互相扯皮推诿时，你作为院方信息工程师怎么办？',
      en: 'Hospital workflows span multiple external vendors (HIS, LIS, AI vendors). When an integration fails and two vendors blame each other, how do you step in as the hospital engineer?'
    },
    intent: {
      zh: '医院信息中心极其真实的日常！考察技术抓包/看日志定责能力 + 院方主导权与跨方协调魄力。',
      en: 'A super realistic hospital IT scenario! Tests technical evidence gathering (logs/payloads) plus calm, authoritative vendor coordination.'
    },
    framework: [
      { zh: '用证据说话，终结口水战：亲自拉取集成平台（ESB）报文日志、HTTP/HL7 请求体与响应码、精确时间戳，把事实摆在桌面', en: 'End finger-pointing with evidence: pull ESB message logs, exact HL7/JSON payloads, status codes, and timestamps' },
      { zh: '拉通三方最小复现会议：建专项群或 15 分钟三方电话会，院方主持，围绕同一条失败报文逐字段比对接口文档', en: 'Run a focused 15-minute 3-way huddle hosted by you, walking through one concrete failing payload against the interface spec' },
      { zh: '先临床止血、后定责整改：明确应急绕行方案和修复 ETA；若是历史文档模糊导致的灰色地带，由院方拍板给出统一标准', en: 'Agree on an immediate workaround + fix ETA; where specs are ambiguous, make a clear hospital-side ruling' },
      { zh: '留痕入档：把故障根因和厂商响应表现记录到运维台账，反哺后续接口规范和厂商考核', en: 'Document root cause and vendor responsiveness in the ops log to tighten future interface specs and SLAs' }
    ],
    answer: {
      zh: '在医院里，院方信息工程师不能当“传话筒”，而要当“拿证据定盘子的技术裁判”。遇到两家厂商互相甩锅，我第一步不是在群里和稀泥，而是直接去查集成平台（ESB）和接口网关的原始报文日志，把同一笔失败业务的请求时间、完整输入报文、返回错误码和耗时抓出来——日志不会撒谎。第二步拉两家厂商核心研发开一个 15 分钟的高效三方会，由我主持，直接投屏那条原始报文对照接口规范核对：是上游字段格式发错了、中间件超时了，还是下游解析报错了，几分钟就能把责任边界切干净。如果碰到接口文档本身写得模糊的灰色地带，我会站在医院全院标准化的角度给出明确裁定，避免无休止扯皮，并同步敲定“临时兜底方案 + 正式修复时间点”。问题解决后，把这次接口约定补充进院内接口规范并记录运维台账，让协作越跑越顺。',
      en: 'As a hospital engineer, I should never act as a passive message forwarder—I need to be the evidence-driven technical referee. First, I stop the debate by pulling raw ESB/gateway logs: exact timestamps, request payloads, HTTP/HL7 error codes, and response latencies—logs don’t lie. Second, I call a focused 15-minute three-way call with engineers from both vendors, put the single failing payload on screen against the interface spec, and isolate whether the sender malformed the field, the middleware timed out, or the receiver mishandled it. If the spec itself has a gray area, I make a clear hospital-standard decision and lock in both a short-term workaround and a fix ETA. Afterward, I update the interface doc and ops log so the same ambiguity never recurs.'
    },
    followUps: [
      { zh: '如果其中一家厂商坚持“改接口要额外收几万块二次开发费”，你怎么向上汇报并处理？', en: 'What if one vendor insists fixing the interface requires a paid change order—how do you escalate and handle it?' }
    ],
    pitfalls: {
      zh: '忌只会把 A 厂商的话复制粘贴给 B 厂商当传话筒；忌不懂看报文日志只靠催促。',
      en: 'Never act as a copy-paste relay between vendors; always anchor coordination on raw logs and interface specs.'
    }
  },
  {
    id: 'q21',
    track: 'problem_solving',
    req: 'req3',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '请分享一次你在时间很紧的情况下，快速自学一门陌生技术或陌生业务领域并成功交付的经历。',
      en: 'Tell me about a time you had to rapidly learn an unfamiliar technology or domain under tight time pressure and deliver results.'
    },
    intent: {
      zh: '直接对应 JD 第 3 条“良好学习能力”！医院业务与 AI 框架迭代都极快，面试官想看你的学习方法论。',
      en: 'Directly probes JD Req #3 (learning agility). Hospital IT blends complex legacy systems with fast-moving AI—interviewers look for repeatable learning methods.'
    },
    framework: [
      { zh: 'S/T：明确交代初始“零基础”状态、时间紧迫程度和硬性交付目标', en: 'S/T: set the starting baseline, tight deadline, and concrete deliverable' },
      { zh: 'A（展现学习方法论，不是熬夜蛮干）：① 抓官方文档/主干脉络而非陷入边角 ② 20/80 原则先跑通最小可用 Demo（MVP）③ 主动向领域行家请教避开弯路 ④ 用测试案例反向验证理解', en: 'A (show method, not just late nights): map core architecture from official docs → build an MVP fast → ask domain experts targeted questions → validate via real tests' },
      { zh: 'R：按期甚至提前高质量交付，并沉淀了笔记/模板帮团队提效', en: 'R: delivered on time with measurable quality, plus reusable docs/templates for the team' },
      { zh: '迁移到医院：说明你会用同样的方法快速啃下院内业务系统与新 AI 工具', en: 'Connect to hospital IT: explain how this playbook helps you onboard onto hospital systems and emerging AI tools' }
    ],
    answer: {
      zh: '我在做之前一个项目时，临时需要在两周内基于一个全新的本地推理框架和向量检索方案搭出原型，此前我只用过基础 PyTorch，没接触过该框架的部署与调优。我没有盲目从头啃几十小时视频，而是用了三步高效学习法：前两天直接读官方文档的核心架构图和 Quickstart，用最小数据集跑通端到端 Demo，快速建立全局体感；中间一周按真实业务需求拆解关键瓶颈（切块策略、显存配置、并发接口），每攻克一个点就写一个小验证脚本测数据，同时整理精准问题请教有经验的师兄/社区，避免自己闭门造车踩大坑；最后三天做完整压测并把踩坑记录和部署手册整理成文档。最终提前两天交付了稳定可用的验证版本。我认为快速学习的核心是“以问题和最小闭环为驱动”，这套方法也完全适用于我快速熟悉医院 HIS/EMR 业务和不断更新的 AI 框架。',
      en: 'In a previous project, I had two weeks to stand up a prototype using an unfamiliar local LLM serving and vector retrieval stack, having only used basic PyTorch before. Rather than passively watching long tutorials, I followed a three-step method: first, I read official architecture docs and got an end-to-end minimal demo running in 48 hours; second, I broke down real bottlenecks—chunking, VRAM budgeting, concurrency—testing each with small benchmark scripts and asking targeted questions to experienced peers; third, I stress-tested and documented all gotchas into a reusable runbook. I delivered a stable PoC two days ahead of deadline. That problem-driven, MVP-first learning playbook is exactly how I plan to ramp up on hospital clinical workflows and evolving AI stacks.'
    },
    followUps: [
      { zh: '平时你是怎么跟进 AI 框架和行业新技术动态的？最近学到的一个实用工具是什么？', en: 'How do you keep up with fast-changing AI frameworks? Name one practical tool or technique you learned recently.' }
    ],
    pitfalls: {
      zh: '忌只强调“我通宵熬夜查百度”，缺乏结构化学习方法；忌讲完项目却说不出最近学的新知识。',
      en: 'Avoid framing learning purely as "pulling all-nighters"—highlight structured deconstruction and MVP validation.'
    }
  },
  {
    id: 'q22',
    track: 'problem_solving',
    req: 'req3',
    freq: 'high',
    difficulty: 'advanced',
    timeSec: 120,
    title: {
      zh: '你验证的一个 AI 辅助工具在离线测试集上指标很高，但放到临床科室试用一周后，医生普遍反馈“不好用、反而更慢了”，你会怎么排查和改进？',
      en: 'Your AI PoC scored high on offline benchmarks, yet after a one-week clinic trial, doctors say it is clunky and actually slows them down. How do you diagnose and iterate?'
    },
    intent: {
      zh: '极高质量的产品+工程洞察题！精准命中 JD 第 2+3+4 条：很多医院 AI 项目死在“实验室高分、临床零留存”。',
      en: 'High-signal product + engineering question spanning JD Req #2, #3, and #4—many hospital AI projects die in the gap between lab scores and real clinical UX.'
    },
    framework: [
      { zh: '去临床现场蹲点观察（Shadowing），而不是只看后台日志：看医生真实操作动线、切了多少次窗口、等了多少秒', en: 'Shadow doctors in the actual clinic—observe clicks, window switching, and wait times rather than guessing from logs' },
      { zh: '排查四大典型临床落地断层：① 交互割裂（独立网页要复制粘贴，没嵌入医生站）② 延迟过高（打断接诊节奏）③ 数据分布偏移（真实病历口语/缩写多，线下测试集太干净）④ 误报/冗余过多（审核修改成本高于自己写）', en: 'Diagnose the 4 classic clinical gaps: (1) workflow friction (copy-pasting across tabs), (2) latency breaking visit rhythm, (3) real-world messy-note domain shift, (4) verbose/noisy outputs taking too long to edit' },
      { zh: '小步快跑针对性迭代：如做成侧边栏一键回填、流式输出降首字延迟、按真实临床 Bad Case 扩充评测集与精简输出模板', en: 'Iterate rapidly: embed into workstation/one-click insert, stream tokens for lower TTFT, fold real bad cases into evals, and tighten output brevity' },
      { zh: '找 1-2 位热心“种子医生”共创验证，用前后耗时和留存率说话', en: 'Co-design with 1–2 champion clinicians and track time-saved + weekly active retention' }
    ],
    answer: {
      zh: '离线高分但临床不好用，在医疗 AI 落地里其实非常常见，我第一时间会去科室现场“跟诊观察”，亲眼看医生怎么用、卡在哪一步，而不是坐在机房里猜。通常这类问题集中在四个断层：第一是**工作流割裂**——如果医生得切出 EMR、手动复制病历粘贴到独立 AI 网页再贴回去，那再准也会觉得麻烦；第二是**响应节奏不对**——门诊看病节奏极快，非流式等待超过 5 秒就会打断思路；第三是**输出太啰嗦或误报多**——大模型喜欢写长篇大论，医生读和删改的时间比自己写还久；第四是**分布偏移**——真实病历充满科室习惯缩写和口语，跟干净测试集有落差。找到真因后，我会抓 1-2 位愿意配合的“种子医生”做快速小步迭代：比如把输出改成极简结构化要点、开启流式返回压低首字延迟、尽量通过插件/快捷键减少复制粘贴，同时把一周收集到的真实 Bad Case 脱敏后补进评测集，重新量化对比“医生真实耗时与采纳率”。',
      en: 'High offline metrics paired with poor clinical adoption is one of the most common failure modes in medical AI. My first step is shadowing clinicians directly in the clinic rather than guessing from server logs. The gap usually comes down to four issues: (1) workflow friction—forcing doctors to copy-paste between EMR and a separate browser tab; (2) latency breaking the fast outpatient pace; (3) verbose or noisy outputs that take longer to edit than writing from scratch; and (4) domain shift from real clinical shorthand and abbreviations. Once diagnosed, I partner with 1–2 champion doctors to iterate fast: stream responses to cut perceived wait time, tighten outputs into concise structured bullets, minimize clicks via workstation integration, and fold de-identified real bad cases back into our eval set to measure true time saved and adoption.'
    },
    followUps: [
      { zh: '如果发现某个需求本身其实不需要 AI，用 EMR 里的固定模板快捷键就能更快解决，你会怎么建议？', en: 'What if you discover a simple EMR template macro solves the doctor’s pain faster than AI—what would you recommend?' }
    ],
    pitfalls: {
      zh: '忌怪罪“医生不习惯新技术、抵触 AI”；忌只想着换更大参数模型而不看临床交互与工作流。',
      en: 'Never blame doctors for "resisting new tech," and don’t assume a bigger model fixes broken clinical UX.'
    }
  },

  // ================= TRACK 5: COMMUNICATION, SERVICE & RESPONSIBILITY (Req 4) =================
  {
    id: 'q23',
    track: 'service_comm',
    req: 'req4',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '你学的是技术/数据方向，为什么选择来医院信息中心，而不是去互联网大厂或纯软件公司？你未来 3 年有什么规划？',
      en: 'With a technical/data background, why choose a Hospital Information Center over a tech giant or software company? What is your 3-year plan?'
    },
    intent: {
      zh: '人事科与信息中心主任必考的“稳定性与价值观题”！医院极怕招来一个只把这里当跳板、干半年嫌没大厂光环就跑的人。',
      en: 'Must-ask stability & motivation question from HR and the IT Director! Hospitals want engineers genuinely committed to healthcare impact—not people using them as a 6-month stepping stone.'
    },
    framework: [
      { zh: '动机真诚且立体（三层契合）：① 价值感（技术直接服务医疗安全与患者福祉，看得见摸得着）② 场景深度（医院正处数字化与 AI 落地黄金期，数据真实丰富，能把编程+AI 验证做成真正帮临床减负的作品）③ 稳定深耕意愿（看好医院平台长期积累，想成为既懂医疗业务又懂 AI/数据的复合专家）', en: 'Three-part authentic motivation: (1) Tangible mission serving patient care, (2) Real high-impact digital & AI transformation inside hospitals, (3) Long-term commitment to grow into a hybrid Healthcare + AI/Data engineer' },
      { zh: '3 年清晰递进规划：第 1 年扎根一线（吃透院内核心系统与运维/提数规范，做靠谱执行者）→ 第 2 年独当一面（主导数据治理或 AI 辅助验证模块落地临床）→ 第 3 年复合赋能（打通临床痛点与前沿技术，成为连接科室与技术的骨干）', en: 'Crisp 3-year roadmap: Year 1 master hospital systems & reliable delivery → Year 2 lead data pipelines or validated AI pilots → Year 3 become a trusted bridge between clinical departments and emerging tech' }
    ],
    answer: {
      zh: '我选择医院信息中心是认真权衡后的决定，主要有三个原因。第一是**技术落地带来的真实成就感**：比起在商业公司做流量变现或边缘功能，在医院里优化一条慢查询能让上百位患者少排十分钟队，验证落地一个 AI 辅助工具能帮临床医生每天少写半小时重复文书，这种直接服务生命与健康的社会价值非常打动我。第二是**场景与个人能力的高度契合**：现在正是大型医院从“信息化建设”迈向“智能化赋能”的关键阶段，岗位明确要求编程/数据能力和主流 AI 框架应用验证，这里有最真实的业务场景，能让我把技术扎实地用在实处。第三是**长期深耕的职业选择**：我更看重在一个专业壁垒高、需要长期沉淀的领域做深做透。我的三年规划很务实：第一年沉下心熟悉医院 HIS/EMR/CDR 架构和日常运维、提数与规范，做到交付零失误；第二年结合临床痛点，独立推进 1-2 个高质量数据工具或私有化 AI 应用的验证与试点落地；第三年成长为既懂医院复杂业务、又能驾驭数据与 AI 工程的复合型骨干工程师。',
      en: 'Choosing a hospital information center is a deliberate decision for three reasons. First, **tangible mission**: improving a slow HIS query saves hundreds of patients queue time, and validating a practical AI tool gives overworked doctors time back for patient care—that real-world impact motivates me far more than ad clicks. Second, **strong skill fit**: hospitals are at a pivotal transition from foundational IT to responsible AI adoption, matching my strengths in coding/data and AI PoC validation. Third, **long-term depth**: Healthcare IT is a high-barrier domain that rewards deep domain mastery. Over three years, I plan to spend Year 1 mastering core hospital systems, data hygiene, and reliable day-to-day support; Year 2 owning data tooling and advancing 1–2 rigorously validated AI pilots with clinical departments; and Year 3 growing into a hybrid Healthcare IT & AI backbone engineer who bridges clinicians and technology.'
    },
    followUps: [
      { zh: '医院信息中心的薪资可能不如一线互联网大厂高，你介意吗？', en: 'Compensation in public hospitals can be lower than big tech firms—how do you think about that?' }
    ],
    pitfalls: {
      zh: '忌说“互联网太卷了、听说医院轻松养老/有编制稳定”（绝对雷区！医院信息中心并不轻松且反感躺平心态）；忌过度吹嘘大厂有多差。',
      en: 'Never say "Big tech is too stressful, I heard hospitals are chill and stable"—hospital IT works hard and rejects a coasting mindset.'
    }
  },
  {
    id: 'q24',
    track: 'service_comm',
    req: 'req4',
    freq: 'must',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '医院信息中心既要做 AI 创新验证，也要承担大量日常临床运维支持、数据报表甚至节假日/夜间值班，你如何看待这份“服务属性”？',
      en: 'A hospital IT center balances exciting AI PoCs with routine clinical support, ad-hoc reporting, and on-call/holiday shifts. How do you view this service-oriented aspect?'
    },
    intent: {
      zh: '直接考核 JD 第 4 条“责任心强，具备服务和协作意识”！筛掉只愿坐办公室调模型、看不起一线支撑工作的“象牙塔候选人”。',
      en: 'Directly tests JD Req #4 (responsibility & service mindset)—filtering out candidates who look down on frontline clinical support.'
    },
    framework: [
      { zh: '旗帜鲜明认同：服务临床不是“打杂”，而是医院信息中心存在的根本意义，因为临床背后是生命安全', en: 'Affirm wholeheartedly: serving clinicians is not "grunt work"—it is the core mission of hospital IT because patient lives depend on it' },
      { zh: '点透深层正循环：只有多跑临床一线支持和日常工单，才真正知道医生最痛的点在哪里，AI 验证才不会沦为闭门造车的“伪需求”', en: 'Highlight the hidden advantage: frontline support reveals real clinical pain points so your AI PoCs solve real problems instead of imaginary ones' },
      { zh: '展现工程师升级思维：接得住日常支撑与值班，同时也善于用自动化脚本、FAQ 知识库和监控工具把重复性运维活逐步“自动化减负”', en: 'Show engineering leverage: gladly take on-call & support duties while gradually automating recurring toil via scripts, alerts, and self-service tools' }
    ],
    answer: {
      zh: '我非常认同而且很看重医院信息中心的“服务属性”。首先，在医院里临床一线面对的是病患和生命，系统每多稳一分钟、工单早解决十分钟，都是在间接帮医生救人、帮患者减少焦虑，这份责任感远不是普通“打杂”。其次，从做好 AI 应用验证和开发的角度看，一线支持反而是最好的“需求雷达”——如果整天坐在机房里不接触医生护士，做出来的 AI 原型大概率脱离实际；正是通过日常提数、排障和值班，才能看清哪些重复劳动最消耗临床精力，找到最有价值的改进切入点。当然，在踏实做好值班和服务响应的同时，我也习惯用工程师思维去沉淀复用：遇到反复出现的同类工单或报表需求，我会主动做成自动化脚本、标准操作手册或监控预警，既提升临床满意度，也让团队腾出更多精力投入创新验证。',
      en: 'I genuinely embrace the service mindset of a hospital IT center. First, frontline doctors and nurses are caring for patients—every minute of system stability and every resolved ticket directly supports patient safety, which makes the work deeply meaningful. Second, frontline support is actually the best discovery engine for AI and data work: without hearing real clinical frustrations firsthand, AI PoCs easily miss the mark. At the same time, I bring an engineering mindset to routine support—accepting on-call duties responsibly while turning repetitive tickets and reporting requests into automated scripts, proactive monitors, and clear guides so both clinicians and our team benefit over time.'
    },
    followUps: [
      { zh: '如果凌晨 2 点值班电话响了，一个急诊护士因为操作不熟反复报错语气很急，你怎么处理？', en: 'If your on-call phone rings at 2 AM and a stressed ER nurse speaks sharply because she hit an unfamiliar error, how do you respond?' }
    ],
    pitfalls: {
      zh: '忌流露出“我先忍着做半年运维，希望后面能纯做 AI 算法”的功利割裂态度。',
      en: 'Never imply "I’ll tolerate support for a few months until I get to do pure AI."'
    }
  },
  {
    id: 'q25',
    track: 'service_comm',
    req: 'req4',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '如何向一位非常忙碌、不懂技术术语的临床科主任解释“为什么 AI 不能保证 100% 准确”，并依然赢得他对试点的支持？',
      en: 'How would you explain to a busy, non-technical clinical chief why an AI system cannot guarantee 100% accuracy—while still earning their trust for a pilot?'
    },
    intent: {
      zh: '检验 JD 第 3+4 条高阶沟通能力：能否“说人话”、做精准类比、既不夸大忽悠又不泼冷水。',
      en: 'Tests high-EQ clinical communication (JD Req #3 & #4): avoiding jargon, using clear medical analogies, setting honest boundaries without killing enthusiasm.'
    },
    framework: [
      { zh: '去术语化 + 用医学界听得懂的类比（绝不扯 Transformer/Softmax/Token！）：把 AI 类比为“手速极快的初级住院医/检验初筛工具”——能帮着把 80% 重复检索和初稿工作做完，但最终签字拍板必须由高年资医师把关', en: 'Drop all ML jargon; use a clinical analogy—frame AI like a fast junior resident or screening assay that handles 80% of repetitive drafting/lookup while senior physicians retain final sign-off' },
      { zh: '坦诚透明讲清楚边界与护栏：明确哪些环节有确定性代码把关、所有结论必附原文依据供 3 秒复核、拿不准直接提示人工处理', en: 'Be transparent on guardrails: deterministic checks for hard rules, highlighted source citations for 3-second verification, and explicit uncertainty flags' },
      { zh: '降低主任的试错心理成本：建议先挑 1 个低风险、高耗时的痛点做 2 周小范围免费试用，不好用随时下线，不增加科室负担', en: 'De-risk adoption: propose a low-risk, 2-week narrow pilot on one repetitive pain point with clear opt-out and zero extra burden' }
    ],
    answer: {
      zh: '跟忙碌的科主任沟通，我绝不会讲“概率分布、Token 预测、F1 分数”这些技术黑话，而是直接用医生最熟悉的临床逻辑做类比。我会这样说：“主任，您可以把这个 AI 工具理解成一位不知疲倦、查资料特别快的**初级规培医生**，或者像化验室的**初筛指标**——它能帮科室把 80% 繁琐的翻手册、整理出院摘要草稿、核查病历漏项的体力活先干完，但就像检验初筛也有假阳性一样，AI 无法保证 100% 零失误，也绝不会越权替医生做诊疗决定。所以我们设计了三道保险：硬性规则靠程序写死、AI 给的每条建议旁边都直接高亮原始指南或病历出处方便医生 3 秒核对、最终签字确认权 100% 在医生手里。我们不搞一刀切推广，可以先挑贵科最烦琐的一小块文书工作试跑两周，真能帮大家省时间咱们再继续优化，如果反而添麻烦我们立刻收回改进。”这样既实事求是守住了底线，又让主任觉得我们靠谱、懂临床。',
      en: 'With a busy clinical chief, I avoid all ML jargon like tokens or probability distributions and speak in clinical analogies. I would say: "Director, think of this AI like a tireless junior resident or an initial screening test—it takes care of 80% of repetitive chart lookup and first-draft paperwork, but just like any screening test, it isn’t 100% infallible and will never replace physician judgment. That’s why we built three safety nets: hard rules stay in deterministic code, every AI suggestion shows the exact highlighted source excerpt for a 3-second check, and final sign-off stays 100% with the doctor. Let’s start with a small 2-week trial on one repetitive paperwork bottleneck—if it genuinely saves your team time we keep refining it, and if it adds friction we pull it immediately." That honesty builds lasting clinical trust.'
    },
    followUps: [
      { zh: '如果主任反问：“既然不能保证 100% 准，那出医疗纠纷谁负责？”你如何回答？', en: 'What if the chief asks: "If it’s not 100% accurate, who bears liability if a clinical error happens?"' }
    ],
    pitfalls: {
      zh: '忌拍胸脯打包票“我们的模型准确率高达 99% 放心用”；忌讲一堆算法原理听得主任不耐烦。',
      en: 'Never overpromise "99% accuracy, don’t worry," and never lecture clinicians on neural network math.'
    }
  },
  {
    id: 'q26',
    track: 'service_comm',
    req: 'req4',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '周五下午 4 点，一个临床科室突然发来紧急数据需求说当晚要用，同时你手头还有周一上午要向主任汇报的 AI 验证任务还没收尾，你怎么处理？',
      en: 'At 4:00 PM Friday, a clinic requests an urgent data extract needed tonight, while you are still finishing an AI PoC demo due for the Director Monday morning. How do you handle both?'
    },
    intent: {
      zh: '考察优先级判断（临床紧急度评估）、跨方沟通协调、协作借力与抗压责任感。',
      en: 'Tests clinical priority triage, expectation management, proactive collaboration, and accountability under competing deadlines.'
    },
    framework: [
      { zh: '1. 先快速评估两个任务的“真实紧急度与影响面”：临床需求是否直接关联医疗安全/急诊/迎检硬死线？工作量要 30 分钟还是 5 小时？', en: '1. Triage real urgency & effort: does the clinic need impact patient safety or a hard regulatory deadline? Is it a 30-minute query or a 5-hour build?' },
      { zh: '2. 拆解最小可行交付（MVP）：若临床确属急需，确认今晚只需核心汇总数还是全套精美报表？先交付最急需的核心数据，细节下周补齐', en: '2. Scope an MVP: check if the clinic only needs core headline numbers tonight while formatting can wait' },
      { zh: '3. 及时透明同步团队与主管：绝不闷头硬扛到晚上双双延误；必要时请同事协同分担或向主任提前同步进度风险', en: '3. Communicate early with teammates and lead: never suffer silently and miss both deadlines; coordinate peer help or flag risks early' },
      { zh: '4. 守住审批与质量底线：再急也不能跳过数据安全审批和基础校验，合理统筹时间保质交付', en: '4. Never bypass privacy approval or basic QA checks—even under rush; organize time cleanly to protect quality on both' }
    ],
    answer: {
      zh: '我会按“先评估真紧急度、再拆最小交付、及时拉通协作”三步稳妥处理。第一步花 5 分钟搞清临床需求的真实背景和体量：它是否涉及医疗安全、上级迎检等刚性死线？审批单是否已走通？如果只需要写条 SQL 半小时就能从 CDR 查出核心指标，我肯定优先帮临床把急事解决掉，再接着收尾 AI 验证。第二步如果发现临床需求非常庞大（比如要跨多系统清洗 5 小时），我会马上和科室沟通拆解：问清楚今晚最急用的核心数字是哪几项，先在 1 小时内把核心准数（做好脱敏和复核）交付出去保证他们今晚能用，其余精细维度下周初补全。第三步如果两件事依然硬冲突，我会第一时间向主管或团队同事同步现状——看看有没有同事能接手一部分常规提数，或者提前告知主任 AI 汇报的当前完成度，绝不闷头单干导致两边开天窗。无论多急，数据审批、脱敏和核对这三条底线我绝不会省。',
      en: 'I handle competing deadlines via quick triage, MVP scoping, and proactive communication. First, I spend 5 minutes checking the clinic request’s true urgency, approval status, and effort: if it impacts patient care or a hard reporting deadline and takes 30 minutes on the CDR, I knock it out first without jeopardizing Monday’s demo. Second, if it is a heavy multi-hour request, I align with the clinic on an MVP—delivering the essential verified figures within an hour for tonight’s use and scheduling secondary breakdowns for next week. Third, if a genuine conflict remains, I loop in my lead and teammates early to load-balance rather than silently missing either deadline. Under no circumstances do I skip data authorization, de-identification, or sanity checks.'
    },
    followUps: [
      { zh: '你平时如何避免“所有临时需求都变成火烧眉毛的紧急工单”？', en: 'How can an IT team reduce recurring last-minute "emergency" data requests over time?' }
    ],
    pitfalls: {
      zh: '忌二选一极端回答（“我直接拒绝临床因为周一汇报更重要”或“我不管不顾先熬通宵也不跟主管说”）。',
      en: 'Avoid extremes—neither coldly rejecting clinical needs nor heroically pulling an uncommunicated all-nighter while dropping quality.'
    }
  },

  // ================= TRACK 6: BILINGUAL INTRO & ENGLISH Q&A =================
  {
    id: 'q27',
    track: 'bilingual_intro',
    req: 'req3',
    freq: 'must',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '请做一个 1～2 分钟的中文自我介绍（紧扣医院信息中心工程师 5 条 JD 定制版）。',
      en: 'Deliver a crisp 1–2 minute self-introduction in Chinese tailored specifically to all 5 JD requirements.'
    },
    intent: {
      zh: '定调全场的“黄金前 90 秒”！既要逻辑清晰不背书，又要主动把面试官的追问引导到你最擅长的项目上。',
      en: 'The golden first 90 seconds! Sets the entire interview tone and steers follow-up questions onto your strongest projects.'
    },
    framework: [
      { zh: '1. 简明开场（15秒）：姓名 + 院校专业学历 + 应聘岗位（2027 届信息中心工程师）', en: '1. Crisp opening (15s): name, degree/major, target role (2027 Hospital IT Engineer)' },
      { zh: '2. 编程与数据硬实力（25秒）：主力语言 + SQL/数据清洗与交付成果（呼应 Req 1）', en: '2. Coding & Data proof (25s): primary stack + quantified data/engineering impact (Req 1)' },
      { zh: '3. AI 应用验证高光（30秒）：用主流 AI 框架搭原型 + 评测迭代的 1 个代表项目（呼应 Req 2）', en: '3. AI PoC highlight (30s): one concrete AI framework validation project with metrics (Req 2)' },
      { zh: '4. 医疗热情、服务意识与收尾（20秒）：对医院信息化与隐私安全的理解、踏实协作态度与期待追问（呼应 Req 3/4/5）', en: '4. Healthcare passion & close (20s): understanding of hospital IT/privacy, service mindset, and warm handoff (Req 3/4/5)' }
    ],
    answer: {
      zh: '各位面试官好，我是 [你的姓名]，2027 届 [院校] [专业] [本科/硕士] 毕业生，非常荣幸能参加贵院信息中心工程师岗位的面试。我的核心优势可以概括为三个关键词：**扎实的数据工程功底、动手可落地的 AI 验证能力，以及强烈的临床服务意识**。首先，在编程与数据工具方面，我熟练掌握 [Python 和 SQL / Java 等]，曾独立搭建自动化数据清洗与统计分析流程，将原本数小时的手工核对压缩到分钟级，特别注重数据口径校验与可维护性。其次，在 AI 应用验证方面，我熟悉 [PyTorch、LangChain、vLLM/Ollama] 等主流框架，亲手完成过 [某某问答/抽取/预测] 原型验证项目——不仅跑通了本地部署，还建立了测试集定量优化召回率与幻觉率，让准确率提升到 [XX%]。最后，我非常认同医疗信息化的社会价值，提前系统学习了 HIS/EMR/CDR 架构以及患者数据脱敏与等保红线。如果能加入贵院，我既能踏实做好一线运维支撑与日常数据服务，也希望能把 AI 验证和工程能力转化为真正帮临床医生减负的实用工具。谢谢各位老师，请多指教！',
      en: '[Structure guide for Chinese delivery — fill in your bracketed personal details!] Open with name, school, major, and target role; summarize three pillars (Data/Coding, AI PoC Validation, Clinical Service Mindset); cite one quantified coding/SQL result and one hands-on AI framework validation metric; close with your proactive preparation on HIS/EMR/CDR & privacy compliance plus readiness to support frontline staff.'
    },
    followUps: [
      { zh: '把刚才的自我介绍压缩到 45 秒版本再说一遍。', en: 'Now condense that exact self-introduction into a tight 45-second elevator pitch.' }
    ],
    pitfalls: {
      zh: '忌按时间倒序念简历超过 3 分钟；忌全程不提岗位关键词（编程/数据、AI 验证、医院信息化）。',
      en: 'Never recite your resume chronologically past 3 minutes or omit the JD’s core themes.'
    }
  },
  {
    id: 'q28',
    track: 'bilingual_intro',
    req: 'req3',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '请用英文做一个 1～2 分钟的自我介绍（适配医院信息中心工程师岗位）。',
      en: 'Please introduce yourself in English in 1–2 minutes for the Hospital Information Center Engineer position.'
    },
    intent: {
      zh: '很多知名三甲/高校附属医院面试会抽查 1-2 分钟英文自我介绍或文献/技术英文表达，提前练熟能瞬间拉开差距。',
      en: 'Many top tertiary and university-affiliated hospitals test concise English communication and technical vocabulary—sounding smooth and natural immediately sets you apart.'
    },
    framework: [
      { zh: 'Opening：问候 + 姓名/专业 + 明确表达对 Hospital Information Center Engineer 岗位的热情', en: 'Opening: warm greeting, academic background, clear enthusiasm for the Hospital Information Center Engineer role' },
      { zh: 'Tech & Data：用自然英文讲清 Python/SQL 数据处理能力（data cleaning, SQL reporting, automation）', en: 'Tech & Data: state coding/SQL strengths concisely (data pipelines, SQL analytics, automation)' },
      { zh: 'AI PoC：突出用主流 AI 框架做应用验证（proof-of-concept validation, on-premise deployment, hallucination evaluation）', en: 'AI PoC: highlight hands-on AI framework PoC validation, evaluation metrics, and privacy-first local deployment' },
      { zh: 'Fit & Closing：强调 service mindset、cross-functional collaboration 和对 Healthcare IT 的长期承诺', en: 'Fit & Closing: emphasize clinical service mindset, collaboration, and commitment to patient-centered Healthcare IT' }
    ],
    answer: {
      zh: '（英文示范稿，括号处替换为个人真实信息，注意语速平稳、重点词略微重读）\nGood morning/afternoon, panel members. My name is [Your Name], a 2027 graduate majoring in [Your Major] at [Your University]. I am truly excited to interview for the Hospital Information Center Engineer position.\nMy strengths align closely with three pillars of this role: data engineering, AI application validation, and a strong service mindset. First, I am proficient in [Python and SQL], with hands-on experience cleaning messy datasets, writing optimized analytical queries, and automating reporting workflows to improve accuracy and efficiency. Second, I have practical experience using mainstream AI frameworks—such as [PyTorch, HuggingFace, LangChain, and local serving tools like Ollama/vLLM]—to build and evaluate proofs-of-concept. Rather than stopping at demos, I focus on quantitative benchmarking, hallucination control, and privacy-preserving on-premise deployment.\nFinally, I deeply admire the mission of Healthcare IT. I have proactively studied core hospital workflows including HIS, EMR, LIS, PACS, and clinical data privacy standards. I am eager to support frontline doctors and nurses reliably while helping validate practical AI tools that genuinely improve patient care. Thank you for your time!',
      en: 'Good morning/afternoon, panel members. My name is [Your Name], a 2027 graduate majoring in [Your Major] at [Your University]. I am truly excited to interview for the Hospital Information Center Engineer position.\n\nMy strengths align closely with three pillars of this role: data engineering, AI application validation, and a strong service mindset. First, I am proficient in [Python and SQL], with hands-on experience cleaning messy datasets, writing optimized analytical queries, and automating reporting workflows to improve accuracy and efficiency. Second, I have practical experience using mainstream AI frameworks—such as [PyTorch, HuggingFace, LangChain, and local serving tools like Ollama/vLLM]—to build and evaluate proofs-of-concept. Rather than stopping at demos, I focus on quantitative benchmarking, hallucination control, and privacy-preserving on-premise deployment.\n\nFinally, I deeply admire the mission of Healthcare IT. I have proactively studied core hospital workflows including HIS, EMR, LIS, PACS, and clinical data privacy standards. I am eager to support frontline doctors and nurses reliably while helping validate practical AI tools that genuinely improve patient care. Thank you for your time!'
    },
    followUps: [
      { zh: '[English] What do you consider your biggest strength and one area you are actively improving?', en: 'What do you consider your biggest strength and one area you are actively improving?' }
    ],
    pitfalls: {
      zh: '忌逐字生硬背诵书面长难句；用简短有力、听得懂的主动句型，把 HIS/EMR/PoC/on-premise 等核心词发清晰。',
      en: 'Avoid stiff, memorized textbook prose—use crisp, natural spoken sentences and pronounce key terms (PoC, SQL, on-premise, EMR) clearly.'
    }
  },
  {
    id: 'q29',
    track: 'bilingual_intro',
    req: 'req2',
    freq: 'mid',
    difficulty: 'advanced',
    timeSec: 120,
    title: {
      zh: '【英文技术追问】请用英文介绍一个你做过的 AI 或数据项目，说明你是如何验证效果的，以及放到医院环境会做哪些调整？',
      en: 'Tell me about an AI or data project you built, how you validated its performance, and what you would adapt for a real hospital environment.'
    },
    intent: {
      zh: '测试能否用英文流畅讲述技术架构、评估指标以及医疗合规改造（双语岗位/高校附属医院常见加分追问）。',
      en: 'Assesses ability to articulate system design, evaluation metrics, and healthcare privacy adaptations fluently in English.'
    },
    framework: [
      { zh: 'Project Goal（1句话）：交代痛点与技术栈', en: 'Project Goal (1 sentence): problem statement & stack' },
      { zh: 'Validation Method：如何建测试集、对比指标（Recall, Precision, Faithfulness, Latency）', en: 'Validation Method: eval dataset design + key metrics (Recall, Precision, Faithfulness, Latency)' },
      { zh: 'Hospital Adaptation（最出彩段）：① On-premise deployment（私有化不出院）② PHI de-identification（患者隐私脱敏）③ Human-in-the-loop clinician sign-off（医生复核闭环）', en: 'Hospital Adaptation (standout finish): (1) On-premise deployment, (2) PHI de-identification, (3) Human-in-the-loop physician verification' }
    ],
    answer: {
      zh: '（英文口语表达参考）\nSure. One project I am particularly proud of is a document question-answering PoC built with Python, LangChain, and a local open-weight LLM. Users struggled to find exact clauses across long technical PDFs. I built a hybrid retrieval pipeline combining dense embeddings, BM25 keyword search, and a reranker.\nTo validate it rigorously, I created a 100-question benchmark—including unanswerable trap questions—and tracked retrieval recall, citation faithfulness, and response latency. Through structure-aware chunking and strict citation prompting, I raised grounded accuracy from 68% to over 90% with under 2.5 seconds latency.\nIf adapting this for a hospital environment, I would make three critical upgrades: first, enforce 100% on-premise hosting behind the hospital intranet so zero patient data touches external APIs; second, add an automated PHI de-identification gate plus document version metadata so outdated policies never appear; and third, design a human-in-the-loop UI that highlights original clinical guidelines so doctors can verify every suggestion in seconds.',
      en: 'Sure. One project I am particularly proud of is a document question-answering PoC built with Python, LangChain, and a local open-weight LLM. Users struggled to find exact clauses across long technical PDFs. I built a hybrid retrieval pipeline combining dense embeddings, BM25 keyword search, and a reranker.\n\nTo validate it rigorously, I created a 100-question benchmark—including unanswerable trap questions—and tracked retrieval recall, citation faithfulness, and response latency. Through structure-aware chunking and strict citation prompting, I raised grounded accuracy from 68% to over 90% with under 2.5 seconds latency.\n\nIf adapting this for a hospital environment, I would make three critical upgrades: first, enforce 100% on-premise hosting behind the hospital intranet so zero patient data touches external APIs; second, add an automated PHI de-identification gate plus document version metadata so outdated policies never appear; and third, design a human-in-the-loop UI that highlights original clinical guidelines so doctors can verify every suggestion in seconds.'
    },
    followUps: [
      { zh: '[English] How would you explain "RAG" to a doctor in one simple sentence?', en: 'How would you explain "RAG" to a doctor in one simple sentence?' }
    ],
    pitfalls: {
      zh: '忌卡壳冷场；如果不确定某个生僻英文词，立刻用简单英文同义词解释（如把 de-identification 说成 removing patient personal info）。',
      en: 'Never freeze over a rare vocabulary word—paraphrase cleanly (e.g., "removing patient personal info" if you blank on "de-identification").'
    }
  },
  {
    id: 'q30',
    track: 'bilingual_intro',
    req: 'req4',
    freq: 'mid',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '【英文动机与沟通题】为什么想从事医疗信息化？你如何与不懂技术的医生或护士沟通技术方案的取舍？',
      en: 'Why do you want to work in Healthcare IT, and how do you communicate technical trade-offs to non-technical doctors or nurses?'
    },
    intent: {
      zh: '用英文检验职业动机与跨学科共情沟通力，兼顾 Req 3 & Req 4。',
      en: 'Evaluates career motivation and cross-disciplinary empathy in English, covering JD Req #3 and Req #4.'
    },
    framework: [
      { zh: 'Why Healthcare IT：impactful mission（直接改善诊疗效率与患者体验）+ meaningful intersection of data/AI and medicine', en: 'Why Healthcare IT: tangible human impact + meaningful intersection of data/AI and clinical care' },
      { zh: 'Communicating Trade-offs：先听临床目标（listen to clinical workflow first）→ 少讲黑话、用时间/安全/准确率对比方案（compare options by time, safety, and workflow ease）→ 透明给建议并小范围试跑', en: 'Communicating trade-offs: listen to workflow goals first → translate tech options into time saved, patient safety, and usability → recommend transparently and pilot small' }
    ],
    answer: {
      zh: '（英文口语表达参考）\nI want to work in Healthcare IT because technology here directly serves human well-being. Whether it is keeping core HIS systems reliable during peak outpatient hours or validating an AI assistant that cuts clinical documentation time, the impact on doctors and patients is immediate and deeply meaningful.\nWhen explaining technical trade-offs to doctors or nurses, I follow three habits: first, I listen to their clinical workflow before proposing any tool; second, I translate technical jargon into outcomes they care about—such as patient safety, response speed, and how many extra clicks it takes—rather than talking about server specs or model parameters; and third, I am always honest about limitations and propose small, low-risk pilots so we can refine solutions together based on real bedside feedback.',
      en: 'I want to work in Healthcare IT because technology here directly serves human well-being. Whether it is keeping core HIS systems reliable during peak outpatient hours or validating an AI assistant that cuts clinical documentation time, the impact on doctors and patients is immediate and deeply meaningful.\n\nWhen explaining technical trade-offs to doctors or nurses, I follow three habits: first, I listen to their clinical workflow before proposing any tool; second, I translate technical jargon into outcomes they care about—such as patient safety, response speed, and how many extra clicks it takes—rather than talking about server specs or model parameters; and third, I am always honest about limitations and propose small, low-risk pilots so we can refine solutions together based on real bedside feedback.'
    },
    followUps: [
      { zh: '[English] Do you have any questions for our interview panel?', en: 'Do you have any questions for our interview panel?' }
    ],
    pitfalls: {
      zh: '别忘了提前准备 2 个高情商反问面试官的问题（例如：“贵院信息中心今年在 AI 应用验证或智慧医院建设方面，最希望新人先帮团队攻克哪类场景？”）。',
      en: 'Always prepare 2 thoughtful questions for the panel—e.g., asking which AI validation or clinical workflow bottlenecks a new engineer could help tackle first.'
    }
  }
];
