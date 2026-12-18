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
      zh: '我最习惯、工程底子最扎实的主力语言是 **Java 和 SQL**，同时在 AI 应用验证和快速原型场景中会使用 **Python 生态**（FastAPI / PyTorch / sentence-transformers）。最具代表性的硬核独立工程是两个 Java 项目：一是在 **UniSocial-Secure** 中，我采用 DAO 模式将业务逻辑与底层 AVL 树/CSV 存储彻底解耦，专门处理了 CSV 分隔符、转义字符、空字段与多行文本等脏数据边界，并实现了支持敏感词与变体字符识别的可扩展文本审查模块；二是在 **GenericLink-Java** 中，我独立实现泛型 `List<T>` 与迭代器，用“前瞻指针”把连续重复元素的批量删除复杂度从 `O(N²)` 降至 `O(N)`，并用 JUnit 5 针对空指针、头尾边界和并发修改异常做到 **100% 分支覆盖**。在数据库与 AI 原型侧，我在 **Stuverse** 中主导了 PostgreSQL 多实体建模、JWT 安全鉴权和 `pgvector` 向量检索，也在智源实习中落地了网页内容监控系统。这种“Java + SQL 扛稳健业务与测试底盘，Python 生态敏捷做 AI 验证”的组合，非常契合医院信息中心既维护核心业务、又探索智能化验证的实际需要。',
      en: 'My primary, most comfortable engineering stack is **Java and SQL**, complemented by the **Python ecosystem** (FastAPI, PyTorch, `sentence-transformers`) for AI PoC validation and rapid prototyping. My sharpest solo coding proof lies in two Java projects: in **UniSocial-Secure**, I decoupled domain logic from AVL-tree and CSV storage via the DAO pattern, handled messy CSV edge cases (delimiters, escapes, empty fields, multiline strings), and built a variant-aware text moderation module; in **GenericLink-Java**, I built a generic `List<T>` with fail-fast iterators, optimized batch `removeAll` from `O(N²)` to `O(N)` via a lookahead pointer, and reached **100% JUnit 5 branch coverage** across nulls, boundaries, and `ConcurrentModificationException`. Alongside that, I led PostgreSQL modeling, JWT auth, and `pgvector` retrieval in **Stuverse** and shipped BAAI’s web content monitor. Pairing rock-solid Java/SQL engineering with agile Python AI prototyping fits a hospital IT center’s real mix of legacy stability and new AI pilots.'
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
      zh: '我在处理复杂文本和结构化脏数据方面有两个直接实践：一是在 **NanoGPT** 语料实验中，把 ROCStories、TinyStories、WritingPrompts 等异构数据集清洗并统一成 `train.bin / val.bin` 时，发现数据分布不均和脏文本会直接导致模型重复生成与过拟合；二是在 **UniSocial-Secure** 的 CSV 持久化模块中，专门处理过分隔符冲突、转义字符、空字段和多行文本等边界脏输入，并用 JUnit 覆盖了典型与异常用例。迁移到医疗数据时，我同样会坚持“先画像、分规则、保溯源、不盲目填补”：先用 Python/SQL 探查缺失率、重复主键和值域；再分层做格式/单位标准化、院内别名到 ICD-10 映射以及逻辑范围校验（如体温 370℃ 或出院早于入院要单独隔离留痕而非静默删除）；同时尊重医疗缺失值的临床语义，绝不盲目均值填充，所有原始层只读留痕、清洗脚本版本化并输出每批质控报告。',
      en: 'I have tackled messy structured and text data in two concrete projects: in my **NanoGPT** experiments, I built the preprocessing pipeline converting heterogeneous corpora (ROCStories, TinyStories, WritingPrompts) into clean `train.bin / val.bin` files and saw firsthand how noisy mixes cause repetition and overfitting; in **UniSocial-Secure**, I built a CSV persistence module handling delimiter collisions, escape characters, empty fields, and multiline text validated by JUnit boundary tests. For medical data, I apply the same rigor: profile missingness and duplicates first, normalize formats/units and map local codes to ICD-10, quarantine impossible values (e.g., 370°C temp or discharge before admission) with logs rather than silently dropping rows, and never blindly mean-impute clinically meaningful missing labs.'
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
      zh: '我之前在**北京智源人工智能研究院**实习时就独立开发过一套面向部门的「网页内容监控系统」，用于自动监测目标信息变更并精准推送高价值动态；同时在 **Stuverse** 项目里也落地了 Docker Compose、环境变量隔离和 `health check` 工程实践。如果要给医院写一套跨系统定时对账或异常监控工具，我会坚持“简单稳健、好排错、好交接”：拆分为四个清晰模块——① 只读限流采集层（通过 CDR 只读库或标准接口分页拉取，绝不拖垮在线 HIS）；② 规则比对层（配置化定义对账字段和容差，类似我在 UniSocial-Secure 里把业务访问与存储解耦的 DAO 思路）；③ 告警与留痕层（差异先落 PostgreSQL 审计表，按严重级去重推送并附带精确单据号）；④ 容器化与健康监测层（Docker 部署、密钥走环境变量、加任务心跳 health check 防止半夜静默挂掉）。上线前还会配齐单元测试和简明运维文档，方便信息中心同事接手。',
      en: 'During my **BAAI** internship, I built a departmental web content monitoring system to track updates and push actionable alerts, and in **Stuverse** I implemented Docker Compose containerization, externalized env configs, and health checks. For an internal hospital reconciliation/alerting tool, I would apply the same lean, resilient design across four modules: (1) rate-limited read-only extractors hitting CDR or replicas so live HIS is never impacted; (2) a decoupled rule-diff engine (mirroring my DAO-layered architecture in UniSocial-Secure); (3) PostgreSQL audit storage with deduplicated, severity-tiered alerts citing exact record IDs; and (4) Dockerized scheduling with secrets in environment variables and a heartbeat health check so silent overnight failures are caught immediately—paired with unit tests and clear handoff docs.'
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
      zh: '我在主流 AI 框架上的实践覆盖“应用层向量检索原型”和“底层模型训练与严谨对比验证”两个层面，主力工具是 **PyTorch、Hugging Face Datasets、sentence-transformers、nanoGPT** 以及 **PostgreSQL + pgvector**。具体有两个典型验证案例：一是在全栈项目 **Stuverse** 中，为了解决学生机会和人脉分散难以精准匹配的问题，我引入 `sentence-transformers` 将用户技能、兴趣与背景编码为语义向量，存入 `PostgreSQL pgvector` 并在 FastAPI 后端封装相似度检索接口，快速完成了智能推荐原型的工程验证——而且这套“关系库+向量一体化”架构非常轻量，极适合迁移到医院做私有化知识库 RAG。二是在 **NanoGPT 故事生成与 Flow Matching 生成模型**实验中，我系统实践了“数据预处理 → 超参/数据配比对比 → 定量评估（Loss/Perplexity）→ 误差分析”的完整验证方法：在 NanoGPT 里通过混合 ROCStories、TinyStories 和 WritingPrompts 定位出数据配比对过拟合与重复生成的影响；在 Flow Matching 里系统对比 `x-prediction / v-prediction` 与不同 loss 在 D=2/8/32 维下的稳定性，用可视化与定量数据得出 `x-prediction` 在高维更稳的结论。这两段经历让我既能快速搭出可交互的 AI 原型，又懂得用严谨的控制变量实验和误差分析去验证真实效果，而不是停留在跑通 Demo。',
      en: 'My AI framework experience spans both application-level retrieval prototypes and rigorous model experimentation, centered on **PyTorch, Hugging Face Datasets, sentence-transformers, nanoGPT**, and **PostgreSQL + pgvector**. First, in **Stuverse**, I built a semantic matching PoC by encoding user profiles with `sentence-transformers`, storing embeddings in `PostgreSQL pgvector`, and exposing FastAPI retrieval endpoints—a lean single-database architecture that translates smoothly to on-premise hospital RAG. Second, in my **NanoGPT & Flow Matching** projects, I executed disciplined end-to-end validation: preprocessing multi-source corpora (`ROCStories`, `TinyStories`, `WritingPrompts`), tracking Loss and Perplexity, diagnosing failure modes like repetition and narrative drift, and running controlled comparisons of `x-prediction` vs. `v-prediction` across D=2, 8, and 32 dimensions to verify why `x-prediction` stabilizes better in higher dimensions. Together, they prove I can both build practical prototypes fast and evaluate them scientifically rather than relying on vibes.'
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
      zh: '我会结合我在 **Stuverse** 里实践过的 `FastAPI + PostgreSQL + pgvector + sentence-transformers + Docker` 轻量架构，分五步推进院内 RAG 应用验证。第一是收敛切入点：先挑痛点明确、风险可控的医保政策与院内制度 SOP，明确定位“辅助查证、以原文为准”。第二是文档治理与版本元数据：做好多栏 PDF 和医保表格解析，并在 PostgreSQL 元数据表中强制记录“文档名称、版本号、生效日期、是否作废”，从底层杜绝过期医保条款被检索出来。第三是搭低运维私有化原型：直接复用 **PostgreSQL + pgvector** 一库搞定关系型权限过滤、全文关键词检索（BM25/FTS）与 `sentence-transformers` 向量相似度检索，再配合 Rerank 和院内私有化部署的开源大模型（Ollama 快速验证 / vLLM 支撑并发），通过 FastAPI + JWT/RBAC 暴露内网接口，强制逐句附原文条款溯源并在无依据时明确拒答。第四是像我做 NanoGPT/Flow Matching 对比实验那样建立定量评测集：拉医保办/医务科沉淀 80-100 条真实问题与无答案陷阱题，系统对比不同切块与检索配比的 Recall@K、忠实度、幻觉率与首字延迟。第五是灰度试点：先在 1-2 个科室容器化部署试用，收集纠错反馈并输出数据支撑的验证报告。',
      en: 'Drawing directly on the `FastAPI + PostgreSQL + pgvector + sentence-transformers + Docker` stack I built in **Stuverse**, I would run this PoC in five steps. First, scope safely to high-pain, lower-risk domains like insurance rules and hospital SOPs framed strictly as cited decision support. Second, govern ingestion and metadata: parse complex tables cleanly and store `version`, `effective_date`, and `status=ACTIVE` in PostgreSQL so expired insurance clauses are filtered out at query time. Third, build a lean on-premise stack: use **PostgreSQL + pgvector** to unify RBAC filtering, full-text keyword matching, and `sentence-transformers` dense vector search without extra vector-DB ops overhead, add a reranker plus a local LLM via Ollama/vLLM behind a FastAPI + JWT intranet service, and enforce clause-level citations with explicit abstention. Fourth, apply the controlled benchmarking mindset from my NanoGPT/Flow Matching work: evaluate 80–100 real questions plus unanswerable traps across chunking/retrieval variants on Recall@K, faithfulness, hallucination rate, and latency. Fifth, run a narrow clinic pilot and deliver an evidence-backed go/no-go report.'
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
      zh: '在医院算力受限又必须内网私有化的前提下，我的思路是“任务分级选型 + 精确算显存账 + 容器化轻量部署 + 控制变量实测”。首先不盲目迷信超大参数：如果只是语义检索召回或结构化分类，用我在 **Stuverse** 里跑过的轻量 `sentence-transformers` 配合 `PostgreSQL + pgvector` 或者医学小模型，在 CPU 或单张小显存卡上就能毫秒级运行。如果确实需要生成与复杂理解（如医保问答或出院小结草稿），我会选中文表现优秀的开源 7B～32B 模型并算清显存账：比如单张 24G 卡跑 14B INT4（AWQ/GPTQ）或 7B/8B FP16，同时为长病历上下文的 KV Cache 留足并发余量。工程部署上，我会沿用自己在 Stuverse 中熟悉的 **Docker Compose + FastAPI + 环境变量 + health check** 规范，早期单机快验用 Ollama，进入多医生并发测试切到 vLLM 暴露标准内网 API。最后延续我在 **Flow Matching / NanoGPT** 中做多维参数对比实验的习惯，在同套院内评测集上实测 FP16 与量化模型的准确率损失、首字延迟（TTFT）与并发上限，把“算力成本账”和“效果账”一起写进验证报告。',
      en: 'Under tight hospital GPU budgets and strict on-prem residency, I combine right-sized selection, explicit VRAM math, Dockerized delivery, and controlled benchmarking. For semantic matching or classification, lightweight `sentence-transformers` with `PostgreSQL + pgvector` (as I built in **Stuverse**) runs cleanly on minimal hardware. When generation is needed, I pick strong open-weight 7B–32B models sized to available VRAM—e.g., 14B AWQ/GPTQ INT4 or 7B–8B FP16 on a 24GB GPU with KV-cache headroom for long charts. I package the service using **Docker Compose, FastAPI, env configs, and health checks**, using Ollama for rapid single-user PoCs and vLLM for multi-clinician load testing behind an intranet API. Borrowing the controlled-experiment rigor from my **NanoGPT & Flow Matching** projects, I benchmark FP16 vs. quantized accuracy, TTFT, and concurrency on the same hospital eval set so leadership sees exact cost-performance trade-offs.'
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
      zh: '以「病历内涵质控」验证为例，我会从合规脱敏、混合架构和人机协同三个层面设计。首先是前置脱敏与安全边界：走完院内审批从 CDR 取数进入隔离沙箱前，我会借鉴自己在 **UniSocial-Secure** 中开发可扩展文本审查模块（支持敏感词过滤、变体字符识别、整句阻断并通过 JUnit 覆盖边界与误判场景）的思路，构建“正则规则 + 医学 NER”双重脱敏管道，彻底剥离姓名、身份证、电话、地址及精确住院号，并做好脱敏漏检边界测试。其次是“确定性规则 + 私有化 LLM”混合架构：必填项漏填、性别与诊断矛盾、时间先后倒置等硬逻辑用确定性代码秒级拦截；院内私有化 LLM 专注语义内涵核查——比对主诉、查体、辅助检查与最终诊断是否存在逻辑矛盾或遗漏，并输出结构化 JSON（问题类型、原文依据、修改建议）。评测时除召回率外，我特别死盯精确率（低误报）以避免医生因频繁误报关掉工具。最后在人机协同上，定位清晰为“侧边栏副驾驶”：高亮原文方便医生 3 秒复核，支持一键采纳或驳回留痕，最终签字权与医疗责任严格归属医师。',
      en: 'For an EMR quality-control PoC, I design around pre-pipeline de-identification, hybrid architecture, and clinician-in-the-loop governance. First, before historical records enter an isolated on-prem sandbox, I draw directly on my **UniSocial-Secure** experience—where I built an extensible text-moderation module handling sensitive patterns, variant characters, and boundary/false-positive JUnit tests—to build a dual regex + medical NER PHI scrubber stripping names, IDs, phones, and addresses. Second, I pair a deterministic rule engine (catching missing fields, gender-diagnosis conflicts, timestamp errors in milliseconds) with a local LLM focused on semantic consistency between chief complaints, labs, and diagnoses, outputting structured JSON with quoted evidence. During validation, I enforce high Precision alongside Recall to prevent clinician alert fatigue. Finally, the UX remains strictly assistive: subtle sidebar alerts with highlighted source spans, one-click accept/dismiss audit logging, and 100% physician sign-off authority.'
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
      zh: '非常坦诚地说，我目前确实没有在医院信息中心全职实习的经历，这是我入职后最需要虚心向各位老师和临床一线补课的地方。但我相信自己不仅能极快补齐，还能给团队带来很多纯应届生没有的独特价值：第一，我有**高度可迁移的“强合规核心业务系统”落地经历**——在中国建设银行北京分行工作期间，我深度参与了**跨行支付金融系统项目**的业务流程梳理、各阶段测试验收和上线前问题跟进；银行核心支付和医院 HIS 一样，都是 7×24 高可用、零容错、强监管的民生中枢，这让我天生对系统稳定、上线验收和合规底线怀有敬畏。第二，我的技术栈精准踩中岗位前两条硬要求：在澳大利亚国立大学读计算机硕士和北京智源研究院实习期间，我独立交付了基于 `FastAPI + PostgreSQL/pgvector + sentence-transformers` 的全栈向量检索项目（Stuverse）、智源部门网页内容监控系统以及 `PyTorch / NanoGPT / Flow Matching` 严谨对比实验，能直接帮医院落地数据工具与私有化 AI 验证。第三，我已经提前系统梳理了 HIS/EMR/LIS/PACS/CDR 架构、HL7/FHIR 标准和等保 2.0/PHI 脱敏规范；入职后前 30 天我会沉到一线跟运维和临床跑工单摸透业务表结构，60 天内独立承接提数脚本与系统测试维护，90 天内结合科室痛点交出第一个可量化的 AI 应用验证闭环。',
      en: 'I want to be completely candid: I have not yet interned inside a hospital IT center, and I respect how deep clinical workflows are. Yet I bring three distinctive strengths that let me ramp up fast and add immediate value. First, I have **highly transferable regulated-system experience**: at China Construction Bank Beijing Branch, I participated in a **cross-bank payment financial system** project—mapping business workflows, running staged testing/UAT, and tracking pre-launch defects. Like hospital HIS, banking payment systems are 24/7, zero-tolerance, heavily regulated public infrastructure. Second, my technical skills directly hit JD Req #1 and #2: during my ANU Master of Computing and BAAI internship, I built **Stuverse** (`FastAPI + PostgreSQL/pgvector + sentence-transformers + Docker`), BAAI’s internal web monitoring tool, and rigorous `PyTorch` evaluation experiments (**NanoGPT & Flow Matching**). Third, I have proactively studied HIS/EMR/LIS/PACS/CDR, HL7/FHIR, and PHI privacy red lines; I plan to shadow frontline ops in my first 30 days, own reporting/tooling by day 60, and deliver a measurable clinical AI PoC by day 90.'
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
      zh: '过去在建行北京分行做了两年一线客户服务、并参与跨行支付系统测试反馈时，我经常要面对情绪很急的业务方或客户，所以我很习惯“先接住情绪、再用事实样本核对”。面对主任吐槽报表不对，第一步我绝不条件反射辩解“我 SQL 没写错”，而是先温和致谢：“主任您别急，谢谢您第一时间指出来，我马上帮您核对清楚，绝不耽误您汇报。”第二步快速收口拿最小复现样本：请主任指出具体哪一栏和预期有出入、参照的是哪份基准（病案室或手工登记），随机拿 2-3 个住院号做逐条对照。第三步回数据侧排查医院报表最常见的两大根因：要么是技术 Bug（多表 Join 重复、漏滤退费/作废状态），要么是隐藏的业务口径差异（按出院时间还是医保结算时间、转科归属）。如果是我的代码问题，立刻坦诚认错、修复并补回归测试；如果是口径差，就拿这 2-3 个真实病例做成直观对比表请主任拍板标准，再把口径说明固化到报表注释里，以后谁看都不再产生歧义。',
      en: 'From two years handling frontline inquiries and system UAT feedback at CCB Beijing Branch, I am very comfortable de-escalating stressed stakeholders before digging into facts. First, I never get defensive with "my SQL is fine"—I thank the chief and commit to resolving it before their deadline. Second, I narrow the broad complaint into a minimal sample: which column looks off, what baseline they compared against, and 2–3 concrete case IDs. Third, I check the two classic causes of hospital report mismatches: either an actual technical bug (duplicate join, missed refund/canceled status) or a hidden business-rule gap (discharge vs. billing date, ward transfers). If it is my bug, I own it, fix it fast, and add regression checks; if it is a definition gap, I present a crystal-clear side-by-side comparison of those 2–3 cases, confirm the official rule, and embed the metric footnote right into the report.'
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
      zh: '在智源参与 FlagOS 等国家级跨部门项目对接、以及在建行跟进跨行支付系统多方测试验收时，我深知跨方协作不能当“传话筒”，必须成为“拿证据定边界的推进者”。遇到 HIS 和第三方厂商接口扯皮，我第一步直接查集成平台（ESB）和接口网关原始日志，把同一笔失败业务的精确时间戳、完整请求报文、HTTP/HL7 返回码和耗时抓出来——日志不会撒谎。第二步由院方主持拉一个 15 分钟三方高效短会，直接投屏那条失败报文逐字段对照接口文档，几分钟就能把责任归属切干净：是上游字段发错、中间件超时还是下游解析异常。如果碰上文档本身模糊的灰色地带，就站在全院标准化角度做清晰裁定，并同步敲定“临床临时兜底方案 + 正式修复截止时间”。解决后把约定补进院内接口规范并记入运维台账，让后续协作越跑越顺。',
      en: 'From coordinating across departments on national-level projects like FlagOS at BAAI and tracking multi-party defects during CCB’s cross-bank payment UAT, I learned never to act as a passive relay—you must be the evidence-driven coordinator. First, I stop finger-pointing by pulling raw ESB/gateway logs for one concrete failing transaction: timestamps, full HL7/JSON payloads, status codes, and latencies. Second, I host a focused 15-minute three-way call with engineers from both vendors, put that exact payload on screen against the interface spec, and isolate root cause objectively. Where specs have gray areas, I propose a clear hospital-standard ruling and lock in both an immediate clinical workaround and a fix ETA, then update the interface doc and ops log afterward.'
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
      zh: '我最大的快速学习实证，就是从英语本科和银行职场成功跨入澳大利亚国立大学计算机硕士，并在不到一年半里高质量交付了全栈和生成式 AI 多个硬核项目。以 **Stuverse** 和 **Flow Matching** 为例：做 Stuverse 时，项目需要在紧迫周期内从零实现移动端 + FastAPI 后端 + PostgreSQL pgvector 向量推荐 + Docker 容器化。我没有一头扎进海量教程，而是用“官方文档定架构 → 48 小时跑通最小端到端闭环（登录+建表+首条向量检索）→ 分模块迭代并补足 JWT 鉴权与 health check”的节奏高效推进，按期交付了完整 MVP。同样，在完全陌生的 Flow Matching 生成模型实验中，我快速吃透论文公式与 Euler ODE 采样实现，并主动设计了 `x-prediction / v-prediction` 在 D=2/8/32 维下的控制变量对比实验。我非常习惯以“真实问题 + 最小闭环验证”驱动学习，加上英语专八读一手英文技术文档毫无障碍，这能帮我快速啃下医院 HIS/EMR 业务和不断迭代的新 AI 框架。',
      en: 'My strongest proof of rapid learning is transitioning from an English degree and banking career into ANU’s Master of Computing and delivering full-stack and generative AI projects within tight deadlines. On **Stuverse**, I had to learn and integrate FastAPI, SQLAlchemy, PostgreSQL `pgvector`, `sentence-transformers`, React Native, and Docker Compose rapidly. Rather than drowning in tutorials, I read official docs to map architecture, got a minimal end-to-end vertical slice running within 48 hours, and iterated cleanly with JWT auth and health checks. Likewise, for **Flow Matching**, I quickly translated ODE sampling theory into PyTorch code and designed multi-dimensional controlled experiments across D=2, 8, and 32. Combined with TEM-8 English fluency for reading primary technical docs effortlessly, this MVP-driven learning habit lets me ramp up rapidly on hospital workflows and new AI tools.'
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
      zh: '选择医院信息中心是我结合自己过往所有经历深思熟虑后的选择，绝不是临时起意。之前在**建行北京分行**做客户经理的两年，我一方面体会到服务真实公众、赢得他人信任的踏实成就感，另一方面在参与**跨行支付金融系统测试验收**时发现，自己非常热爱用技术手段把复杂的公共服务流程变得更稳、更顺畅——这也是我下定决心去澳大利亚国立大学攻读计算机硕士的原因。学成并在**北京智源人工智能研究院**实习后，我看到医疗正是当下人工智能与工程化最能产生社会温度的领域：在医院，把一次查询提速或把一个私有化 AI 质控/问答验证做好，就能实实在在帮临床医生减负、让患者少排队少等待。同时，我过往积累的“技术工程 + 强合规系统测试 + 一线沟通服务 + 专八英语”恰好在医院信息中心能全部发挥出来。我的三年规划很务实：第一年沉下心吃透医院核心系统（HIS/EMR/CDR）和提数运维规范，做零失误的靠谱执行者；第二年结合临床真实痛点，独立推进 1-2 个高质量数据工具或基于私有化向量检索/开源模型的 AI 验证落地试点；第三年成长为既懂临床业务、又能做技术把关与跨部门协作的复合骨干。',
      en: 'Choosing a hospital information center connects every chapter of my journey deliberately. During two years at **CCB Beijing Branch**, I loved serving everyday people directly—and while participating in **cross-bank payment system UAT**, I realized my true passion lies in using technology to make high-trust public services faster and safer. That conviction drove me to pursue my Master of Computing at **ANU** and intern at **BAAI**. Today, healthcare is where engineering and responsible AI create the most meaningful human impact: speeding up a core workflow or validating an on-premise AI tool directly gives doctors time back and improves patient care. Moreover, a hospital IT center uniquely unites all four of my strengths—coding/AI validation, regulated system UAT, frontline service communication, and TEM-8 English. Over three years, I plan to master core HIS/EMR/CDR operations with zero-error reliability in Year 1, lead 1–2 practical data tooling or on-prem AI pilots in Year 2, and grow into a trusted hybrid Healthcare IT & AI backbone engineer in Year 3.'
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
      zh: '我不仅完全认同医院信息中心的“服务属性”，而且恰恰有两年真实的一线服务历练做底气。之前在**建行北京分行**做客户经理，我每天都要面对海量客户查询与高要求业务服务，开立过千余户个人养老金账户，也处理过各种突发咨询，养成了换位思考、耐心响应、把别人急事当自己事的职业习惯；而在**智源研究院**实习时，我也是主动开发网页内容监控系统来保障整个部门的日常运行效率。来到医院信息中心，临床一线面对的是生命健康，做好运维支撑、提数服务和值班保障就是守住医疗安全生命线。同时，我也深知一线工单是最好的“需求雷达”——只有贴近医生护士真实痛点，后面做的 AI 应用验证才不会脱离临床；而日常重复出现的支持需求，我也会用工程师思维逐步沉淀成自动化脚本、监控告警和清晰文档，帮临床和团队双向减负。',
      en: 'I genuinely embrace the service mindset of hospital IT—and I have two years of real frontline service behind me to prove it. As a relationship manager at **CCB Beijing Branch**, I handled daily client inquiries, opened over 1,000 personal pension accounts, and learned to stay patient, empathetic, and accountable under pressure; later at **BAAI**, I proactively built a web monitoring tool to keep departmental operations running smoothly. In a hospital, frontline doctors and nurses protect lives, so reliable support, reporting, and on-call coverage are mission-critical. Even better, frontline tickets are the best radar for genuine clinical pain points—ensuring our AI PoCs solve real problems—while I apply engineering automation to turn recurring support toil into reusable scripts and monitors.'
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
      zh: '以前在银行面对普通客户讲解复杂的金融与养老金政策时，我练就了一个习惯：绝不甩专业术语，而是用对方最熟悉的生活或专业逻辑打比方。跟忙碌的临床科主任沟通，我绝不提“概率分布、Token、Embedding”，而是这样说：“主任，您可以把这个 AI 助手看作一位查资料极快、不知疲倦的**初级规培医生**，或者像检验科的**初筛指标**——它能帮科室把 80% 翻医保政策、整理病历摘要草稿、核对漏项的重复活先干完，但就像初筛也有假阳性一样，AI 无法保证 100% 零失误，也绝不会替医生做诊疗拍板。所以我们加了三道保险：硬规则靠确定性代码拦截、AI 每条建议旁边直接高亮原始指南或病历出处方便医生 3 秒核对、最终签字权 100% 归医生。我们可以先挑贵科最烦琐的一小块文书工作试跑两周，真省时间再推进，添麻烦我们立刻收回改进。”这样坦诚、懂边界又帮科室控风险，主任自然愿意支持试点。',
      en: 'Two years explaining complex financial and pension rules clearly to everyday banking clients taught me to drop jargon and speak in the listener’s own mental model. With a busy clinical chief, I avoid words like tokens or embeddings and use a clinical analogy: "Director, think of this AI like a tireless junior resident or an initial lab screening assay—it handles 80% of repetitive policy lookup and first-draft paperwork, but just like any screening test, it isn’t 100% infallible and will never replace physician judgment. That’s why we build three safeguards: hard rules stay in deterministic code, every AI suggestion displays the highlighted source excerpt for a 3-second check, and final sign-off stays 100% with the doctor. Let’s try a small 2-week pilot on one repetitive paperwork task—if it saves time we expand, and if it adds friction we pull it immediately." Honesty plus low-risk piloting earns real clinical trust.'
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
      zh: '各位面试官好，我是孙扬，目前就读于澳大利亚国立大学计算机硕士，人工智能与软件工程方向，非常荣幸参加贵院信息中心工程师岗位的面试。我的履历可以概括为三个标签：**Java + SQL 扎实的工程与 AI 验证能力、强合规系统验收与一线服务底色，以及出色的跨部门和双语沟通力**。\n首先，在编程、数据与 AI 应用验证方面，我最顺手的工程主力是 **Java 和 SQL**（在 UniSocial-Secure 和 GenericLink-Java 中独立落地了 DAO 分层、AVL 树、敏感词与变体字符审查、复杂 CSV 解析，并将 `removeAll` 优化到 `O(N)` 实现 JUnit 5 100% 分支覆盖），同时能熟练运用 **PostgreSQL/pgvector 与 Python AI 生态**开展应用验证：在 Stuverse 中主导多实体建模、JWT 鉴权与向量相似度检索并容器化部署；在 NanoGPT 和 Flow Matching 实验中系统完成了数据配比、定量评估与高维稳定性误差分析；在智源研究院实习期间还落地了部门网页内容监控系统并参与 FlagOS 等国家级项目跨部门对接。\n其次，读研前我在中国建设银行北京分行工作两年，既做过高频一线客户服务（开立个人养老金账户千余户），也深度参与了跨行支付金融系统的流程梳理、分阶段测试验收与上线问题跟进，非常理解 7×24 强监管核心系统的零容错底线。\n此外我本科是英语专业、持有专八证书，在智源负责过非洲联盟外籍专家的英文接待，能无障碍跟进前沿英文 AI 框架与国际医疗标准。备考期间我已系统学习了 HIS/EMR/CDR 架构和患者隐私脱敏红线，期待加入贵院踏实做好核心支撑与 AI 务实验证。谢谢各位老师！',
      en: '[Personalized Chinese Self-Intro for Sun Yang — Java & SQL primary + Python AI PoC!] Highlights ANU Master of Computing, Java engineering rigor (DAO/AVL/O(N)/100% JUnit coverage), PostgreSQL/pgvector & PyTorch PoC validation, BAAI internship, CCB cross-bank payment UAT & client service, and TEM-8 English.'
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
      zh: '（为你的英语专八 + Java 主力背景定制的自然英文稿，语速适中约 95 秒）\nGood morning/afternoon, panel members. My name is Sun Yang, and I am pursuing a Master of Computing at the Australian National University, focusing on AI and Software Engineering. It is a great honor to interview for the Hospital Information Center Engineer role.\nWhat makes my background a strong fit is uniting solid engineering discipline, pragmatic AI validation, and real-world frontline service. My primary engineering languages are Java and SQL—evidenced by solo projects featuring DAO layering, complex CSV parsing, O(N) algorithm optimization, and 100% JUnit 5 branch coverage—which align closely with hospital enterprise backends. For AI proofs-of-concept and rapid prototyping, I work with the Python ecosystem, PostgreSQL with pgvector, Docker, and PyTorch: leading relational modeling, JWT auth, and `sentence-transformers` vector retrieval in Stuverse, and running controlled benchmarking and error analysis in NanoGPT and Flow Matching. During my BAAI internship, I also shipped an internal web monitoring system and coordinated cross-department national AI initiatives like FlagOS.\nBefore my master’s degree, I worked two years at China Construction Bank Beijing Branch, serving frontline clients and supporting workflow mapping and UAT for a cross-bank payment system. That instilled deep respect for 24/7 regulated systems and patient communication. Combined with TEM-8 English, I am eager to support frontline clinicians reliably and validate safe on-premise AI solutions here. Thank you!',
      en: 'Good morning/afternoon, panel members. My name is Sun Yang, and I am pursuing a Master of Computing at the Australian National University, focusing on AI and Software Engineering. It is a great honor to interview for the Hospital Information Center Engineer role.\n\nWhat makes my background a strong fit is uniting solid engineering discipline, pragmatic AI validation, and real-world frontline service. My primary engineering languages are Java and SQL—evidenced by solo projects featuring DAO layering, complex CSV parsing, O(N) algorithm optimization, and 100% JUnit 5 branch coverage—which align closely with hospital enterprise backends. For AI proofs-of-concept and rapid prototyping, I work with the Python ecosystem, PostgreSQL with pgvector, Docker, and PyTorch: leading relational modeling, JWT auth, and `sentence-transformers` vector retrieval in Stuverse, and running controlled benchmarking and error analysis in NanoGPT and Flow Matching. During my BAAI internship, I also shipped an internal web monitoring system and coordinated cross-department national AI initiatives like FlagOS.\n\nBefore my master’s degree, I worked two years at China Construction Bank Beijing Branch, serving frontline clients and supporting workflow mapping and UAT for a cross-bank payment system. That instilled deep respect for 24/7 regulated systems and patient communication. Combined with TEM-8 English, I am eager to support frontline clinicians reliably and validate safe on-premise AI solutions here. Thank you!'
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
      zh: '（贴合你 Stuverse + NanoGPT/Flow Matching 简历项目的地道英文示范）\nSure. I would highlight two complementary projects from my master’s studies. First, in **Stuverse**, a full-stack cross-campus platform I built with FastAPI, PostgreSQL, SQLAlchemy, and Docker, I integrated `sentence-transformers` embeddings with `pgvector` for semantic similarity retrieval, secured by JWT authentication, password hashing, and container health checks. Second, in my **NanoGPT and Flow Matching** PyTorch projects, I practiced rigorous validation—cleaning and mixing multi-source datasets, evaluating loss and perplexity, diagnosing repetition and narrative drift, and comparing `x-prediction` versus `v-prediction` across D=2, 8, and 32 dimensions to verify stability.\nIf adapting my Stuverse retrieval architecture for a real hospital RAG PoC, I would add four healthcare-grade upgrades: first, enforce 100% on-premise intranet hosting via Docker with a local LLM (Ollama/vLLM) so zero patient data leaves the hospital; second, add PostgreSQL full-text keyword search plus a reranker alongside `pgvector` for exact medical/insurance codes; third, attach document version and effective-date metadata plus a pre-pipeline PHI de-identification scrubber; and fourth, benchmark faithfulness and abstention on a clinician-reviewed eval set with highlighted citations for human-in-the-loop verification.',
      en: 'Sure. I would highlight two complementary projects from my master’s studies. First, in **Stuverse**, a full-stack cross-campus platform I built with FastAPI, PostgreSQL, SQLAlchemy, and Docker, I integrated `sentence-transformers` embeddings with `pgvector` for semantic similarity retrieval, secured by JWT authentication, password hashing, and container health checks. Second, in my **NanoGPT and Flow Matching** PyTorch projects, I practiced rigorous validation—cleaning and mixing multi-source datasets, evaluating loss and perplexity, diagnosing repetition and narrative drift, and comparing `x-prediction` versus `v-prediction` across D=2, 8, and 32 dimensions to verify stability.\n\nIf adapting my Stuverse retrieval architecture for a real hospital RAG PoC, I would add four healthcare-grade upgrades: first, enforce 100% on-premise intranet hosting via Docker with a local LLM (Ollama/vLLM) so zero patient data leaves the hospital; second, add PostgreSQL full-text keyword search plus a reranker alongside `pgvector` for exact medical/insurance codes; third, attach document version and effective-date metadata plus a pre-pipeline PHI de-identification scrubber; and fourth, benchmark faithfulness and abstention on a clinician-reviewed eval set with highlighted citations for human-in-the-loop verification.'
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
      zh: '（结合你建行客户经理 + 智源跨部门/国际沟通背景的英文表达）\nHealthcare IT brings together everything I care about most. Having worked two years on the frontline at China Construction Bank—where I served everyday clients and helped test and validate a cross-bank payment system—I discovered how rewarding it is to combine public service with reliable engineering. After completing my computing master’s at ANU and interning at BAAI, I want to apply my software and AI validation skills where the impact is tangible and human-centered: helping clinicians work more smoothly and keeping patient services dependable.\nWhen communicating technical trade-offs to doctors or nurses, my banking and cross-department experience at BAAI taught me three habits: listen to their clinical workflow before proposing any tool; translate technical concepts into outcomes they care about—patient safety, time saved, and fewer clicks—using clear analogies rather than jargon; and stay honest about system limits while offering small, low-risk pilots so we refine solutions together.',
      en: 'Healthcare IT brings together everything I care about most. Having worked two years on the frontline at China Construction Bank—where I served everyday clients and helped test and validate a cross-bank payment system—I discovered how rewarding it is to combine public service with reliable engineering. After completing my computing master’s at ANU and interning at BAAI, I want to apply my software and AI validation skills where the impact is tangible and human-centered: helping clinicians work more smoothly and keeping patient services dependable.\n\nWhen communicating technical trade-offs to doctors or nurses, my banking and cross-department experience at BAAI taught me three habits: listen to their clinical workflow before proposing any tool; translate technical concepts into outcomes they care about—patient safety, time saved, and fewer clicks—using clear analogies rather than jargon; and stay honest about system limits while offering small, low-risk pilots so we refine solutions together.'
    },
    followUps: [
      { zh: '[English] Do you have any questions for our interview panel?', en: 'Do you have any questions for our interview panel?' }
    ],
    pitfalls: {
      zh: '别忘了提前准备 2 个高情商反问面试官的问题（例如：“贵院信息中心今年在 AI 应用验证或智慧医院建设方面，最希望新人先帮团队攻克哪类场景？”）。',
      en: 'Always prepare 2 thoughtful questions for the panel—e.g., asking which AI validation or clinical workflow bottlenecks a new engineer could help tackle first.'
    }
  },

  // ================= TRACK 7: RESUME & PROJECT DEEP-DIVE (Personalized to Sun Yang) =================
  {
    id: 'q31',
    track: 'resume_deep',
    req: 'req3',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '【跨界履历必考】你本科是英语，在建行北京分行做了两年客户经理，后来去澳大利亚国立大学读计算机硕士，现在又应聘医院信息中心——这段跨界轨迹背后是什么逻辑？我们怎么确定你不会干一年又转行？',
      en: '[Resume Must-Ask] You studied English, worked 2 years at CCB, switched to an ANU Master of Computing, and now apply to a Hospital IT Center. What connects this path, and why should we trust your long-term commitment?'
    },
    intent: {
      zh: '面试官拿到你的简历 100% 会问的第 1 道深挖题！考官不是排斥跨专业，而是担心你“职业定位飘忽不定”或“基础不牢”；答好了反而瞬间变身全场最立体的复合型人选。',
      en: 'Virtually guaranteed to be asked the moment the panel sees your resume! They want to see an intentional, coherent progression—not aimless career-hopping.'
    },
    framework: [
      { zh: '把三段经历串成一条清晰主线，而非碎片拼接：“公共服务与沟通底色（英语+建行一线）→ 发现技术赋能系统的热爱（建行跨行支付测试验收）→ 系统补齐硬核工科与 AI 能力（ANU 计算机硕士 + 智源实习）”', en: 'Unify all three chapters into one intentional arc: service & communication foundation (English + CCB) → sparked passion for mission-critical systems (cross-bank payment UAT) → rigorous engineering & AI mastery (ANU + BAAI)' },
      { zh: '直面“稳定性”疑虑：强调每一次跨越都是围绕“用技术服务大型民生机构”做能力叠加，而医院信息中心正是让英语、一线服务、合规系统测试与编程/AI 验证四项能力同时落地的终点站', en: 'Address retention directly: every step stacked skills toward serving vital public institutions—a hospital IT center uniquely unites all four strengths' },
      { zh: '用硬成果打消“跨专业技术不够深”的担忧：随口点出 Stuverse 全栈+pgvector、NanoGPT/Flow Matching、Java 单链表 O(N) 优化与 JUnit 100% 覆盖', en: 'Neutralize any tech-depth doubts with concrete proof: Stuverse (FastAPI/pgvector), NanoGPT/Flow Matching, and O(N) Java algorithms with 100% JUnit coverage' }
    ],
    answer: {
      zh: '各位老师，乍一看我的经历像跨了几个行业，但其实贯穿始终只有一条非常清晰的主线——**“用扎实的技术与沟通，服务高信任度的公共民生场景”**。本科读英语、拿专八，练的是信息理解与跨文化表达；毕业进建行北京分行做了两年客户经理，一方面让我彻底体会到服务真实公众的价值，另一方面在深度参与**跨行支付金融系统项目**的流程梳理、测试验收和上线跟进时，我发现相比单纯做金融销售，我更着迷于把支撑千万人运转的底层信息系统打磨得更稳、更顺畅。所以我非常坚定地辞职去澳大利亚国立大学系统攻读计算机硕士，并在北京智源人工智能研究院实习，用高强度项目（像 Stuverse 全栈与 pgvector 向量检索、NanoGPT 与 Flow Matching 实验、智源网页监控系统以及 JUnit 100% 覆盖的 Java 底层代码）把工程和 AI 验证功底补得非常扎实。现在应聘医院信息中心绝不是一时兴起，而是我过去所有积累的“完美交汇点”——这里既需要计算机与 AI 验证的硬实力，也极度看重强合规系统意识、一线临床服务心态和跨部门沟通力。我投入两年时间完成转型，就是为了找一个值得深耕五年、十年的专业领域扎根下去。',
      en: 'At first glance my path spans several domains, yet one clear thread connects every step: **using reliable technology and clear communication to serve high-trust public institutions.** My English degree (TEM-8) sharpened communication; two years at CCB Beijing Branch taught me frontline service—and while participating in testing, workflow mapping, and UAT for a **cross-bank payment system**, I realized my real passion was engineering reliable infrastructure rather than retail sales. That led me to deliberately pursue a Master of Computing at ANU and intern at BAAI, building real technical depth through Stuverse (`FastAPI + PostgreSQL/pgvector`), PyTorch generative experiments (`NanoGPT` & `Flow Matching`), BAAI’s web monitoring system, and 100%-tested Java libraries. Applying to a hospital information center is not a whim—it is the exact intersection where my coding/AI validation, regulated-system UAT mindset, frontline empathy, and bilingual communication all pay off. I invested two years in this transition precisely to build a long-term career here.'
    },
    followUps: [
      { zh: '你放弃银行稳定工作出国读计算机，家人支持吗？如果医院前期工作偏琐碎运维，你会有心理落差吗？', en: 'Did your family support leaving a stable bank job for computing? Will routine hospital IT support feel underwhelming?' }
    ],
    pitfalls: {
      zh: '忌吐槽建行销售业绩压力大才逃跑读研（显得抗压差或逃避现实）；要把转型讲成“在跨行支付系统验收中发现热爱技术赋能，主动升级能力”。',
      en: 'Never frame leaving the bank as "escaping sales stress"—frame it as discovering your love for mission-critical system engineering during payment UAT.'
    }
  },
  {
    id: 'q32',
    track: 'resume_deep',
    req: 'req2',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 150,
    title: {
      zh: '【Stuverse 项目深挖】你在 Stuverse 里用 FastAPI + PostgreSQL/pgvector + sentence-transformers 做了向量检索推荐。请讲清检索链路细节；如果把这套架构搬到医院做「医保政策/诊疗指南 RAG」，需要做哪些关键改造？',
      en: '[Stuverse Deep-Dive] In Stuverse, you built semantic retrieval with FastAPI, PostgreSQL pgvector, and sentence-transformers. Explain the pipeline, and detail what must change to adapt it for a hospital RAG PoC.'
    },
    intent: {
      zh: '技术官最喜欢问的“简历项目迁移题”！同时检验 Stuverse 是不是你自己亲手写的（能不能说出向量维度、索引、余弦相似度细节）以及你的医疗场景改造思维。',
      en: 'Verifies genuine ownership of Stuverse (embeddings, distance metrics, pgvector indexing) AND your ability to adapt it to hospital RAG requirements.'
    },
    framework: [
      { zh: '讲清 Stuverse 原始链路：抽取用户兴趣/技能/背景文本 → `sentence-transformers` 生成定长 Embedding → 存入 PostgreSQL `pgvector` 列 → 查询时算余弦相似度（Cosine Distance）做 Top-K 召回并通过 FastAPI 返回', en: 'Explain Stuverse pipeline: user profile text → `sentence-transformers` embedding → PostgreSQL `pgvector` column → cosine-similarity Top-K query exposed via FastAPI' },
      { zh: '点出这套架构对医院的天然优势：医院最怕引入一堆复杂分布式中间件（运维成本高）；`PostgreSQL + pgvector` 一套关系库同时搞定业务元数据、权限过滤与向量检索，私有化部署和维护极其轻量', en: 'Highlight hospital fit: `PostgreSQL + pgvector` avoids heavy standalone vector-DB ops overhead by unifying relational metadata, RBAC filtering, and vector search' },
      { zh: '提出 4 项医疗级核心改造：① 中文医疗领域 Embedding + PostgreSQL 全文检索（BM25/FTS）混合召回 + Rerank（解决精确 ICD/医保编码漏检）；② 元数据强过滤（文档版本号、生效日期、作废标记）；③ 接入内网本地 LLM（Ollama/vLLM）+ 强制原文条款引用与无依据拒答；④ 前置 PHI 脱敏网关与 80-100 题临床评测集验证', en: '4 hospital upgrades: (1) Chinese/medical embeddings + Postgres FTS/BM25 hybrid search + reranker; (2) version/effective-date metadata filtering; (3) on-prem LLM (Ollama/vLLM) with mandatory citations & abstention; (4) PHI scrubbing + curated eval suite' }
    ],
    answer: {
      zh: '在 **Stuverse** 中，我的向量检索链路是这样落地的：先将用户的技能、兴趣标签和背景文本拼接规范化，使用 `sentence-transformers` 编码成稠密向量写入 PostgreSQL 的 `pgvector` 字段，同时建立向量索引（如 HNSW/IVFFlat）；查询时把目标用户画像同样编码，用 SQL 层的余弦距离运算符（`<=>`）结合关系表里的屏蔽/黑名单条件做过滤后返回 Top-K 相似用户，再由 FastAPI 封装成 REST 接口。我特别喜欢这套架构的一点是，它非常适合直接迁移到医院做私有化知识库 RAG——因为医院信息中心运维资源宝贵，用 PostgreSQL 一库通吃“业务权限表 + 元数据 + 向量检索”比额外维护一套独立分布式向量集群轻得多。不过真正搬到医院医保/指南问答验证，我必须补四项关键改造：第一，换用中文/医学表现更好的开源 Embedding，并利用 PostgreSQL 全文检索或 BM25 做“关键词 + 向量混合检索 + Rerank”，防止医保精确编码或药名被纯向量漏检；第二，在 Postgres 元数据表里强校验文档版本号与生效日期，先 SQL 过滤掉作废政策再做向量检索；第三，后端接入院内本地部署的开源大模型（Ollama/vLLM），Prompt 强约束逐句标注条款出处、证据不足直接拒答；第四，补齐患者隐私脱敏与包含无答案陷阱题的评测集，用数据证明幻觉率达标再进科室试点。',
      en: 'In **Stuverse**, I normalized each user’s skills, interests, and background text, encoded them via `sentence-transformers` into PostgreSQL `pgvector` columns with vector indexing (HNSW/IVFFlat), and queried Top-K neighbors via cosine distance (`<=>`) combined directly with relational filters (such as blocked users) behind FastAPI endpoints. This unified relational + vector architecture is actually a huge win for hospitals—avoiding separate vector-database operational overhead. To adapt it for a hospital insurance/guideline RAG PoC, I would make four critical upgrades: (1) swap to strong Chinese/biomedical embeddings and add hybrid search (Postgres full-text/BM25 + `pgvector` + reranker) so exact ICD or policy codes never miss; (2) filter active `version` and `effective_date` via SQL before vector ranking so expired rules never appear; (3) pair with an on-premise LLM (Ollama/vLLM) enforcing clause-level citations and explicit abstention; and (4) add pre-pipeline PHI scrubbing plus an evaluation suite with unanswerable traps before clinical piloting.'
    },
    followUps: [
      { zh: '在 PostgreSQL pgvector 里，先做 SQL `WHERE` 条件过滤再做向量近似检索（Pre-filtering），还是先召回 Top-K 再过滤（Post-filtering）？有什么坑？', en: 'In pgvector, what are the pitfalls of post-filtering vs. pre-filtering when combining SQL `WHERE` clauses with vector search?' },
      { zh: '如果用户修改了自己的资料，你怎么更新 Stuverse 里的向量？同步更新还是异步队列？', en: 'When a user updates their profile in Stuverse, do you recompute the embedding synchronously or asynchronously?' }
    ],
    pitfalls: {
      zh: '忌被追问 pgvector 距离度量（余弦/L2/内积）或索引类型（HNSW/IVFFlat）时答不上来；记住在医院场景一定要强调“SQL 元数据先过滤过期政策和权限”。',
      en: 'Be ready to explain cosine distance vs. L2 and HNSW/IVFFlat indexes, and emphasize SQL metadata filtering for expired policies and access control.'
    }
  },
  {
    id: 'q33',
    track: 'resume_deep',
    req: 'req5',
    freq: 'high',
    difficulty: 'advanced',
    timeSec: 120,
    title: {
      zh: '【Stuverse 安全与容器化】你在 Stuverse 里用了 JWT 鉴权、密码哈希、依赖注入和 Docker Compose + health check。如果部署进医院内网并通过等保 2.0 三级，还差哪些安全加固？',
      en: '[Stuverse Security & Ops] Stuverse uses JWT auth, password hashing, Docker Compose, and health checks. What additional hardening is required to meet hospital intranet & MLPS 2.0 Level 3 standards?'
    },
    intent: {
      zh: '检验你的安全意识是否停留在“校园项目级别”——能否一眼说出医院等保 2.0 三级的升级差距，直接展现工程成熟度！',
      en: 'Tests whether you can elevate a student project’s baseline security up to hospital MLPS 2.0 Level 3 compliance.'
    },
    framework: [
      { zh: '先肯定现有良好习惯：密码加盐哈希（bcrypt/argon2）、JWT + FastAPI 依赖注入鉴权、环境变量隔离密钥、Docker health check，说明基础工程规范过关', en: 'Anchor existing solid habits: salted password hashing, FastAPI dependency-injected JWT auth, env-based secrets, and Docker health checks' },
      { zh: '针对医院等保 2.0 三级的 5 项核心升级：① 对接院内统一认证（SSO/LDAP/CA 电子签名）替代独立注册，叠加基于科室/角色的细粒度 RBAC；② 解决 JWT 登出/吊销短板（短生命周期 Access Token + Refresh Token 黑名单/Redis 强制失效 + 超时锁屏）；③ 全量审计日志（谁、何时、查了哪位患者、导出何字段，日志留存 ≥ 6 个月防篡改）；④ 传输与落盘加密（内网 HTTPS/TLS + 敏感字段加密/脱敏）；⑤ 容器安全加固（内网离线镜像仓库、非 root 运行容器、依赖漏洞扫描、与核心 HIS 隔离部署）', en: '5 MLPS 2.0 upgrades: (1) Hospital SSO/LDAP + dept-level RBAC; (2) Short-lived JWT + server-side revocation & idle timeout; (3) Tamper-evident 6-month audit logs (who accessed which patient); (4) TLS in transit & encryption/masking at rest; (5) Offline air-gapped Docker images, non-root containers, vulnerability scanning' }
    ],
    answer: {
      zh: '在 **Stuverse** 里我已经把基础安全规范做好了——比如密码哈希存储、基于 FastAPI 依赖注入的 JWT 校验、敏感配置走环境变量以及 Docker health check。但如果部署进医院内网并对标等保 2.0 三级，至少还要做五项关键加固：第一，**身份与权限升级**：医院不能让用户自由注册，要对接院内统一单点登录（SSO/LDAP）甚至医师 CA 证书，并把权限细化到“角色 + 科室”的 RBAC，杜绝跨科越权查病历；第二，**会话与令牌安全**：标准无状态 JWT 退出后不易立刻失效，院内必须配极短过期时间 + 服务端黑名单机制 + 诊室电脑无操作自动超时锁屏；第三，**不可抵赖的审计日志**：记录每一次敏感查询与 AI 调用的操作人、IP、时间、涉及患者范围，独立留存至少 6 个月以备等保审计；第四，**全链路加密与脱敏**：强制 HTTPS 传输，数据库敏感字段加密或测试环境全面脱敏；第五，**内网容器运维合规**：医院内网往往物理断外网，Docker 镜像必须走院内私有镜像仓离线打包、容器以非 root 用户运行并做好依赖漏洞扫描与资源限额，确保新服务故障时绝不波及同宿主机核心业务。',
      en: 'In **Stuverse**, I established clean security fundamentals—hashed passwords, FastAPI dependency-injected JWT auth, env-isolated secrets, and container health checks. For a hospital intranet under MLPS 2.0 Level 3, I would add five major hardenings: (1) replace open registration with hospital SSO/LDAP and fine-grained Role + Department RBAC; (2) shorten JWT lifetimes with server-side revocation and automatic workstation idle timeouts; (3) add immutable 6-month audit logs tracking who queried which patient record and when; (4) enforce TLS in transit plus field-level encryption/masking at rest; and (5) build air-gapped offline Docker images running as non-root with vulnerability scans and strict CPU/memory caps so a PoC container can never impact core systems.'
    },
    followUps: [
      { zh: '医院内网不能连公网 Docker Hub，你怎么把 Stuverse 这类 Docker Compose 项目部署到离线内网服务器上？', en: 'Hospital intranets cannot reach public Docker Hub—how do you deploy a Docker Compose stack onto an air-gapped server?' }
    ],
    pitfalls: {
      zh: '忌回答“我有 JWT 就很安全了”；记住离线打包（`docker save/load` 或内网私有 Registry）和审计日志留存是医院实操高频考点！',
      en: 'Never claim "JWT alone is secure enough"—remember offline image packaging (`docker save/load` or private registry) and 6-month audit logs.'
    }
  },
  {
    id: 'q34',
    track: 'resume_deep',
    req: 'req2',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 150,
    title: {
      zh: '【NanoGPT 项目深挖】医院信息中心通常不会从零训练语言模型，那你在 NanoGPT 故事生成项目里做的语料清洗、多数据集混合配比与误差分析，对医院 AI 应用验证到底有什么实际价值？',
      en: '[NanoGPT Deep-Dive] Hospitals rarely pre-train LLMs from scratch. What practical value does your NanoGPT work (corpus mixing, perplexity tracking, error analysis) bring to hospital AI application validation?'
    },
    intent: {
      zh: '极其真实的犀利追问！检验你能否把“学术/课程实验”升华成“医院工程验证能力”，避免被贴上“只会做学术玩具”的标签。',
      en: 'Sharp practical probe testing whether you can translate an academic PyTorch training project into real-world hospital AI validation insight.'
    },
    framework: [
      { zh: '直接正面回应：非常同意医院不需要从零预训练大模型，但这段经历带给我的核心资产是**底层洞察 + 数据驱动验证方法论**，具体体现在三个直接迁移点', en: 'Agree directly: hospitals shouldn’t pre-train from scratch—the real transferable asset is deep model intuition and data-driven validation discipline' },
      { zh: '迁移点 1（数据配比与质量决定上限）：我在混合 ROCStories、TinyStories、WritingPrompts 时直观验证了“数据分布偏差与噪声会直接引发过拟合与重复输出”——迁移到医院就是：做 RAG 知识库清洗或 LoRA 病历微调前，数据去重、格式统一和正负样本均衡比盲目调参重要 10 倍', en: 'Transfer 1 (Data quality drives output): mixing ROCStories/TinyStories/WritingPrompts proved how corpus imbalance causes overfitting & repetition—directly guiding hospital RAG corpus governance and LoRA data curation' },
      { zh: '迁移点 2（超越单一指标的误差分析 Error Analysis）：我发现只看 Loss/Perplexity 下降不够，必须人工抽检生成样本，才会发现“重复生成、叙事不一致、逻辑衔接弱”等隐蔽缺陷——迁移到医院就是：绝不轻信厂商 PPT 上的单一准确率，必建临床坏例库（Bad Case Taxonomy）逐类排查幻觉与漏诊', en: 'Transfer 2 (Beyond single metrics): low PPL still hid repetition and narrative inconsistency until sample error analysis exposed them—just like hospital PoCs require clinical bad-case taxonomies beyond offline accuracy' },
      { zh: '迁移点 3（懂底层推理与采样控制）：亲手跑过 `train.bin/val.bin` 和解码采样，让我在排查医院开源模型复读机、长文本退化或显存溢出时能快速定位参数与上下文根因', en: 'Transfer 3 (Under-the-hood debugging): hands-on training/decoding experience helps diagnose repetition loops, context degradation, and VRAM bottlenecks when serving local LLMs' }
    ],
    answer: {
      zh: '非常赞同，医院信息中心的核心任务是“安全落地和验证应用”，绝不应该盲目从零预训练大模型。但 **NanoGPT** 这段底层实践恰恰给了我三个“只靠调 API 很难具备”的实战优势：第一是**对数据质量与配比的敬畏**——当我把 ROCStories、TinyStories 和 WritingPrompts 按不同比例混训时，亲眼看到数据分布一偏或清洗不彻底，模型就会立刻出现过拟合和重复循环；放到医院做 RAG 知识库或专科 LoRA 验证时，我第一时间会死磕数据清洗、去重和样本分布，而不是盲目怪模型不够大。第二是**不迷信单一指标的误差分析习惯**——实验中我发现即使验证集 Loss 和 Perplexity 看着在降，人工抽查生成样本依然能揪出叙事前后矛盾、逻辑断层和复读问题；这完全对应医疗 AI 验证的痛点——如果只听厂商报一个“综合准确率 95%”就上线非常危险，必须像这样拆解错误类型（幻觉、漏检、过时条款、逻辑冲突）逐项验实。第三是**底层排障能力**——因为懂 Token 化、上下文窗口和解码采样原理，以后医院私有化部署开源模型出现输出乱码、重复死循环或长病历截断时，我能快速定位并调优。',
      en: 'I completely agree—hospitals should validate and deploy practical applications, not pre-train LLMs from scratch. Yet building **NanoGPT** hands-on gave me three strengths that pure API users often lack. First, **respect for data quality and balance**: mixing ROCStories, TinyStories, and WritingPrompts showed immediately how skewed or noisy data triggers overfitting and repetition—teaching me to scrutinize corpus cleanliness first in hospital RAG or LoRA pilots. Second, **disciplined error analysis beyond headline metrics**: even when Loss and Perplexity dropped, inspecting generated samples revealed repetition and logical inconsistencies. In a hospital, that prevents trusting a vendor’s flashy "95% accuracy" slide without auditing specific failure modes like hallucinations or stale policy citations. Third, **under-the-hood debugging**: knowing tokenization, context windows, and sampling mechanics lets me troubleshoot repetition loops, truncation, or latency issues on local hospital LLMs quickly.'
    },
    followUps: [
      { zh: '在 NanoGPT 实验里，遇到“重复生成”或“过拟合”时，你具体试过哪些手段去缓解？', en: 'When you observed repetition or overfitting in NanoGPT, what specific interventions did you test to mitigate them?' }
    ],
    pitfalls: {
      zh: '忌陷入纯公式或过度炫耀“我会预训练 GPT”；始终把底层实验拉回到“怎么帮医院科学验真伪、控幻觉、省预算”。',
      en: 'Do not get lost in textbook theory—always connect low-level training insights back to rigorous hospital PoC evaluation and vendor vetting.'
    }
  },
  {
    id: 'q35',
    track: 'resume_deep',
    req: 'req2',
    freq: 'high',
    difficulty: 'advanced',
    timeSec: 120,
    title: {
      zh: '【Flow Matching 对比实验】你在 Flow Matching 项目中比较了 x-prediction / v-prediction 与不同 loss 在 D=2、8、32 维下的稳定性。请用非专业人员也能听懂的话讲讲你的结论，并说说这种验证方法怎么用到医院 AI 选型？',
      en: '[Flow Matching Benchmark] You compared x-prediction vs. v-prediction and loss choices across D=2, 8, and 32. Explain your finding simply, and explain how this benchmarking mindset applies to hospital AI selection.'
    },
    intent: {
      zh: '一石二鸟：同时考你“深奥技术说人话（JD Req 3）”和“严谨控制变量评估多个候选 AI 方案（JD Req 2）”。',
      en: 'Tests two skills at once: explaining complex math plainly (Req 3) and applying controlled benchmarking to compare hospital AI options (Req 2).'
    },
    framework: [
      { zh: '一句话通俗解释结论（说人话！）：在二维简单平面里两种预测方式看起来差不多，但当问题维度升到 32 维变复杂时，直接预测目标终点（`x-prediction`）比预测每一步速度方向（`v-prediction`）误差累积更小、稳定性明显更好', en: 'Plain-language takeaway: in simple 2D space both parameterizations looked similar, but as complexity scaled to 32D, predicting the target directly (`x-prediction`) resisted error drift far better than predicting step-by-step velocity (`v-prediction`)' },
      { zh: '提炼“医院 AI 选型验证的黄金启示”：① **小规模玩具测试通过 ≠ 真实高复杂场景稳定**（就像 2D 跑得通但 32D 崩了，医院 AI 也必须用复杂多病种长病历做压力测试，不能只测 5 条简单样例）；② **控制变量矩阵评测**（固定同一套评测集，横向对比模型/框架/量化组合，用可视化与定量曲线拍板，拒绝拍脑袋选型）', en: 'Hospital PoC lessons: (1) Simple demo success does not guarantee complex real-world stability—always stress-test on messy multi-morbidity notes, not 5 toy prompts; (2) Use controlled comparison matrices on one fixed eval set to make objective selection decisions' }
    ],
    answer: {
      zh: '用通俗的话来讲，Flow Matching 可以想象成把一团随机噪声一步步“搬运”成目标分布：其中 `v-prediction` 相当于预测每一步的移动速度方向，而 `x-prediction` 相当于直接瞄准最终目的地。我的对比实验发现，在简单的二维场景（D=2）里，两种方案表现都很不错、肉眼看不出太大差别；但把空间维度拉高到 D=8 甚至 D=32 后，`v-prediction` 的误差随着维度扩展更容易发散，而 `x-prediction` 依然保持稳定收敛。这段实验带给我用在医院 AI 选型里最宝贵的两个工程原则：第一，**永远不要因为“简单样例跑得漂亮”就草率上线**——就像 2 维表现好不代表 32 维不翻车，医院引入任何 AI 框架或厂商方案，都必须拿真实的复杂长病历、罕见病缩写、高并发边界场景去压测；第二，**坚持控制变量矩阵对比**——固定同一套脱敏临床评测集，把不同候选模型、不同检索策略或不同量化精度放在同一张定量对比表里横向打分，用客观证据帮医院选出最稳妥、性价比最高的方案。',
      en: 'In plain terms, Flow Matching gradually transports random noise into a target distribution: `v-prediction` predicts step-by-step velocity, whereas `x-prediction` aims directly at the target endpoint. My controlled experiments showed that in simple 2D space both worked nicely, yet as dimensionality scaled to D=8 and D=32, `v-prediction` degraded while `x-prediction` stayed much more stable. That directly informs two rules I bring to hospital AI validation: first, **never trust a clean toy demo**—just as 2D success hid 32D instability, a hospital AI PoC must be stress-tested on messy long clinical notes, abbreviations, and edge cases before piloting; second, **evaluate via controlled comparison matrices**—benchmarking candidate models, retrieval pipelines, or quantization levels on the exact same de-identified clinical eval set so leadership makes objective, evidence-backed decisions.'
    },
    followUps: [
      { zh: '如果医院同时有两家 AI 厂商来演示病历质控产品，两家演示 PPT 都说自己准确率 95%，你会怎么设计一场公平的“院内盲测选型验证”？', en: 'If two AI vendors both demo EMR QC tools claiming 95% accuracy, how would you design a fair blind head-to-head benchmark inside the hospital?' }
    ],
    pitfalls: {
      zh: '忌满嘴“流形假设、微分方程向量场”把非算法面试官讲懵；用“瞄准终点 vs 预测每步速度”的比喻清晰易懂又能体现真懂。',
      en: 'Avoid drowning non-ML interviewers in ODE/manifold math—use a clear intuitive analogy then pivot swiftly to hospital benchmarking discipline.'
    }
  },
  {
    id: 'q36',
    track: 'resume_deep',
    req: 'req3',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '【智源 BAAI 实习深挖】你在北京智源人工智能研究院开发了「网页内容监控系统」，还参与了 FlagOS 等国家级项目的跨部门对接。讲讲监控系统的具体设计与难点，以及在科研院所跨部门协作的收获？',
      en: '[BAAI Internship Deep-Dive] At BAAI, you built a web content monitoring system and coordinated across departments on national projects like FlagOS. Walk through the tool’s design and what you learned about cross-team execution.'
    },
    intent: {
      zh: '验证唯一一段 AI 顶级机构实习的含金量！医院非常看重“能在大型体制/科研机构里既写得出实用小工具、又搞得定跨部门推进”的复合新人。',
      en: 'Validates the depth of your BAAI internship—hospitals love engineers who can both ship practical internal tools and coordinate smoothly across institutional departments.'
    },
    framework: [
      { zh: '技术落地（网页内容监控系统）：交代业务痛点（人工反复盯多个外部/行业动态页面效率低、易漏重要更新）→ 技术实现（定时采集、页面结构变更/哈希去重比对、关键词/价值过滤、自动推送通知、异常处理与日志）→ 实际价值（减少人工重复刷网页，确保部门及时获取关键信息）', en: 'Tech delivery (Web Monitoring System): pain point (manual checking was slow & error-prone) → implementation (scheduled fetching, diff/dedup detection, relevance filtering, automated push notifications, error resilience) → impact (saved manual effort & protected team efficiency)' },
      { zh: '跨部门推进（FlagOS / 国家技术创新中心 / 非洲联盟项目）：讲清如何做“节点清单化、信息精准同步、提前暴露阻塞点、把技术与行政/外事口径对齐”', en: 'Cross-department coordination (FlagOS / National Innovation Center / African Union): structured milestone tracking, clear stakeholder handoffs, surfacing blockers early, aligning technical & administrative expectations' },
      { zh: '主动迁移到医院信息中心：医院同样是典型“科研+临床+职能多部门并存”的大型机构，这种“内部提效开发 + 跨部门稳妥落地”的双重能力能直接复用', en: 'Bridge to hospital IT: hospitals similarly unite clinical, research, and administrative departments—both internal tool-building and structured coordination transfer seamlessly' }
    ],
    answer: {
      zh: '在智源实习虽然时间紧凑，但对我特别有实战价值，正好锻炼了“写实用工具”和“大机构跨部门落地”两项能力。技术上，部门原本需要人工定期去查很多外部和行业网页，耗时又容易漏掉重要动态，我开发了「网页内容监控系统」：通过定时采集目标页面、提取核心正文并做内容哈希/差异比对来识别真正的新增变更（避免每次重复推送垃圾告警），再结合关键词规则筛选高价值信息自动推送，同时加上了请求超时重试和页面结构异常日志，确保系统稳健运行、切实减轻团队盯盘负担。在项目协作上，参与 **FlagOS** 和**人工智能前沿交叉国家技术创新中心建设**这类国家级项目，以及与**非洲联盟外籍专家**的英文书信接待对接，让我学会了在多部门复杂环境中推进事情的章法：把模糊目标拆成明确时间节点和责任人、沟通前把背景和需拍板事项写进一页清晰纪要、提前预判衔接风险而不是等出岔子再补救。大型医院信息中心同样需要一边做技术开发支撑、一边对接医务、护理、医保、科研和外部厂商，我在智源练就的这套工作方法可以直接拿来用。',
      en: 'My BAAI internship sharpened two skills hospitals value deeply: shipping practical internal tools and driving multi-department institutional execution. Technically, teammates previously checked external sites manually, wasting time and risking missed updates. I built a web content monitoring system that ran scheduled fetches, extracted core text, performed content-hash diffing to avoid duplicate alert fatigue, filtered high-value updates for automated pushing, and logged network/parsing anomalies gracefully. On coordination, supporting national initiatives like **FlagOS** and the **National AI Frontier Innovation Center**—plus English correspondence for the **African Union** expert delegation—taught me how to keep complex multi-department initiatives moving: break goals into clear owners and milestones, send crisp written briefs before meetings, and flag blockers early. Those exact habits translate cleanly to coordinating with clinical, nursing, insurance, and research departments in a hospital.'
    },
    followUps: [
      { zh: '如果监控的目标网页突然改版导致解析失败，你的系统怎么发现并快速修复？', en: 'If a monitored webpage suddenly changes its HTML layout and breaks parsing, how does your system detect and recover from it?' },
      { zh: '如果让你把类似的监控思路用到医院里，你觉得医院信息中心最需要监控哪些内容？', en: 'How could you apply a similar monitoring mindset inside a hospital information center?' }
    ],
    pitfalls: {
      zh: '忌夸大在国家级项目中的角色（比如吹成“我主导了 FlagOS”）；坦诚定位自己做好了“跨部门对接落实与内部提效开发”，反而更显诚实靠谱。',
      en: 'Never overstate your role in national initiatives—be honest and specific about supporting cross-department coordination and delivering the monitoring system.'
    }
  },
  {
    id: 'q37',
    track: 'resume_deep',
    req: 'req4',
    freq: 'must',
    difficulty: 'core',
    timeSec: 150,
    title: {
      zh: '【建行经历迁移必考】你在建行北京分行参与了「跨行支付金融系统」的测试验收与业务流程梳理，还做过两年一线客户经理。你觉得银行核心系统经历对医院信息中心有什么实质帮助？',
      en: '[CCB Experience Transfer] At CCB Beijing Branch, you worked on cross-bank payment system UAT/workflow mapping and frontline client service. How does banking experience practically help a Hospital Information Center?'
    },
    intent: {
      zh: '这是你拉开和其他 2027 纯校招生差距的最大杀手锏！答透“银行支付 ↔ 医院 HIS”的高度同构性，会让主任眼前一亮。',
      en: 'Your biggest unfair advantage over typical fresh grads! Articulating the structural parallel between banking payment systems and hospital HIS will impress the IT Director.'
    },
    framework: [
      { zh: '点透银行核心系统与医院 HIS 的 4 大高度共通点：① 7×24 高可用容错极低（支付中断引发投诉，HIS 中断危及医疗安全）；② 强监管强隐私合规（金融合规 ↔ 等保 2.0/患者 PHI）；③ 业务流极其复杂多方联调（跨行清算 ↔ 医院挂号-医保-检验-药房多厂商集成）；④ 严谨的 UAT 验收与灰度上线纪律', en: 'Four deep parallels between Banking & Hospital HIS: (1) 24/7 zero-tolerance reliability; (2) strict regulatory/privacy compliance; (3) multi-party workflows & integrations; (4) disciplined UAT and pre-launch defect tracking' },
      { zh: '突出你实操过的核心环节：站在业务方与研发之间梳理流程图、写/执行分阶段测试用例、记录并闭环跟进上线前缺陷——这正是医院信息中心对接临床科室和 HIS/AI 厂商时最急缺的“业务-技术翻译官”能力', en: 'Highlight your concrete UAT role: bridging business and dev teams—mapping flows, executing staged tests, and tracking pre-launch issues to closure—the exact "clinical-tech translator" hospitals need' },
      { zh: '叠加两年一线服务与人文素养（千余养老金账户 + 影视宣传拍摄）：面对高压诊室和焦急医护时情绪极稳、共情力强、集体荣誉感足', en: 'Layer in frontline service & team spirit: calm under stress, empathetic with clinicians, high institutional pride' }
    ],
    answer: {
      zh: '我觉得建行这两年是我非常宝贵的职场底色，甚至让我比很多纯校招生更懂医院信息中心的真实生态。原因有三个层面：第一，**银行跨行支付系统和医院 HIS 在底层基因上高度相似**——都属于 7×24 小时运转、强监管、数据高度敏感、一旦出错就会引发严重公共后果的核心民生系统。我在参与跨行支付金融系统不同阶段的测试与验收时，亲历了业务流程梳理、边界异常用例验证和上线前缺陷逐条闭环跟进，深刻懂得“绝不把未验证透的改动推上线”的敬畏心。第二，我天然具备**业务与技术之间的双向转译能力**——当时我站在业务和一线视角把痛点与异常精确反馈给技术团队，现在我又拿到了计算机硕士学位，能同时听懂临床医生的“业务语言”和厂商工程师的“代码日志”，大幅减少跨方沟通内耗。第三，**成熟的一线服务与抗压心态**——两年开立千余个人养老金账户、处理大量一线查询，让我习惯微笑接住焦虑、快速把急事办妥；这也让我面对医院临床一线支持、值班或紧急报表需求时，心态非常踏实稳健。',
      en: 'My two years at CCB are a real asset for hospital IT for three reasons. First, **cross-bank payment systems and hospital HIS share the exact same DNA**: 24/7 availability, strict regulatory compliance, highly sensitive data, and zero tolerance for broken workflows. Running staged testing, mapping business flows, and tracking pre-launch defects for the payment system instilled deep launch discipline. Second, I act naturally as a **bilingual bridge between users and engineers**: at CCB I translated frontline pain points into actionable bug reports, and now with my Master of Computing I speak both the clinician’s workflow language and the vendor engineer’s code/log language. Third, **battle-tested frontline service maturity**: opening 1,000+ pension accounts and resolving daily inquiries trained me to stay calm, empathetic, and solution-oriented under pressure—directly matching a hospital’s clinical-first culture.'
    },
    followUps: [
      { zh: '回忆一下在建行跨行支付系统验收时，你抓到过哪类印象最深的业务流程漏洞或测试缺陷？怎么推动解决的？', en: 'Recall one memorable workflow gap or defect you caught during CCB payment system UAT—how did you drive it to resolution?' }
    ],
    pitfalls: {
      zh: '提前在脑子里回想 1 个建行跨行支付测试中真实具体的“发现问题→反馈→复测闭环”小细节（如某边界状态提示不清、对账字段遗漏、超时重试逻辑），防止被追问时答空！',
      en: 'Prepare one concrete, true UAT detail (e.g., an edge-case validation error, reconciliation mismatch, or unclear UI prompt) in case the interviewer drills deeper!'
    }
  },
  {
    id: 'q38',
    track: 'resume_deep',
    req: 'req1',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '【Java 工程功底深挖】你在 UniSocial-Secure 里做了 DAO 分层、AVL 树、文本敏感词/变体字符审查与复杂 CSV 持久化，在 GenericLink-Java 里把 removeAll 从 O(N²) 优化到 O(N) 并做到 JUnit 5 100% 分支覆盖。讲讲你最看重哪个工程设计？',
      en: '[Java Engineering Deep-Dive] Across UniSocial-Secure (DAO, AVL Tree, text moderation, CSV) and GenericLink-Java (O(N) lookahead removeAll, 100% JUnit 5 branch coverage), which engineering decision are you most proud of?'
    },
    intent: {
      zh: '国内很多大型医院的既有业务系统、集成平台二次开发和接口中间件仍是 Java 生态！这道题证明你不止会 Python，Java 底层数据结构、分层解耦与单元测试功底同样扎实。',
      en: 'Many legacy Chinese hospital systems and ESB middleware run on Java! Proving solid Java architecture, complexity optimization, and unit testing is a major plus.'
    },
    framework: [
      { zh: '亮点 1（架构解耦与可替换性）：在 `UniSocial-Secure` 用 DAO 模式把业务逻辑与底层存储（AVL 树 / CSV）完全解耦并保留接口——放到医院，意味着后端从旧文件/旧库平滑迁移到新数据库或 CDR 时不用重写上层业务', en: 'Highlight 1 (Decoupled architecture): DAO pattern separating domain logic from AVL/CSV storage—critical in hospitals when migrating legacy data stores without rewriting upper workflows' },
      { zh: '亮点 2（算法复杂度与严谨测试）：在 `GenericLink-Java` 用前瞻指针把连续重复删除从 O(N²) 降到 O(N)，并用 JUnit 5 覆盖空指针、头尾边界节点和并发修改异常达到 100% 分支覆盖——医院核心计费/医嘱系统最怕偶发 NPE 或并发修改 Bug', en: 'Highlight 2 (Algorithm & 100% test rigor): O(N²) → O(N) lookahead pointer plus 100% JUnit 5 branch coverage for nulls, boundaries, and concurrent modification—preventing production NPEs' },
      { zh: '亮点 3（可扩展文本审查迁移）：敏感词 + 变体字符 + 误判测试思路，正好可直接复用到医院自由文本病历的 PHI 隐私脱敏与违规词质控模块', en: 'Highlight 3 (Transferable text filtering): variant-aware moderation + false-positive JUnit testing maps cleanly to hospital free-text PHI scrubbing' }
    ],
    answer: {
      zh: '这两个 Java 项目最能代表我的三个工程习惯：**面向接口解耦、复杂度意识和边界测试洁癖**。我最看重的是两个设计：第一是在 **UniSocial-Secure** 中用 **DAO 分层 + 可替换存储接口**把业务对象管理和底层 AVL 树/CSV 持久化彻底解耦，同时在 CSV 解析里专门处理了分隔符、转义字符、空字段和多行文本等脏数据边界，并在文本审查模块支持变体字符识别和防误判测试——放到医院环境，老旧系统改造和导出报表里全是这类脏字符与存储升级需求，良好的接口分层和文本规则测试能省下大量维护代价。第二是在 **GenericLink-Java** 里，我没满足于把单链表 `removeAll` 跑通，而是分析出嵌套遍历导致连续重复元素删除退化到 O(N²) 的性能瓶颈，通过设计“前瞻指针”一次线性扫描压到 O(N)，并用 JUnit 5 针对空指针、头尾边界和 `ConcurrentModificationException` 做到 100% 分支覆盖。医院里不少核心中间件和业务系统都是 Java 生态，这种既懂性能优化又把边界异常测透的习惯，能确保我写出的接口和工具在临床环境里足够皮实可靠。',
      en: 'Those two Java projects reflect three engineering habits I value most: decoupled interfaces, algorithmic efficiency, and boundary-test rigor. First, in **UniSocial-Secure**, I separated business logic from AVL-tree and CSV persistence via the **DAO pattern**, handled tricky CSV edge cases (embedded delimiters, escapes, empty fields, multiline strings), and built a variant-aware text filter tested against false positives—habits that translate straight to hospital legacy migrations and free-text PHI scrubbing. Second, in **GenericLink-Java**, rather than settling for a naive O(N²) `removeAll`, I designed a lookahead-pointer pass reducing batch removal to O(N) and achieved 100% JUnit 5 branch coverage across nulls, boundary nodes, and `ConcurrentModificationException`. Because many hospital backends and ESB integrations run on Java, bringing clean layering and defensive testing ensures reliable clinical software.'
    },
    followUps: [
      { zh: '在 GenericLink-Java 里，你是怎么检测并抛出并发修改异常（`ConcurrentModificationException`）的？', en: 'In GenericLink-Java, how did you implement fail-fast `ConcurrentModificationException` detection?' }
    ],
    pitfalls: {
      zh: '记住 `modCount` 与 `expectedModCount` 的 fail-fast 机制！既然简历写了并发修改异常 100% 覆盖，技术官极可能会顺嘴考这 30 秒的底层实现。',
      en: 'Refresh `modCount` vs. `expectedModCount` fail-fast iterator mechanics—since it is on your resume, a Java interviewer may ask!'
    }
  },
  {
    id: 'q39',
    track: 'resume_deep',
    req: 'req3',
    freq: 'high',
    difficulty: 'core',
    timeSec: 120,
    title: {
      zh: '【英语专八 & 双语优势】你持有英语专业八级、商务英语翻译证书，还在智源负责过非洲联盟外籍专家接待。在国内医院的信息中心，你的英语优势具体能带来哪些别人替代不了的价值？',
      en: '[TEM-8 Bilingual Edge] You hold TEM-8, Business English Translation certification, and liaised with African Union experts at BAAI. What unique value does strong English bring inside a Chinese hospital IT center?'
    },
    intent: {
      zh: '帮你把简历上看似“文科”的荣誉转化成实打实的岗位加分武器！（尤其适合三甲教学医院、国家医学中心、涉外/国际医疗部医院！）',
      en: 'Helps you convert your English credentials into a concrete technical & organizational asset—especially valuable at top tertiary/teaching hospitals.'
    },
    framework: [
      { zh: '价值 1（AI 框架一手跟进，快人一步）：PyTorch、HuggingFace、vLLM、LangChain、FHIR、DICOM 及最新医疗 AI 论文与开源项目文档全是一手英文，我能零翻译损耗第一时间读懂源码文档、Issue 与最新安全补丁，加速医院 AI 应用验证迭代', en: 'Value 1 (Zero-lag AI & standards mastery): primary docs for PyTorch, HuggingFace, vLLM, FHIR, DICOM, and medical AI papers are in English—enabling faster, error-free PoC validation and security patching' },
      { zh: '价值 2（支撑医院临床科研与国际合作）：大型医院信息中心常需配合临床专家做国际多中心科研数据对接、国际标准评审（如 HIMSS 评级）或国际医疗部/外籍专家交流，我在智源对接非洲联盟外籍专家的实战经验能直接顶上', en: 'Value 2 (Research, HIMSS & global collaboration): supports international clinical research, HIMSS-style assessments, international clinics, and visiting foreign delegations (proven via BAAI’s African Union project)' },
      { zh: '价值 3（结构化表达与跨文化沟通素养）：语言和演讲训练让我写技术方案、汇报 PPT 和跟临床沟通时逻辑更凝练清晰', en: 'Value 3 (Executive communication): sharpens technical writing, leadership demos, and clear clinical communication' }
    ],
    answer: {
      zh: '在医疗数字化和 AI 快速演进的今天，英语专八对我来说不只是语言证书，而是三个实打实的工作加速器：第一，**一手追踪前沿 AI 框架与国际医疗标准**——现在医院要做 AI 应用验证，无论是 PyTorch、HuggingFace、vLLM 的最新特性和报错 Issue，还是 HL7 FHIR、DICOM、国际顶级期刊的医疗大模型评测方法，最权威的文档全是一手英文；我能无障碍直接读懂原文并快速落地验证，避免二手中文资料过时或翻译失真踩坑。第二，**支撑医院的国际交流、涉外医疗与高水平评级**——大型医院常有国际学术交流、国际多中心科研合作或对标国际标准（如 HIMSS）的需求，我在智源参与非洲联盟合作项目、独立通过英文书信协调保障外籍专家顺利接待的实战经验，遇到涉外技术对接时随时能顶得上去。第三，**更清晰的文档与沟通输出**——多年的中英互译与演讲训练（包括商务英语翻译和演讲比赛）让我特别擅长把复杂技术内容提炼成条理清楚、对方听得懂的汇报和文档，这对信息中心向上汇报和向下培训临床都很加分。',
      en: 'In modern hospital IT, TEM-8 English acts as three practical force multipliers. First, **first-hand velocity on AI frameworks and healthcare standards**: authoritative docs, release notes, and issue threads for PyTorch, HuggingFace, vLLM, HL7 FHIR, DICOM, and clinical AI benchmarks are published in English first—letting me validate new tools faster without relying on outdated translations. Second, **supporting international medical collaborations and benchmarks**: top hospitals increasingly run international clinical departments, global research trials, or HIMSS-style evaluations, and my BAAI experience handling English correspondence and logistics for the African Union delegation prepares me immediately. Third, **crisp structured communication**: translation and public-speaking training honed my ability to distill complex engineering details into clear executive briefs and clinician-friendly guides.'
    },
    followUps: [
      { zh: '[现场切换英文] Could you briefly explain how you would protect patient privacy when running an LLM PoC in our hospital?', en: 'Could you briefly explain how you would protect patient privacy when running an LLM PoC in our hospital?' }
    ],
    pitfalls: {
      zh: '忌只说“我可以帮医院翻译英文网站”；要把英语和“第一时间读懂最新 AI 框架/医疗标准文档 + 国际科研/外籍专家技术对接”强绑定！',
      en: 'Never reduce it to "I can translate brochures"—tie English directly to cutting-edge AI PoC engineering, HL7/FHIR specs, and international clinical collaboration.'
    }
  },
  {
    id: 'q40',
    track: 'resume_deep',
    req: 'req2',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 150,
    title: {
      zh: '【简历边界压力追问】看你简历，你做过 sentence-transformers + pgvector 和 NanoGPT，但还没把大型开源 LLM（如 Qwen/DeepSeek）完整做成院内临床 RAG 或接进真实 HIS。入职后如果要你独立推进一个大模型应用验证，你怎么快速补齐这块工程缺口？',
      en: '[Resume Gap Pressure Probe] Your resume shows sentence-transformers + pgvector and NanoGPT, not full open-weight LLM (Qwen/DeepSeek) clinical RAG integrated with HIS. How will you close that gap quickly if assigned to lead an on-prem LLM PoC?'
    },
    intent: {
      zh: '最硬核的“实事求是 + 学习迁移”压力题！严防吹牛穿帮，同时检验你是否真正搞明白了“从 pgvector 检索 → 完整院内 LLM RAG 验证”之间到底只差哪几块拼图。',
      en: 'Crucial honesty & engineering-maturity probe! Ensures you never bluff while proving you know the exact remaining pieces between `pgvector` retrieval and production-grade hospital LLM PoC.'
    },
    framework: [
      { zh: '坦诚划清边界（绝不瞎吹）：承认目前独立部署 14B/32B 开源大模型接入真实临床系统还没有生产实操，但指出自己**已经拼好了其中最难的 70% 底座**', en: 'Be 100% honest—don’t bluff about production HIS LLM deployments, while showing you already master 70% of the underlying stack' },
      { zh: '清晰列出“已有积木”与“待补的 3 块精准拼图”：已有积木 = `FastAPI` 接口 + `PostgreSQL/pgvector` 向量检索 + `sentence-transformers` + `Docker Compose` 容器化 + `PyTorch` 评测误差分析；待补的 3 块拼图 = ① 本地推理引擎部署与量化压测（Ollama / vLLM + AWQ 显存规划）② 复杂医疗文档解析与混合检索（PDF 表格解析 + BM25 + Rerank + 版本元数据）③ 医院合规与临床评测闭环（PHI 脱敏 + 忠实度/拒答率评测 + 医生盲评与降级熔断）', en: 'Map existing blocks (`FastAPI`, `PostgreSQL/pgvector`, `sentence-transformers`, `Docker`, `PyTorch` error analysis) vs. the exact 3 remaining pieces: (1) local serving & quantization (Ollama/vLLM), (2) PDF table parsing + BM25/Rerank + version metadata, (3) PHI scrubbing + faithfulness/abstention benchmarking + clinician review' },
      { zh: '给出务实的 2 周落地验证路径：Week 1 在内网测试机拉起最小私有化闭环（Docker + Postgres/pgvector + Ollama/vLLM + 首批脱敏文档）并跑出 Baseline；Week 2 联动业务科室建 80-100 题评测集（含陷阱题）做定量调优，交出可决策的验证报告', en: 'Present a concrete 2-week PoC sprint: Week 1 stand up the air-gapped baseline (`Docker + pgvector + Ollama/vLLM`) on de-identified docs; Week 2 build an 80–100 item eval suite with clinicians, iterate retrieval/grounding, and deliver a quantified go/no-go report' }
    ],
    answer: {
      zh: '非常感谢老师直接指出这一点，我也完全实事求是：目前我确实还没有在真实医院生产环境里把 Qwen 或 DeepSeek 这类大型开源模型接进 HIS/EMR。但我对自己极快补齐并扛起这项验证任务很有信心，因为从技术架构拆解来看，最核心的几块地基我已经在项目里打通了：**Stuverse** 让我熟练掌握了 `FastAPI + PostgreSQL/pgvector + sentence-transformers + JWT + Docker Compose`，**NanoGPT / Flow Matching** 让我养成了严谨的定量对比和误差分析习惯。真正需要向上衔接的，其实就精准集中在三块拼图：第一块是**院内本地大模型推理与显存压测**（用 Ollama 快验、切 vLLM 测并发和 AWQ 量化损失）；第二块是**复杂医疗文档解析与混合检索增强**（在现有 pgvector 基础上叠加 PDF 表格解析、PostgreSQL 全文/BM25、Rerank 以及政策版本有效期过滤）；第三块是**临床级安全评测闭环**（前置 PHI 脱敏、加入 20% 无答案陷阱题测忠实度与拒答率，并设计超时降级熔断确保绝不影响主业务）。如果入职交给我一个验证课题，第一周我就能在隔离测试机跑通最小私有化 Baseline，第二周拉上业务科室沉淀 80-100 题真实评测集做对比优化并输出完整验证报告，把风险和投入产出比清清楚楚呈现给团队。',
      en: 'I appreciate you asking that directly, and I want to be completely honest: I have not yet deployed a large open-weight LLM like Qwen or DeepSeek into a live HIS/EMR production environment. However, I am confident I can close that gap rapidly because I already have the core foundation in place: **Stuverse** gave me hands-on fluency in `FastAPI`, `PostgreSQL/pgvector`, `sentence-transformers`, JWT auth, and Docker Compose, while **NanoGPT & Flow Matching** trained me in rigorous benchmarking and error analysis. That leaves three specific, well-defined pieces to connect: (1) local LLM serving and quantization benchmarking via Ollama/vLLM; (2) medical PDF/table ingestion paired with hybrid BM25 + `pgvector` + reranking and policy version metadata; and (3) hospital-grade guardrails—pre-pipeline PHI scrubbing, faithfulness/abstention suites with 20% unanswerable traps, and circuit-breaker fallbacks protecting HIS/EMR. Given an internal PoC assignment, I could stand up an isolated baseline in Week 1 and deliver a quantified, clinician-validated evaluation report by the end of Week 2.'
    },
    followUps: [
      { zh: '如果让你今晚回家花半天时间，把 Stuverse 现有的 pgvector 后端改造成一个本地医保问答 Demo，你第一步写什么代码？', en: 'If you spent half a day tonight adapting your Stuverse pgvector backend into a local medical-policy QA demo, what would you code first?' }
    ],
    pitfalls: {
      zh: '绝不要为了迎合面试官而编造自己做过医院大模型生产部署！诚实承认边界 + 精准拆解“已有 70% + 剩余 3 块拼图 + 2 周执行方案”，是技术面试官最欣赏的顶级高情商答法。',
      en: 'Never bluff about production hospital LLM deployments! Candidly naming your boundary + mapping your existing 70% + a crisp 2-week plan wins instant interviewer respect.'
    }
  },

  // ================= 6-MINUTE POST-PPT RAPID-FIRE QUESTIONS (Q41-Q44) =================
  {
    id: 'q41',
    track: 'resume_deep',
    req: 'req1',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 90,
    title: {
      zh: '【6分钟必问 · PPT 实担核查】你刚才 PPT 里讲了 Stuverse、NanoGPT 和智源监控系统。直说：哪些核心代码和数据库设计是你一行行亲手写的？最难调通的一个 Bug 是什么？',
      en: '[6-Min Q&A · Code Ownership] Looking at your PPT projects (Stuverse, NanoGPT, BAAI Monitor), which code and schemas did you write line-by-line yourself, and what was the toughest bug you debugged?'
    },
    intent: {
      zh: '刚听完 4 分钟 PPT 后评委最爱出的“第 1 刀”！专门甄别候选人到底是不是真写过代码、有没有夸大团队成果。回答必须 75 秒内干脆利落！',
      en: 'The #1 opening probe right after your 4-min PPT! Separates genuine hands-on engineers from resume inflators—must be crisp and under 75–90 seconds.'
    },
    framework: [
      { zh: '前 20 秒干脆切清“本人亲手写的部分”：Stuverse 后端 PostgreSQL 多实体建模 + FastAPI 鉴权/推荐接口 + Docker Compose；智源网页监控全套脚本；NanoGPT/Flow Matching 全流程 PyTorch 代码与 JUnit 测试均独立编写', en: 'First 20s: draw a crystal-clear boundary of your own code—Stuverse backend schema/FastAPI/JWT/pgvector/Docker, entire BAAI monitor script, and solo PyTorch & JUnit code' },
      { zh: '后 50 秒讲 1 个具体真实的“调 Bug 闭环”（症状 → 定位手段 → 修复 → 防复发），例如：PostgreSQL pgvector 向量维度/检索过滤与屏蔽逻辑联合查询问题，或 CSV 多行转义/Docker 容器数据库尚未就绪导致 FastAPI 启动报错（靠 health check + depends_on 解决）', en: 'Next 50s: give 1 concrete debugging story (symptom → diagnosis → fix → prevention), e.g., Docker race condition where FastAPI booted before PostgreSQL was ready (fixed via health checks + startup retry) or pgvector filter/dimension debugging' }
    ],
    answer: {
      zh: '（60–80 秒精准版）非常坦诚地汇报分工边界：第一，**两个 Java 项目（UniSocial-Secure 与 GenericLink-Java）**是我一行行独立编写全部业务、数据结构和 JUnit 5 100% 分支覆盖测试的，Java 也是我底子最牢的语言；第二，在 Python 生态的 **Stuverse、智源网页监控和 NanoGPT/Flow Matching** 项目中，写原型脚本时我会合理借助现代开发工具提效，但最核心的**PostgreSQL 多实体表建模、JWT 安全边界、pgvector 检索过滤逻辑、Docker Compose 编排以及对比实验方案与误差分析**全是我亲自主导设计并逐条调试验证通过的。印象最深的一次排障是在 Stuverse 容器联调阶段：本地执行 `docker compose up` 时 FastAPI 偶发连不上 PostgreSQL 崩溃，且向量检索会把已拉黑账号召回出来。我查容器日志和 SQL 计划后迅速定位：一是数据库端口尚未就绪初始化，二是向量检索漏了屏蔽关系前置过滤——通过加 `pg_isready` Health Check 依赖并在 SQL 层用 `NOT EXISTS` 先过滤黑名单再算余弦距离，彻底解决了问题。',
      en: '(Crisp 75-second delivery) Being completely transparent on ownership: both **Java projects (UniSocial-Secure & GenericLink-Java)** were coded 100% line-by-line by me, including all DAO layering, O(N) pointer optimization, and 100% JUnit 5 branch tests—Java is my strongest home language. Across the Python-based **Stuverse, BAAI monitor, and NanoGPT/Flow Matching** projects, I used modern coding tools pragmatically for boilerplate speed while personally owning **PostgreSQL relational modeling, JWT auth boundaries, `pgvector` retrieval filtering, Docker Compose orchestration, and experimental benchmarking/debugging**. One memorable bug in Stuverse: `docker compose up` intermittently crashed FastAPI before PostgreSQL finished initializing, and vector search returned blocked accounts. Inspecting logs and SQL plans pinpointed both issues—fixed via a `pg_isready` health-check dependency and a `NOT EXISTS` SQL filter ahead of cosine ranking.'
    },
    followUps: [
      { zh: '在 Stuverse 里 `pgvector` 如果数据涨到 100 万条，不加索引全表扫余弦距离慢了怎么办？', en: 'If `pgvector` grows to 1M rows and exact cosine scan slows down, how do you index it?' }
    ],
    pitfalls: {
      zh: '忌在 6 分钟环节花 2 分钟泛泛重述项目背景（评委刚听完 PPT！）；直切“我写了哪几块 + 1 个真实硬核 Bug”。',
      en: 'Do not re-explain the project background you just presented in the PPT! Jump straight to exact ownership + 1 real bug.'
    }
  },
  {
    id: 'q42',
    track: 'resume_deep',
    req: 'req1',
    freq: 'must',
    difficulty: 'core',
    timeSec: 90,
    title: {
      zh: '【6分钟必问 · 可演示成果追问】你 PPT 第 3 页提到有“4 项可演示成果”。如果只给你 60 秒现场演示 Stuverse 或智源监控系统，你会重点展示哪 3 个技术细节来证明它不是“课程玩具”？',
      en: '[6-Min Q&A · Demo Proof] Your PPT mentions 4 demonstrable deliverables. Given just 60 seconds to demo Stuverse or the BAAI monitor, which 3 technical details would you highlight to prove production readiness?'
    },
    intent: {
      zh: '紧扣官方通知原话“可演示的成果”！考察你有没有真正的工程交付意识（不是只展示前端好看的页面，而是展示数据流、安全性和稳定性）。',
      en: 'Directly follows the notice’s exact phrase "demonstrable deliverables"—tests whether you focus on engineering substance (data, security, reliability) rather than cosmetic UI.'
    },
    framework: [
      { zh: '细节 1（一键可复现与健康状态）：现场演示 `docker compose up` + `/health` 接口与 OpenAPI (Swagger) 文档，证明环境隔离、零手工配环境、随时可交付', en: 'Detail 1 (Reproducibility & health): `docker compose up` + `/health` probe + FastAPI Swagger docs proving clean, repeatable delivery' },
      { zh: '细节 2（真实安全鉴权与关系+向量联动）：演示无 JWT Token 访问被 401 拦截、登录后调用推荐接口实时触发 `sentence-transformers + pgvector` 返回排序结果并过滤黑名单', en: 'Detail 2 (Security + hybrid query): live 401 rejection without JWT, then authenticated `pgvector` similarity retrieval honoring relational filters' },
      { zh: '细节 3（数据验证与自动化测试闭环）：展示 PostgreSQL 真实表结构与测试套件（如 `GenericLink-Java` JUnit 5 100% 分支覆盖或 NanoGPT/Flow Matching 量化评测曲线），证明“可验证、可回溯”', en: 'Detail 3 (Testing & quantitative proof): show real schema + automated test reports (100% JUnit coverage) or controlled evaluation charts' }
    ],
    answer: {
      zh: '（60 秒精准版）如果只有 60 秒，我绝不只点几个前端界面，而是直奔最能证明工程成熟度的三个后端细节：第一，**演示一键启动与健康自检**——运行 `docker compose up` 展示服务健康检查和 FastAPI 自动生成的 Swagger 接口文档，证明密钥走环境变量、不挑机器、同事拿来就能跑；第二，**演示安全鉴权与向量检索闭环**——先展示未带 JWT Token 或越权调用直接返回 401/403 拦截，再带上有效凭证请求推荐接口，展示后端实时用 `sentence-transformers` 和 `pgvector` 完成余弦相似度排序且结合 SQL 关系过滤屏蔽账号；第三，**演示质量与量化留痕**——快速切到单元测试与评测结果（比如 GenericLink-Java 的 JUnit 5 100% 边界测试报告，或智源监控系统去重推送与异常日志），证明我交付的不是一次性脚本，而是有日志、有测试、可维护的工程代码。',
      en: '(Crisp 60-second delivery) In 60 seconds, I would skip UI polish and highlight three engineering proofs. First, **reproducible startup & health**: run `docker compose up` and show the `/health` check plus FastAPI Swagger docs—proving env-isolated, portable delivery. Second, **security + live semantic retrieval**: trigger a live 401 block without a valid JWT, then send an authenticated query showing PostgreSQL `pgvector` ranking `sentence-transformers` embeddings while respecting SQL blocklist constraints. Third, **verification & observability**: show automated JUnit boundary test reports (100% branch coverage) and structured error/dedup logs from the BAAI monitor—proving maintainable engineering rather than a one-off class script.'
    },
    followUps: [
      { zh: '如果是智源的网页内容监控系统，怎么避免目标网站反爬或偶发超时把整个定时任务拖死？', en: 'In the BAAI web monitoring tool, how do you prevent target timeouts or rate limits from stalling the scheduler?' }
    ],
    pitfalls: {
      zh: '忌只说“我可以给大家看登录页面和发帖页面”；医院技术评委最想看的是安全拦截、真实数据库查询、日志与自动化测试。',
      en: 'Never focus only on pretty screens—hospital engineers care about auth enforcement, real DB queries, logs, and tests.'
    }
  },
  {
    id: 'q43',
    track: 'hit_domain',
    req: 'req2',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 90,
    title: {
      zh: '【6分钟必问 · 医院特色场景】像北京积水潭医院这样多院区运行、骨科与影像科研密集的大型三甲医院，你入职后觉得最适合先从哪类“小而实”的 AI 或数据应用验证切入？',
      en: '[6-Min Q&A · Hospital-Specific Entry Point] At a large multi-campus tertiary specialty hospital (e.g., dense orthopedics, imaging, and research data), what practical "small-but-high-ROI" data or AI PoC would you prioritize first?'
    },
    intent: {
      zh: '考察你有没有真正了解目标医院（多院区、专科特色、医疗安全第一），能否提出务实、低风险、高收益的切入点，而不是画大饼喊“做自动看病 AI”。',
      en: 'Tests whether you researched the hospital and can propose a realistic, low-risk, high-value starting PoC rather than unrealistic sci-fi promises.'
    },
    framework: [
      { zh: '先立原则：避开高风险直接诊疗替代，挑**“高频痛点、风险可控、数据不出院、效果易量化”**的切入点', en: 'Set the guardrail first: avoid high-risk autonomous diagnosis—pick high-frequency, low-risk, on-prem, easily measurable wins' },
      { zh: '给出 2 个极接地气的候选场景（一辅政/医护，一辅科研/质控）：① **院内制度/医保/多院区就医与运维知识库 RAG**（直接复用我熟悉的 `PostgreSQL + pgvector + FastAPI + Docker` + 本地开源 LLM，带原文条款溯源与版本有效期过滤）；② **专科病历结构化抽取与病案首页/内涵质控 PoC**（规则引擎查硬错误 + 本地模型提取手术方式/假体耗材/随访关键字段，辅助骨科科研专病库清洗与 DRG 质控，全程人工复核）', en: 'Offer 2 pragmatic pilots: (1) On-prem Hospital SOP / Insurance / IT Ops RAG reusing `PostgreSQL + pgvector + FastAPI + Docker` with clause citations and version filtering; (2) Specialty EMR structuring & quality-control PoC (deterministic rules + local LLM extracting surgical/implant/follow-up fields for research cohorts & DRG quality, with clinician sign-off)' },
      { zh: '收尾补一句敬畏：先在隔离测试环境跑脱敏数据并拉 1 个科室做 2 周对照验证，看医生真实省了多少分钟再决定是否推广', en: 'Close pragmatically: run on de-identified data in an isolated sandbox first, then benchmark minutes saved with one pilot department for 2 weeks' }
    ],
    answer: {
      zh: '（75 秒精准版）在多院区、骨科临床和科研任务都很重的大型三甲医院，我绝不会一上来画大饼说“让 AI 替医生看病”，而是遵循**“低临床风险、高重复耗时、数据不出院、指标可量化”**原则，优先切入两个最容易见效的场景：第一是**院内多院区制度 / 医保政策 / 信息中心运维知识库 RAG 助手**，直接复用我熟悉的 `PostgreSQL + pgvector + FastAPI + Docker` 轻量内网架构接本地开源模型，重点做好政策版本号过滤和原文条款高亮溯源，帮医护和新员工秒查准确规定；第二是**专科病历结构化与病案质控 PoC**——比如结合骨科手术记录、耗材与术后随访文本，用“确定性规则查硬性缺漏 + 本地脱敏模型做语义抽取”，既帮病案室/临床减轻 DRG 质控负担，也为医院科研专病库沉淀干净结构化数据。两个方向都先在隔离沙箱拿脱敏样本做定量评测（忠实度、精确率、拒答率），达标后再联合 1 个意愿强的科室做小范围对照试点，用真实节省的分钟数说话。',
      en: '(Crisp 75-second delivery) At a busy multi-campus specialty hospital like Jishuitan, I would never pitch autonomous diagnosis—I would start where clinical risk is controlled, repetitive effort is high, and ROI is measurable. Two pragmatic entry points stand out: first, an **on-premise RAG assistant for hospital SOPs, insurance policies, and IT ops manuals**, reusing my lean `PostgreSQL + pgvector + FastAPI + Docker` stack with a local open-weight LLM, strict policy-version filtering, and highlighted clause citations; second, a **specialty EMR structuring & quality-control PoC** combining deterministic rules with a local LLM on de-identified notes to extract surgical/follow-up fields—supporting both DRG documentation quality and orthopedic research cohorts. Both would pass quantitative sandbox benchmarks (faithfulness, precision, abstention) before a 2-week pilot with one partner clinic measuring real minutes saved.'
    },
    followUps: [
      { zh: '多院区医院经常面临新老院区系统数据口径或网络延迟问题，你在做数据汇总或监控时会注意什么？', en: 'With multi-campus hospitals, what data consistency or latency caveats would you watch for in reporting and monitoring?' }
    ],
    pitfalls: {
      zh: '忌空喊“做骨科手术机器人大模型”等脱离信息中心实际职责边界的宏大口号；聚焦**制度 RAG、病历质控、专病库数据清洗与多院区运维提效**最显内行。',
      en: 'Avoid unrealistic grand claims like "training a surgical robot foundation model"—stay grounded in practical Hospital IT Center scope.'
    }
  },
  {
    id: 'q44',
    track: 'service_comm',
    req: 'req4',
    freq: 'must',
    difficulty: 'core',
    timeSec: 60,
    title: {
      zh: '【6分钟终极收口题】时间快到了，最后一个问题：今天面试不乏科班计算机或有医院实习经历的候选人，给你 60 秒，最核心的理由是什么，为什么选你？',
      en: '[6-Min Closer] We are almost out of time. Many candidates today have pure CS degrees or hospital internships—in 60 seconds, what is your strongest case for why we should hire you?'
    },
    intent: {
      zh: '6 分钟结束前最常见的“临门一脚”总结题！要在 50–60 秒内把你的独特组合拳打得铿锵有力、真诚不油腻。',
      en: 'The classic final-60-second closer! Must deliver your unique value proposition cleanly, authentically, and memorably in under one minute.'
    },
    framework: [
      { zh: '一句话总起：我可能不是唯一会写代码的人，但我是极少数把**“能落地的 AI/工程能力 + 强合规系统验收经验 + 成熟一线服务沟通力”**三合一的候选人', en: 'One-sentence hook: combine hands-on coding/AI PoC + regulated-system UAT + mature frontline communication in one hire' },
      { zh: '三条极短硬证据（每条 10 秒）：① 技术干得了活（Python/Java/PostgreSQL/pgvector/PyTorch/Docker 全链路）；② 职场稳得住事（建行跨行支付测试验收与 2 年一线服务 + 智源国家级项目跨部门推进）；③ 视野跟得上新（ANU 计算机硕士 + 英语专八快速跟进前沿 AI 与国际医疗标准）', en: '3 crisp 10-second proofs: (1) full-stack/AI delivery; (2) proven UAT, frontline service & cross-department execution; (3) fast-learning ANU MComp + TEM-8 English' },
      { zh: '10 秒真诚表态收尾：愿意沉下心从一线提数运维干起，长期扎根积水潭医院信息中心', en: '10s sincere close: eager to start hands-on with core ops/data and commit long-term to Jishuitan Hospital IT' }
    ],
    answer: {
      zh: '（55 秒黄金收口稿）各位老师，如果用一句话总结我的核心竞争力，那就是：**我能同时把“技术落地、强合规把关和临床沟通服务”三件事接得住**。第一，**技术上能直接干活**——Python、Java、SQL、PostgreSQL/pgvector、PyTorch 和 Docker 我都有完整可演示的代码落地，不是纯纸上谈兵；第二，**职场上极度靠谱省心**——两年建行跨行支付系统验收和一线服务，加上智源国家级项目跨部门协作，让我天生懂 7×24 核心系统的敬畏心，也知道怎么耐心听懂临床医生的话、怎么跟多方厂商高效配合；第三，**学习快、后劲足**——我用不到两年从零跨界完成 ANU 计算机硕士和多个硬核项目，加上英语专八，跟进前沿开源 AI 验证和医院业务都非常快。我不是来找跳板的，非常期待沉下心扎根北京积水潭医院信息中心，踏实把每一件小事和每一个验证项目做好。谢谢各位老师！',
      en: '(Crisp 55-second closer) Panel members, my strongest edge is uniting **hands-on engineering, regulated-system discipline, and mature frontline communication** in one person. First, I can contribute immediately—bringing demonstrable code across Python, Java, SQL, PostgreSQL/pgvector, PyTorch, and Docker. Second, I am dependable in real institutional environments—two years of cross-bank payment UAT and frontline client service at CCB plus cross-department coordination at BAAI taught me zero-tolerance reliability, clinician empathy, and smooth multi-party execution. Third, I ramp up fast—proving it through my ANU Master of Computing transition and TEM-8 fluency for primary AI/healthcare specs. I am not looking for a stepping stone; I am eager to roll up my sleeves and grow long-term with Beijing Jishuitan Hospital’s Information Center. Thank you!'
    },
    followUps: [
      { zh: '还有什么想反问评委老师的问题吗？（建议只问 1 个精炼高情商问题！）', en: 'Do you have one brief question for the panel?' }
    ],
    pitfalls: {
      zh: '忌超过 60 秒啰嗦重复前面讲过的项目细节；忌贬低其他科班或有实习的候选人，只聚焦自己的独特复合价值与真诚态度。',
      en: 'Keep it strictly under 60 seconds, never disparage other candidates, and close with crisp confidence and warmth.'
    }
  },
  {
    id: 'q45',
    track: 'resume_deep',
    req: 'req1',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 90,
    title: {
      zh: '【6分钟防翻车必考 · Java 主力与 AI 辅助边界】看你简历 Python 项目不少，但你说更习惯 Java——那这些 Python 项目是不是很多代码借助了 AI 工具？如果担心你 Python 不够熟怎么办？',
      en: '[6-Min Honesty Probe] Your resume features several Python projects, yet you say Java is your primary language. Did AI tools write much of your Python code, and why shouldn’t we worry about your Python depth?'
    },
    intent: {
      zh: '2026/2027 校招技术面极其真实的一道“诚实度 + 现代工程观”压力题！评委并不反对善用 AI 编程，但极度反感“自己不懂还硬装”或“只会复制粘贴不会排错”。',
      en: 'A super realistic modern tech-panel probe! Interviewers welcome pragmatic AI-assisted productivity, but immediately reject bluffing or copy-paste engineers who cannot debug or design.'
    },
    framework: [
      { zh: '坦诚不心虚（先定调）：大方承认自己最顺手、底层功底最扎实的是 **Java + SQL**；在写 Python AI 验证和原型脚本时，确实会像现代工程师一样合理借助 AI 辅助提效', en: 'Own it candidly without defensiveness: Java + SQL is your deepest engineering foundation, and you pragmatically leverage AI coding tools when prototyping in Python' },
      { zh: '划清“AI 提效”与“本人硬核把控”的 3 条铁边界：① **架构与数据建模我亲自定**（PostgreSQL 多表关联、JWT 安全校验、`pgvector` 检索链路）；② **评测实验与排障我亲自做**（NanoGPT 数据配比、Flow Matching 高维对比、Docker 联调日志定位）；③ **交付底线我亲自验**（每一行关键逻辑、边界条件和运行结果都经过测试和 Review，绝不盲贴黑盒代码）', en: 'Draw 3 sharp boundaries of human ownership: (1) architecture & PostgreSQL/security design; (2) experimental design & log-driven debugging; (3) full verification & testing—never shipping unverified black-box code' },
      { zh: '顺势转成医院优势：医院后台生态本身大量使用 **Java + 关系型数据库**，我的 Java 主力功底正好对口；而 Python 这边随着日常开发加上本身扎实的编程思维，读懂改写任何主流 AI 框架验证代码完全无障碍', en: 'Pivot into hospital strength: hospital enterprise systems rely heavily on Java + SQL (your home turf!), while your CS fundamentals + Python PoC workflow let you rapidly validate any mainstream AI framework' }
    ],
    answer: {
      zh: '（65 秒满分诚实版）老师问得特别实在，我也完全不遮掩：我最顺手、写得最扎实的主力语言确实是 **Java 和 SQL**——像 `UniSocial-Secure` 和 `GenericLink-Java` 的分层架构、`O(N)` 链表优化和 JUnit 5 100% 覆盖测试都是我纯手工吃透的。至于 **Stuverse、智源监控和 PyTorch 实验**这些 Python 项目，因为 AI 生态和快速原型大多在 Python 上，我在写样板代码和查 API 用法时确实会合理借助 AI 编程工具提高效率。但我一直守着三条底线：第一，**系统架构、PostgreSQL 表结构、JWT 鉴权和检索链路**必须是我自己想清楚画出来的；第二，**控制变量实验怎么设、指标怎么评、报错日志怎么排查修复**必须是我亲手跑通弄明白的；第三，**绝不把看不懂的黑盒代码直接拿去交付**。放到咱们医院信息中心，既有业务系统大量是 Java + 数据库，正好是我的主场；而在 AI 应用验证侧，我既能看懂原理、又懂得借工具高效率搭原型和严谨评测，完全能够胜任。',
      en: '(Crisp 65-second honest defense) That is a very fair question, and I want to be completely transparent: **Java and SQL** are indeed my deepest primary engineering languages—proven by coding `UniSocial-Secure` and `GenericLink-Java` from scratch with DAO layering, O(N) optimization, and 100% JUnit 5 branch coverage. For Python-based AI prototypes like **Stuverse, the BAAI monitor, and PyTorch benchmarks**, I do leverage modern AI coding tools to speed up syntax and boilerplate—just as engineers do today—while enforcing three strict ownership rules: I personally design the **architecture, PostgreSQL schema, JWT security, and retrieval logic**; I personally design **controlled benchmarks and debug every log/failure**; and I **never ship black-box code I cannot explain or verify**. In a hospital IT center, my Java/SQL strength aligns directly with enterprise hospital systems, while my pragmatic Python + AI validation workflow lets me deliver reliable PoCs fast.'
    },
    followUps: [
      { zh: '那如果把你放到医院内网纯离线环境（没有外部 AI 编程助手可连），让你写一段 Java 或 SQL 处理病案数据，你会受影响吗？', en: 'Inside an air-gapped hospital intranet with zero external AI coding assistants, how would you perform writing Java or SQL?' }
    ],
    pitfalls: {
      zh: '忌硬撑撒谎说“我从不用 AI，Python 底层我也全手写背得滚瓜烂熟”（一追问立刻穿帮！）；也忌消极地说“我 Python 不会，都是 AI 生成的”（显得没把控力）。记住：**工具提效 + 我亲自把控设计/排障/验证 + 离线 Java/SQL 完全独立手写**！',
      en: 'Never bluff about never using AI, and never sound passive ("AI wrote it"). Pair honest productivity with rock-solid personal ownership of design, debugging, and offline Java/SQL fluency!'
    }
  }
];
