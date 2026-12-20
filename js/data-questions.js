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
      zh: '我日常编码最习惯的主力工程语言是 **Java 和 SQL**，同时在读研和实习中也实际用 **Python + PostgreSQL** 完成了后端接口、监控脚本与机器学习实验。最具代表性的工程实操有两块：一是在团队全栈项目 **Stuverse** 中，我亲手负责了 PostgreSQL 多对多表结构建模（`opportunities / events / tags`）、`Posts` 后端路由与分页/拉黑校验/**逻辑软删除**，以及前后端贯通的 **WebSocket 实时聊天与未读红点提醒**（设计了 HTTPS 签发、60 秒过期、SHA-256 哈希存库的一次性 Ticket 鉴权，并配套 `test_realtime.py` 自动化测试和接口契约文档）；二是在**北京智源人工智能研究院**实习期间，开发了部门网页内容监控系统替代人工盯盘。此外在学校 Java 实践里，我也独立写过 DAO 分层、复杂 CSV 解析和 JUnit 5 100% 覆盖测试。这种“关系库建模 + 安全接口 + 留痕与测试”的习惯，非常适合医院信息中心的日常数据处理与系统支撑。',
      en: 'My most comfortable primary stack is **Java and SQL**, alongside hands-on **Python + PostgreSQL** experience across backend APIs, monitoring scripts, and ML experiments. Two concrete examples: first, in the team full-stack app **Stuverse**, I personally built PostgreSQL many-to-many tables (`opportunities/events/tags`), the `Posts` API (pagination, block filtering, and **soft deletion** for auditability), and an end-to-end **WebSocket realtime chat + unread notification** module featuring one-time 60s SHA-256 hashed tickets stored in PostgreSQL, interface contract docs, and `test_realtime.py` tests. Second, at **BAAI**, I built an internal web content monitoring tool to save manual checking. Combined with solid Java OOP/JUnit habits, this prepares me directly for reliable hospital reporting, tooling, and system maintenance.'
    },
    followUps: [
      { zh: '如果数据量从几万行涨到几千万行，你这套 Pandas 脚本内存爆了怎么办？', en: 'What if the dataset scales from 50k rows to 50M rows and Pandas runs out of memory?', answer: { zh: "不会把几千万行全塞进单机 Pandas 内存里硬算。我会按三层处理：① 能下推到数据库的计算（过滤、关联、分组聚合）优先用 SQL 在只读备库完成；② 确实需要 Python 清洗时，改为分块流式读取（`chunksize`）或换用列式/惰性引擎（如 `Polars` / `DuckDB` / `PyArrow` Parquet 分区）；③ 仅保留必要字段并优化数据类型（如 `category`、`int32`），避免全量拷贝。", en: "I would never load 50M rows blindly into Pandas RAM. First, push filtering, joins, and aggregations down to SQL on a read replica. Second, where Python processing is truly needed, stream in chunks (`chunksize`) or switch to lazy/columnar engines like `DuckDB` or `Polars` over partitioned Parquet. Third, select only needed columns and downcast dtypes (`category`, `int32`) to avoid unnecessary memory bloat." } },
      { zh: '你平时如何给自己的代码或 SQL 做测试和版本管理？', en: 'How do you test and version-control your scripts and SQL queries?', answer: { zh: "代码和 SQL 都纳入 Git 管理，分支改动走 PR 评审，避免本地脚本散落失控；核心处理逻辑拆成小函数并配单元测试（比如边界空值、异常格式用例，我在 `Stuverse` 里写了 `test_realtime.py` 自动化测试，Java 侧也习惯写 JUnit 测试）；重要 SQL 变更保留迁移脚本或变更记录，跑批前后核对行数与汇总值，确保可回滚、可追溯。", en: "I version both code and SQL in Git with PR review instead of keeping loose local scripts. Core logic is broken into small testable functions with boundary unit tests (for example `test_realtime.py` in `Stuverse` and JUnit tests in Java). Schema and query changes go through tracked migration files, and batch runs assert row counts and checksums before and after so everything stays traceable and reversible." } }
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
    altAnswers: [
      {
        label: {
          zh: '万能答题格式汇总 · 任意统计指标 / 报表 / 提数题的固定流程',
          en: 'Universal Answer Format · Fixed Workflow for Any Hospital Metric / Report / Data Request'
        },
        note: {
          zh: '适用范围：无论评委让制作什么报表、统计什么指标（人次/均值/占比/再入院率/费用/等待时长/对账/脏数据/临时加急），本质都可以套用同一套固定 4 步流程——**先定口径 → 再保安全 → 后拆实现 → 最后核验与沉淀**（记忆口诀：**定、保、拆、核**）。',
          en: 'Scope: No matter which metric, report, extraction, reconciliation, messy-data, or urgent request the panel asks about, plug it into one fixed 4-step workflow: **Align → Safeguard → Build → Verify**.'
        },
        zh: '**1）第一步 · 定口径与需求（约 15 秒）**\n拿到需求绝不直接写 SQL，先和需求方确认 5 件事（五问清单）：\n• **时间窗**：按入院、出院、结算还是就诊时间？是否包含在院/未结账记录？\n• **范围与字典**：全院还是某科室？诊断/项目/费用按哪套标准编码（如 ICD-10 主诊断还是含次诊断）？\n• **分子、分母与去重**：按人次还是人数？同病种还是全因？同一患者多张就诊卡怎么归并（EMPI）？\n• **输出形态与颗粒度**：只要汇总指标（均值/中位数/趋势），还是必须提供脱敏明细清单？\n• **时限与频次**：什么时候用、是否需要周期性复用？急件先锁定“最小必看指标”。\n\n**2）第二步 · 保安全与合规红线（约 15 秒）**\n• **先审批**：确认提数/科研审批流程齐全，明确用途与留存期限，不凭口头随意导库。\n• **不扰生产**：绝不在门诊高峰对生产业务库（HIS）跑全表大扫描，优先走**只读备库、CDR 或离线数仓**，并加时间索引过滤、避开高峰窗口。\n• **最小化与脱敏**：只要汇总就不导患者个人明细；确需明细则剥离姓名、身份证号、手机号等敏感字段，按需做去标识化哈希，通过院内受控途径交付。\n\n**3）第三步 · 拆技术实现（约 25–30 秒）**\n固定套用 **“SQL 3 段式 + Python 校验出表”** 骨架：\n• **① 过滤层（CTE）**：按时间范围、有效状态（剔除作废/退费/未出院）和标准编码筛出基础集，只取必要列，禁止 `SELECT *`。\n• **② 计算层（去重/关联/聚合/窗口）**：汇总类用 `GROUP BY`；前后时间间隔/复发类用 `PARTITION BY EMPI` + 窗口函数（`LAG()` / `LEAD()` / `ROW_NUMBER()`）；多表差异核对用 `LEFT JOIN` / `FULL OUTER JOIN`。\n• **③ 校验与输出层（SQL/Python）**：用 Python 或 SQL 查空值、重复主键与逻辑异常（如住院日 ≤ 0、负数费用、极端离群值，单独隔离留痕不私自乱改）；偏态分布补充中位数/分位数防极值拉偏，最后输出清晰报表或图表。\n\n**4）第四步 · 核验交付与沉淀（约 10–15 秒）**\n• **抽样 + 总数双核对**：随机抽查 5–10 条原始记录核对明细，并与统计室/病案室历史月报、同期趋势交叉对账，量级异常立刻回查口径。\n• **留痕说明**：交付物附带**口径说明书**（时间窗、编码范围、过滤条件、去重规则、导数时间、异常条数）并归档 SQL 脚本，做到可追溯、可复现。\n• **高频沉淀**：若属周期性需求，沉淀为参数化 SQL 模板或定时报表脚本，减少重复人工提数。\n\n**常见变体速查（只替换第 3 步算子即可复用）**\n• **总量 / 均值 / 占比类**（住院人次、平均住院日、药占比、费用分布）→ `CTE 过滤` + `GROUP BY` 聚合 + `中位数/分位数` 防极值拉偏。\n• **间隔 / 序列 / 复发类**（30 天再入院率、复诊间隔、首次确诊时间）→ 按 `EMPI` 分组 + `LAG()` / `LEAD()` / `ROW_NUMBER()` 窗口函数。\n• **对账 / 差异排查类**（医保结算核对、收费与医嘱不一致）→ `LEFT JOIN` / `FULL OUTER JOIN` 找差异 + 单据号/金额双向核对。\n• **脏数据 / 缺失数据类**（多卡重复、空编码、异常日期）→ 先做数据画像统计异常占比，再定映射/隔离/人工复核规则并写入报告。\n• **临时加急类**（1 小时后开会要用）→ 在第 1、4 步补一句：**先交付经基础核对的核心汇总数并标明初步口径，细粒度拆解和图表会后补齐**。\n\n**考场 1 句话万能起手式（直接背）**\n**“我会按定口径、保安全、拆实现、做核验四步来交付：先确认时间窗、编码范围、分子分母和交付形式；审批齐全后走只读备库/CDR 并做最小化脱敏；技术上先用 CTE 过滤脏记录，再用 [聚合 / 窗口函数 / 多表关联] 计算指标，配合 Python 做异常值校验与出表；最后抽样 5–10 条并对账历史总数，附上口径说明方便复现。”**',
        en: '**1) Step 1 · Align Definitions & Scope (~15s)**\nNever write SQL before confirming 5 points:\n• **Time window**: admission, discharge, billing, or visit date? Include open/in-house cases?\n• **Scope & coding**: hospital-wide or single dept? Which standard codes (e.g., primary vs. secondary ICD-10)?\n• **Numerator, denominator & dedup**: encounters vs. unique patients? Same-disease vs. all-cause? How are duplicate cards merged (EMPI)?\n• **Output format**: aggregate KPIs only, or de-identified line-level records?\n• **Deadline & cadence**: one-off vs. recurring? For urgent asks, pin down the minimum decision-critical metrics.\n\n**2) Step 2 · Safeguard Systems & Compliance (~15s)**\n• **Authorization first**: verify written approval, stated purpose, and retention rules before extracting.\n• **Protect production**: never run heavy full-table scans on live HIS during peak hours—query a **read replica, CDR, or offline warehouse** with indexed date filters.\n• **Data minimization & de-identification**: omit PII/PHI for summary reports; strip or hash identifiers when approved line-level data is required and deliver via controlled internal channels.\n\n**3) Step 3 · Build in 3 Clean Layers (~25–30s)**\nUse a fixed **SQL 3-stage skeleton + Python sanity check**:\n• **① Filter (CTE)**: slice date window, valid status (exclude cancelled/refunded/unclosed), and standard codes; select only required columns—never `SELECT *`.\n• **② Compute (dedup / join / aggregate / window)**: `GROUP BY` for totals/averages/ratios; `PARTITION BY EMPI` + window functions (`LAG()` / `LEAD()` / `ROW_NUMBER()`) for intervals/readmissions/first events; `LEFT JOIN` / `FULL OUTER JOIN` for reconciliations.\n• **③ Validate & Format (SQL/Python)**: check nulls, duplicate keys, and impossible values (LOS ≤ 0, negative charges, extreme outliers—quarantine and flag rather than silently deleting); add median/percentiles for skewed distributions before generating charts/tables.\n\n**4) Step 4 · Verify, Document & Productize (~10–15s)**\n• **Spot-check + total reconciliation**: inspect 5–10 raw records and cross-check totals against historical monthly reports or Medical Records benchmarks.\n• **Audit trail**: attach a short **definition note** (time window, codes, filters, dedup rule, run timestamp, excluded anomalies) and archive the SQL script for reproducibility.\n• **Template recurring work**: convert frequent requests into parameterized SQL templates or scheduled reports.\n\n**Quick Variant Plug-Ins (swap only Step 3)**\n• **Counts / averages / ratios** (admissions, ALOS, drug ratio, cost distribution) → `CTE filter` + `GROUP BY` + median/percentiles.\n• **Intervals / sequences / recurrences** (30-day readmission, revisit gap, first diagnosis) → `EMPI` partition + `LAG()` / `LEAD()` / `ROW_NUMBER()`.\n• **Reconciliation / mismatch hunting** (billing vs. orders, payer settlement) → `LEFT JOIN` / `FULL OUTER JOIN` + dual ID/amount checks.\n• **Dirty / missing data** (duplicate cards, blank codes, bad dates) → profile anomaly rate first, then apply documented mapping/quarantine rules.\n• **Urgent 1-hour request** → add: **deliver verified headline totals labeled as preliminary scope first; schedule granular splits afterward**.\n\n**One-Sentence Opener (Memorize)**\n**"I deliver any metric request in four steps—align, safeguard, build, and verify: confirm time window, codes, numerator/denominator, and output format; verify approval, query a read replica/CDR, and de-identify; filter via CTE, compute with [aggregation / window functions / joins], and run Python outlier checks; finally spot-check 5–10 records, reconcile against historical totals, and attach a definition note."**'
      }
    ],
    followUps: [
      { zh: '同一个患者在医院办过两张就诊卡（不同 Patient_ID），你怎么避免再入院率算漏？', en: 'What if the same patient registered under two separate hospital card IDs—how do you avoid undercounting readmissions?', answer: { zh: "核心是不能只按单张就诊卡的 `Patient_ID` 分组，而是要先对接医院的患者主索引（EMPI），把同一自然人名下的多张卡号归并成唯一主键再开窗口函数 `LAG()`。如果没有现成 EMPI，我会先基于脱敏后的证件号哈希（配合姓名、性别、出生日期等复合规则）做疑似重复识别与核查标记，并把合并规则写进数据口径说明里和病案/统计同事确认。", en: "You cannot partition solely by a single card `Patient_ID`. First, resolve multiple cards to a single person via the hospital’s Enterprise Master Patient Index (EMPI) before applying `LAG()`. If no EMPI exists, build a deterministic matching layer (e.g., hashed ID number plus composite demographic checks), flag ambiguous pairs for review, and document the dedup rule with medical-records staff so metrics stay consistent." } },
      { zh: '如果科室催着 1 小时后开会要用，你会如何排优先级和沟通预期？', en: 'If they need it for a meeting in 1 hour, how do you prioritize and manage expectations?', answer: { zh: "我会先花 2 分钟和对方确认会议里真正拍板要看的最小核心指标（比如只要全院或某科室总均值和 30 天再入院率，还是需要明细清单），并确认审批流程是否齐全。先在只读备库快速跑出核心汇总数做完基础核对（行数、异常值、正负天数校验）准时支撑开会，同时明确注明“初步口径”，把细粒度拆解或可视化图表放到会后补齐，既不耽误事也不跳过数据核对。", en: "I spend two minutes aligning on the minimum figures actually needed for the meeting (headline totals vs. detailed breakdowns) and verifying data approval. I then run the core query on a read replica, execute fast sanity checks (row counts, negative LOS, missing IDs), and deliver the verified headline numbers on time—clearly noting scope—with granular breakdowns scheduled afterward." } }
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
      { zh: '给一张几千万行的核心生产大表加索引，直接执行 `ALTER TABLE` 会有什么风险？', en: 'What is the risk of directly running `ALTER TABLE ADD INDEX` on a 50-million-row live table?', answer: { zh: "在 PostgreSQL / MySQL 等生产大表上直接执行普通 `ALTER TABLE` 建索引，往往会阻塞写入甚至锁表，早高峰会直接导致挂号、开医嘱等业务排队超时，同时还会拉高磁盘 I/O 和主从延迟。正确做法是先在测试/备库验证索引效果和执行计划，再选择**业务低峰期**执行在线非阻塞方式（如 PostgreSQL 用 `CREATE INDEX CONCURRENTLY`，MySQL 确认在线 DDL 能力），并提前监控空间与锁等待。", en: "Running a blocking `ALTER TABLE` or standard `CREATE INDEX` on a 50M-row live table can lock writes, stall peak outpatient transactions, spike disk I/O, and cause replication lag. Always benchmark the index on staging/replica first, then run non-blocking creation (e.g., PostgreSQL `CREATE INDEX CONCURRENTLY` or online DDL) during an off-peak window while monitoring disk headroom and lock waits." } },
      { zh: '索引是不是越多越好？', en: 'Should we add indexes to every column we query?', answer: { zh: "绝不是越多越好。每个额外索引都会拖慢 `INSERT/UPDATE/DELETE` 写入（因为每次写数据都要同步维护索引树），也会占用更多磁盘和内存缓存空间。一般原则是只给**高频查询的过滤、关联、排序列**且**区分度足够高**的字段建索引，并善用联合索引遵循最左前缀原则、定期清理长期零命中的冗余索引。", en: "Definitely not. Every extra index slows down `INSERT`, `UPDATE`, and `DELETE` operations and consumes disk and buffer-cache memory. Indexes should focus on high-frequency, high-selectivity filter/join/sort columns—preferring well-ordered composite indexes and periodically dropping unused ones." } }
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
      { zh: '对于大段非结构化的医生自由文本病历，你会用什么方法抽取关键字段？', en: 'How would you extract structured fields from free-text clinical notes?', answer: { zh: "我会优先走**“确定性规则打底 + 轻量 NLP/模型补充 + 人工复核”**的分层路线，不盲目全靠大模型。像体温、血压、检验指标、剂量和常见模板段落，先用正则与医学词典规则抽取（快、准、可解释）；针对表述灵活的复杂描述（如手术经过、既往史口语表达），再用本地部署的实体识别模型或小参数开源 LLM 结合 JSON Schema 约束抽取，并强制保留原文句段偏移位置，方便医生或质控员快速核对。", en: "I use a layered pipeline: deterministic rules first, local NLP/LLM second, human review last. Structured patterns like vitals, dosages, and template headings are extracted reliably via regex and clinical dictionaries. For nuanced free text (e.g., operative narratives or informal history), a local NER model or compact LLM with strict JSON Schema output extracts fields while preserving source-span offsets for quick clinician verification." } }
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
      zh: '我之前在**北京智源人工智能研究院**实习时就开发过一套面向部门的「网页内容监控系统」，用于自动监测目标信息变更并推送高价值动态；同时在 **Stuverse** 团队项目里也实践了“逻辑软删除留痕 + `chat-contracts.md` 接口契约文档 + `test_realtime.py` 自动化测试”的工程习惯。如果要给医院写一套跨系统定时对账或异常监控工具，我会坚持“简单稳健、好排错、好交接”：拆分为四个清晰模块——① 只读限流采集层（通过只读库或标准接口分页拉取，绝不拖垮在线业务库）；② 规则比对层（配置化定义对账字段和容差，把业务规则与底层存储解耦）；③ 告警与留痕层（差异先落 PostgreSQL 审计表，按严重级去重推送并附带精确单据号，异常记录只标记状态不物理硬删）；④ 运行监控与交接层（密钥走环境变量、加任务心跳和异常告警防止半夜静默挂掉，同时补齐自动化测试和简明运维文档，方便信息中心同事接手）。',
      en: 'During my **BAAI** internship, I built a departmental web content monitoring system to track updates and push actionable alerts, and in **Stuverse** I practiced soft-delete auditability, contract-first docs (`chat-contracts.md`), and automated testing (`test_realtime.py`). For an internal hospital reconciliation/alerting tool, I would apply the same lean, resilient design across four modules: (1) rate-limited read-only extractors hitting read replicas so live systems are never impacted; (2) a decoupled rule-diff engine separating business checks from storage; (3) PostgreSQL audit storage with deduplicated, severity-tiered alerts citing exact record IDs and soft-delete status flags; and (4) env-isolated secrets, heartbeat monitoring to catch overnight failures, automated tests, and clear handoff documentation for teammates.'
    },
    followUps: [
      { zh: '如果定时任务本身半夜挂了，怎么确保第二天一早你能发现？', en: 'If the cron job itself crashes overnight, how do you guarantee you notice by morning?', answer: { zh: "我会给定时任务加**“双向监控（心跳 + 死信告警）”**，而不只依赖“出错才发消息”——因为进程直接挂掉时它自己发不出报错。具体做法是每次任务成功跑完后向监控表或轻量探针写一条成功心跳（包含时间戳、处理条数、耗时）；另外配一个独立的巡检告警，一旦超过预期周期（比如早 7 点前）没收到成功心跳，或者单次耗时/数据量突变为 0，立刻推送告警提醒值班人员。", en: "Do not rely only on exception alerts—a dead cron job cannot send its own crash notice. Implement dead-man’s-switch heartbeat monitoring: every successful run records a timestamp, row count, and duration, and a separate lightweight check alerts on-call staff automatically if no success heartbeat arrives before the expected deadline (or if processed count suddenly drops to zero)." } }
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
      zh: '实事求是地说，我目前的 AI 框架实践主要来自澳大利亚国立大学（ANU）高级机器学习课的两项深度课程实验，主力框架是 **PyTorch** 和 **Hugging Face Datasets**，这两项实验非常扎实地锻炼了我的“定量对比验证”方法：第一项是 **NanoGPT 短故事生成**——基于约 29.92M 参数的 baby-GPT，在 RTX 4080L 上累计跑了约 90 小时，固定 ROCStories 测试集做了 **17 组不同语料混合配比实验**（清洗并截断 TinyStories / WritingPrompts 至前 5 句），把全量评测困惑度 PPL 从 **26.34 稳步降到 21.23**；过程中我还实测发现，把模型扩宽到 `n_head=8, n_embd=400` 会让单步迭代从 **200ms 暴涨到 1300ms** 却效果不佳，于是果断止损，同时对比出抽样验证 loss 与全量测试存在偏差，人工归类了重复短语、人称错乱、逻辑矛盾和突兀结尾 4 类坏例。第二项是 **Flow Matching 与 MeanFlow 实验**——在 3 种分布 × 4 种参数化 × `D=2/8/32` 维下系统验证了高维稳定性，并做了“加宽 MLP（256→1024）与时间步偏移”的算力成本消融对比。这段训练让我懂得：做 AI 验证不是跑通 Demo 就完事，而是靠规范清洗、控制变量、算力账和人工坏例审阅得出客观结论。',
      en: 'To be completely candid, my AI framework hands-on work so far comes from two rigorous graduate coursework experiments at ANU using **PyTorch** and **Hugging Face Datasets**, which strongly trained my validation discipline. First, in **NanoGPT story generation** (29.92M-parameter baby-GPT, ~90 hours on an RTX 4080L), I ran **17 controlled corpus-mixing trials** (cleaning and truncating TinyStories & WritingPrompts to 5 sentences while holding ROCStories test fixed), reducing full-test perplexity from **26.34 to 21.23**. I also caught a costly dead end—widening to `n_head=8, n_embd=400` blew iteration time from **200ms to 1300ms** without meeting targets—discovered divergence between sampled val loss (`2.9978`) and full-test evaluation, and categorized 4 concrete error modes (repetition, character/pronoun drift, contradictions, abrupt endings). Second, in **Flow Matching & MeanFlow**, I benchmarked 3 distributions × 4 parameterizations across `D=2, 8, 32` plus width/timestep-shift rescue ablations and step-count trade-offs. Both taught me to validate AI empirically using controlled grids, compute costs, and manual error audits.'
    },
    followUps: [
      { zh: '你刚才提到 NanoGPT 抽样验证 loss（2.9978）和全量测试集 PPL（21.23）存在偏差，这在医院做 AI 工具验收时给你什么启发？', en: 'You mentioned sampled val loss (2.9978) diverged from full-test PPL (21.23) in NanoGPT—how does that guide how you would validate an AI tool in a hospital?', answer: { zh: "最大的启发是**绝不能只拿小样本抽查或演示 Demo 的漂亮分数当验收结论**。在 NanoGPT 里抽样验证 loss 只看了一小部分 batch，显得比全量 `ROCStories` 测试集更乐观；放到医院评估 AI 工具也一样，如果只挑 10 条干净示例或厂商预设演示跑一遍，真实全院复杂病历、缩写和多病种边界一上来就会暴露问题。所以验收必须固定全量脱敏测试集、跑完真实边界样本，并把具体坏例逐类列出来给科室看。", en: "The biggest lesson is never trusting optimistic spot checks or curated demos for acceptance decisions. In NanoGPT, in-training sampled validation loss looked better than full-test evaluation on all of `ROCStories`. Likewise, in a hospital, evaluating an AI tool on 10 clean prompts hides messy abbreviations and edge cases—so acceptance must use a complete, fixed de-identified test set plus a categorized bad-case review." } },
      { zh: '这两个项目本质上是课程作业，如果科室让你去评估一个现成的第三方 AI 工具，你会按什么步骤开展？', en: 'Since those two were graduate coursework experiments, how would you structure an evaluation of an off-the-shelf vendor AI tool for our hospital?', answer: { zh: "我会按五步务实配合：① 先和科室对齐痛点与成功/底线指标（安全、准确、耗时、人工复核方式），确认数据不出内网与脱敏要求；② 准备一套贴合真实业务的脱敏评测集（含常规题、边界难例和无依据陷阱题）；③ 在隔离测试环境同口径横向试跑，记录准确率、严重错误率、响应延迟和资源消耗；④ 人工抽样复核典型坏例，区分偶发问题还是系统性短板；⑤ 输出客观的利弊与成本报告，供科室领导决策是否试点。", en: "I follow five pragmatic steps: (1) align with the department on the exact pain point, pass/fail thresholds, and intranet/de-identification rules; (2) build a realistic de-identified test set including edge cases and unanswerable traps; (3) run blind evaluations in an isolated sandbox tracking accuracy, severe errors, latency, and hardware footprint; (4) manually categorize failure modes; and (5) deliver an honest pros-and-cons report to leadership." } }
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
      zh: '虽然我此前还没在医院实际落地过 RAG，但结合我在 Stuverse 团队项目里接触并合并过队友基于 PostgreSQL 的检索模块、以及我自己在 ANU 做多组对照实验的经验，如果要协助科室验证一个「院内制度/医保政策问答助手」，我会踏实走五步：第一，先收敛低风险范围，只做制度和政策条文辅助查询，明确标注“以原文为准”；第二，抓好文档预处理和版本元数据，在数据库里记录每份政策的版本号和生效日期，从源头过滤过期条文；第三，内网私有化选型尽量轻量可控（例如利用 PostgreSQL 同时做权限/元数据过滤和检索，搭配本地开源模型），强制模型给出原文条款出处、查不到直接拒答；第四，像我做 NanoGPT 评测那样，整理几十到一百条真实问题和无答案陷阱题，不靠抽样碰运气，而是看全量召回、幻觉率和响应速度；第五，先给小范围同事试用收集纠错，把实测数据和问题清清楚楚汇报给科室领导做决策。',
      en: 'While I have not yet built a hospital RAG in production, drawing on my PostgreSQL experience in Stuverse (where I also reviewed/merged a teammate’s retrieval branch) and my controlled-benchmarking habits from ANU coursework, I would approach a policy/SOP RAG PoC in five pragmatic steps: (1) narrow scope to lower-risk reference lookup clearly labeled as assistive; (2) clean PDFs/tables and tag `version` and `effective_date` in the database so expired rules are filtered out; (3) keep on-premise infrastructure lean (combining relational permission filtering, keyword + vector retrieval, and a local model) with mandatory clause citations and explicit abstention; (4) evaluate on a full curated test set including unanswerable traps rather than optimistic spot checks; and (5) pilot with a small group to log errors and give leadership an honest, data-backed recommendation.'
    },
    followUps: [
      { zh: '如果一份医保政策下个月更新了新版本，旧文档怎么处理才不会干扰回答？', en: 'When an insurance policy is revised next month, how do you prevent stale chunks from polluting answers?', answer: { zh: "核心是在数据库元数据里做好**版本生命周期管理**，绝不能简单追加新文档。每份政策入库时都带上 `doc_id`、`version`、`effective_date` 和 `status`（`active` / `archived`）；新版本生效时，原子切换旧版状态为 `archived`（保留记录便于追溯历史报销，但不硬删），检索阶段在 SQL 层**先过滤 `status = 'active'` 且处于有效期内**再做相似度排序，避免旧政策切片污染答案；同时支持按就诊日期回溯对应时期的历史版本。", en: "Enforce version lifecycle metadata rather than blindly appending files. Tag every document with `doc_id`, `version`, `effective_date`, and `status` (`active`/`archived`). When a policy updates, mark older versions `archived` (never hard-deleting, so historical claims stay auditable) and apply SQL pre-filtering on `status = 'active'` and date validity before vector ranking—while still allowing historical lookups by visit date." } },
      { zh: '如何处理 PDF 里跨页的复杂医保目录表格？', en: 'How do you handle complex multi-page tables in policy PDFs?', answer: { zh: "普通按字数切块会把跨页表格切碎、丢失表头语义。处理时我会先用版面感知的 PDF 解析工具（如表格识别解析器转为 Markdown 或 HTML 表格），**识别并合并跨页续表、在续表切片里补回重复表头**；同时按逻辑行或完整子表单独建块，保留所属章节路径与页码元数据，这样检索到某一行医保报销比例时模型依然清楚它对应的列含义和适用前提。", en: "Naive fixed-length chunking destroys table headers across page breaks. I use layout-aware PDF/table parsing to extract tables as structured Markdown/HTML, detect and stitch continued multi-page tables, repeat the header row in every sub-chunk, and attach section path + page-number metadata so retrieved reimbursement rows never lose column context." } }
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
      { zh: '如果用另一个大模型（LLM-as-a-Judge）来评测幻觉，裁判模型本身也会出错怎么办？', en: 'If you use LLM-as-a-Judge to score hallucinations, how do you guard against the judge model making mistakes?', answer: { zh: "裁判模型自己也会产生偏见或漏判，所以**绝不能单靠一个 LLM-as-a-Judge 当唯一标准**。我会做三层校准：① 硬事实和引用真实性交给确定性代码（正则核查引用原文是否存在、关键数字/编码是否一致）；② 先用小批人工专家标注的“金标准集”测一下裁判模型本身和医生判断的一致率，并用不同家族模型或双向对比减少偏好误差；③ 涉及高风险或临界结论，最终仍保留人工盲评抽检兜底。", en: "Because judge models have their own blind spots and biases, never trust one judge alone. Layer three checks: (1) use deterministic code for factual/citation verification (exact span match, code/number checks); (2) calibrate the judge against a clinician-labeled gold set to measure agreement (and swap/cross-check model families); and (3) keep blind human spot audits for high-risk or borderline outputs." } }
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
      zh: '我对“算力受限时不能盲目堆大模型”有很直观的切身体会：之前做 **NanoGPT** 课程实验时，只是把模型扩宽了一点（从 6 头 384 维调到 8 头 400 维），单步训练耗时就从 **200ms 暴涨到 1300ms** 却没达到预期；在 **Flow Matching** 里把 MLP 宽度从 256 扩到 1024 算力变贵，效果依然比不过选对参数化的默认宽度模型。放到医院内网算力有限、数据不能出院的前提下，我的思路很务实：第一，按任务量体裁衣——能用确定性规则或轻量小模型解决的分类/核对任务，绝不硬上大模型；第二，确需本地开源大模型时，先算清显存账（比如单张 24G 卡适配 7B/8B FP16 或 14B INT4 量化，并留出上下文 KV Cache 余量），验证阶段用 Ollama 快速拉起、并发压测可用 vLLM 暴露内网接口；第三，坚持用同一套院内脱敏评测集实测量化前后的精度变化、首字延迟和吞吐，把硬件开销和效果如实汇报给科室。',
      en: 'I learned firsthand not to blindly throw compute at problems: in my **NanoGPT** experiment, slightly widening the model (`n_head=8, n_embd=400`) spiked step latency from **200ms to 1300ms** without meeting targets; in **Flow Matching**, widening the MLP (`256 → 1024`) raised compute cost while still trailing a better-parameterized baseline. Under tight hospital GPU budgets and strict on-prem residency, I apply the same pragmatism: first, use deterministic rules or compact models wherever LLMs aren’t necessary; second, when a local LLM is needed, do explicit VRAM math (e.g., 7B–8B FP16 or 14B INT4 quantized on a 24GB GPU with KV-cache headroom), prototyping with Ollama and load-testing via vLLM behind an intranet API; third, benchmark FP16 vs. quantized accuracy and latency on the same de-identified eval set so the team sees the honest cost-performance trade-off.'
    },
    followUps: [
      { zh: '医院要求处理长达 1 万字的完整住院病程记录，显存突然 OOM 怎么优化？', en: 'If a full inpatient chart hits 10,000+ tokens and triggers GPU OOM, how do you optimize it?', answer: { zh: "我会按“先减无效上下文、再降显存占用”四步优化：① **先结构化过滤/分段摘要**：万字病程里往往有很多重复模板内容，先按病程日期和章节去重或做分层 map-reduce 摘要，不必整篇硬塞进单次请求；② **限制并发与开启 KV Cache 量化/PagedAttention**（如 vLLM）；③ **权重适度量化**（如 FP16 → INT8/AWQ INT4）并控制 `max_model_len`；④ 对超出单卡预算的极长文本明确提示分块处理，并实测精度损失在可接受范围内。", en: "Attack unnecessary context first, then VRAM footprint: (1) deduplicate boilerplate headers and use section-aware chunking or hierarchical map-reduce summarization rather than stuffing 10k raw tokens at once; (2) cap concurrency and enable PagedAttention / KV-cache quantization in vLLM; (3) test INT8/AWQ INT4 weight quantization with realistic `max_model_len`; and (4) benchmark accuracy retention on long notes before rolling out." } }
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
      { zh: '如果一个验证项目投入了两周，最终发现效果达不到临床门槛，你会怎么向领导汇报？', en: 'If a two-week PoC turns out not to meet clinical thresholds, how would you report that "negative" result to leadership?', answer: { zh: "我会把“未达标”当成**有价值的客观结论**及时、坦诚地汇报，而不是遮掩拖延。汇报分三块：① 清晰亮结论——“在当前数据、硬件和业务阈值下，方案暂不建议进入临床试点”；② 摆硬证据——列出对照测试结果、响应耗时和具体坏例（例如幻觉或漏检集中在哪类文本），说明差在哪里；③ 给务实下一步——建议低成本替代方案（如先用确定性规则/模板）、补齐哪类数据再测一轮，还是直接止损暂停，帮科室避免盲目投入预算。", en: "I treat a negative PoC result as a high-value decision—saving the hospital from a costly mistake. I report it clearly in three parts: (1) direct verdict (\"not ready for clinical pilot under current data/hardware constraints\"); (2) objective evidence—metrics, latency, and specific bad cases explaining where it fell short; and (3) pragmatic options—fall back to simpler rules/templates, fix a data gap and retest, or stop cleanly." } }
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
      { zh: 'RAG 和微调可以结合使用吗？请举一个医疗场景的例子。', en: 'Can RAG and fine-tuning be combined? Give a concrete hospital example.', answer: { zh: "可以，两者正好互补：**RAG 解决“知识常新、要溯源、少编造”，微调（如 LoRA）解决“学固定输出格式、专科术语习惯和推理风格”**。比如做“出院小结辅助草稿”或“医保病案质控”时，可以用 RAG 动态检索最新医保政策与患者当次脱敏诊疗依据（保证政策随时更新且可引用条款），再用脱敏示范文本做轻量微调，让模型稳定输出医院规定的规范病历格式和简洁表述风格。", en: "Yes—they complement each other well: **RAG handles fast-changing factual grounding and citations, while fine-tuning (e.g., LoRA) teaches stable output formatting, clinical shorthand, and task style.** For instance, in discharge-summary drafting or DRG coding support, RAG pulls the latest policy clauses and encounter facts, while lightweight fine-tuning ensures the output consistently follows the hospital’s exact note structure and tone." } }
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
      { zh: '自由文本病历里医生有时会手写患者家属电话或真实姓名，纯正则漏脱敏怎么办？', en: 'Clinicians sometimes type a family member’s name or phone inside free-text notes—how do you catch what regex misses?', answer: { zh: "纯正则对固定格式（11 位手机号、18 位身份证）好用，但对口语化姓名、亲属电话分隔写法或地址很容易漏。实践中会采用**“规则正则 + 本地 NER 命名实体模型 + 上下文关键词校验 + 人工抽检”**的多层防线：先正则抹掉明确号码和证件，再跑中文医疗 NER 模型识别人名、地名、机构名，同时留意“联系/家属/电话/住址”周围的文本窗口，最后对脱敏结果做定期人工抽样回看并把漏网模式补回评测集；且即使脱敏后，测试数据依然留在内网隔离环境。", en: "Regex catches fixed patterns (IDs, standard phone numbers) but misses informal names or obfuscated numbers. Combine layered defenses: regex first, a local Chinese NER model for names/addresses/orgs, context-window rules around words like \"contact/family/phone,\" and periodic manual audits feeding missed cases back into tests—while still keeping de-identified data strictly inside the hospital intranet." } }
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
      { zh: '为什么医院很多时候不直接从 HIS 里查科研数据，而是要建 CDR？', en: 'Why do hospitals build a CDR instead of running research and AI queries directly against HIS?', answer: { zh: "核心原因有两个：**一是保障生产稳定**——HIS 承载全院挂号、收费、医嘱等高并发实时交易，直接跑大范围聚合查询或 AI 抽取会锁表抢资源、拖慢门诊；**二是统一视图与口径**——HIS 里数据按业务流程分散且偏向当前态，而且医院还有 EMR、LIS、PACS 多厂商异构系统。通过 CDR 汇聚清洗、对齐主索引（EMPI）和历史快照后，才能形成 360° 患者视图并安全地支撑统计、科研和评估测试。", en: "Two main reasons: (1) **production safety**—HIS handles live registration, billing, and orders, so heavy analytical or AI queries could lock tables and stall clinics; (2) **unified clinical view**—operational data is fragmented across vendor silos (HIS/EMR/LIS/PACS) and tuned for transactional state. Consolidating into a CDR with EMPI alignment and historical snapshots yields a clean 360° view for reporting, research, and evaluation." } }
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
      { zh: '不卑不亢、坦诚承认：绝不装懂或编造“提前学过医院系统”，直说自己还没接触过院内真实生产系统，需要入职后虚心向前辈请教', en: 'Be 100% honest without sounding apologetic—never fake prior hospital system experience; state clearly you will learn humbly from senior staff' },
      { zh: '亮出可迁移的扎实底子：① 建行两年强合规金融系统测试验收与一线服务经验（懂流程纪律、留痕与用户沟通）；② 扎实的编程、PostgreSQL 数据库与全栈实操交付能力；③ 严谨的定量实验与排障习惯', en: 'Highlight genuine transferable strengths: (1) 2 years of regulated payment UAT & frontline service at CCB; (2) hands-on coding, PostgreSQL, and full-stack delivery; (3) disciplined quantitative evaluation & debugging' },
      { zh: '给出务实踏实的入职上手态度：先从日常工单、测试验收、基础提数和系统维护跟着前辈踏实学起，不眼高手低，一步步摸透医院真实业务', en: 'Close with a grounded ramp-up mindset: start humbly on routine tickets, UAT, SQL reporting, and maintenance until you master real hospital workflows' }
    ],
    answer: {
      zh: '非常坦诚地说，我目前确实没有医院信息化实习经历，也还没实际接触过医院内部的生产系统，这是我入职后最需要虚心向前辈请教和补课的地方。但我对自己能快速上手、踏实干好活很有信心，主要有三点实在的支撑：第一，我有**可迁移的强合规系统测试与一线服务经历**——在中国建设银行北京分行工作两年，参与了跨行支付金融系统的流程梳理、多阶段测试验收和上线前问题闭环，也在一线处理过大量非技术客户咨询，深刻懂得“规范流程、严谨留痕、服务好业务方”的底线；第二，我有**扎实的跨界自学和动手执行力**——从英语专业跨考并完成 ANU 计算机硕士，在 Stuverse 团队项目里重点完成了多对多建表、Posts 分页与逻辑软删除、带 60 秒一次性 Ticket 鉴权的 WebSocket 实时聊天与测试，也在智源实习开发了网页内容监控系统；第三，我心态非常务实，入职后先沉下心从日常工单、测试验收、基础提数和系统维护跟着前辈学起，不眼高手低，一步一个脚印把医院业务摸透。',
      en: 'I want to be completely honest: I have not interned in a hospital IT department yet and have not worked hands-on with live hospital systems—that is the #1 area where I will learn humbly from senior colleagues. Still, I am confident I can ramp up fast and contribute reliably for three grounded reasons: first, I bring transferable experience from two years at China Construction Bank Beijing Branch, where I supported cross-bank payment system workflow mapping, staged UAT, and daily frontline service—instilling strict compliance and user-service habits; second, I have proven fast learning and hands-on delivery, transitioning into ANU’s Master of Computing, deepening Stuverse’s multi-table schema, soft-delete Posts API, and secure ticket-authenticated WebSocket realtime chat, plus building BAAI’s internal web monitor; third, I have a grounded attitude—eager to start from foundational testing, data support, and routine operations until I master the hospital’s real workflows.'
    },
    followUps: [
      { zh: '如果入职前三个月让你先做枯燥的日常运维工单和基础 SQL 报表，还没安排你做 AI，你能接受吗？', en: 'If your first three months focus mostly on routine support tickets and SQL reports rather than AI, would you be okay with that?', answer: { zh: "完全能接受，而且我觉得这恰恰是最扎实合理的起步节奏。我目前确实没有医院信息化实习经历，如果不先通过日常工单、基础维护和 SQL 报表把院内系统表结构、业务流转和临床痛点摸透，上来就算做 AI 验证也容易脱离实际、添乱。把前三个月的基础支撑干稳、干细，既是新人该有的本分，也是后续提出靠谱改进建议的前提。", en: "Absolutely—I see that as the healthiest way to onboard. Since I do not have prior hospital IT experience yet, diving into AI without first learning the real tables, workflows, and frontline pain points through support tickets and SQL reporting would only produce disconnected solutions. Delivering rock-solid foundational work comes first." } }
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
      { zh: '如果一位相熟的临床主任私下微信发消息让你帮忙查一下某位熟人的病历或导出一份患者清单，你怎么处理？', en: 'What if a friendly department chief texts you privately asking for a quick patient record lookup or spreadsheet without formal approval?', answer: { zh: "一定礼貌但坚定地守住底线，**绝不私下跳过审批查数据或导清单**。我会温和回应对方：“主任，理解您这边着急，但医院患者信息有严格的权限与审计规定，微信私发也不安全，我没法直接调取导出。您方便的话走一下院内OA/提数审批单（或按急诊合规流程备案），单子一到我立刻优先帮您把数据核好。”这样既守住合规和双方安全，又表达出积极配合办事的态度。", en: "Be polite, cooperative, and completely firm on compliance—never pull or send patient data through private chat without authorization. Say: \"Director, I understand it’s urgent, but hospital privacy and audit rules forbid pulling or messaging patient records without formal approval. If you submit the quick intranet request/approval, I will prioritize verifying it the moment it lands.\" That protects both the patient and the clinician." } }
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
      { zh: '你刚才提到“闭环管理”，能举一个医院里的闭环例子吗？', en: 'You mentioned "closed-loop management"—can you give a concrete clinical example?', answer: { zh: "最经典的例子是**“检验危急值闭环”或“医嘱执行闭环”**：以危急值为例，不是 LIS 检出异常值发条短信就算完，而是要完整追踪“仪器检出异常 → 检验科复核确认 → 自动推送至医生/护士站并强提醒 → 临床查看签收并记录处置措施 → 超时未确认自动升级提醒”，每一步都有明确责任人、时间戳和状态记录，确保零漏诊、可追溯。", en: "A classic example is the **critical lab-value closed loop**: it does not stop at sending an SMS from LIS. It tracks the full lifecycle with timestamps and owners—analyzer flags critical value → lab tech verifies → alert pushes to clinician workstation → clinician acknowledges and logs clinical action → auto-escalation if unacknowledged past SLA—guaranteeing nothing slips through the cracks." } }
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
      { zh: '为什么很多老医院现在依然大量使用 HL7 v2，而不是全部立刻换成 FHIR？', en: 'Why do most hospitals still rely heavily on HL7 v2 rather than replacing everything with FHIR overnight?', answer: { zh: "核心是**稳定性、改造成本和多厂商生态惯性**。医院里大量运行多年的老 HIS、LIS、检验仪器和集成中间件早已基于 HL7 v2 稳定跑通了全院核心流程，牵一发而动全身；如果强行一次性全换成 FHIR，需要多家厂商同步重构接口、停机验证成本和医疗安全风险都极高。所以现实中通常是“存量核心业务继续稳跑 HL7 v2，新上移动端、互联网医院或跨院互通接口逐步引入 FHIR”。", en: "Stability, retrofit cost, and multi-vendor reality. Legacy HIS, LIS, and lab analyzers have run reliably on HL7 v2 for years, and replacing everything at once carries huge vendor change-order costs and clinical downtime risk. In practice, hospitals keep HL7 v2 steady on core internal pipes while adopting FHIR incrementally for new mobile, internet-hospital, and interoperability APIs." } }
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
      { zh: '如果检查了 10 分钟发现是市医保局外部专线超时导致挂号结算卡死，院内怎么应对？', en: 'If after 10 minutes you confirm the municipal medical insurance external line is timing out, what should the hospital do?', answer: { zh: "第一步立刻把“院内故障”和“外部专线故障”边界定清并留存报错日志/时间戳；第二步马上向科室主管汇报，同步联系市医保局运维与运营商核查线路及恢复预期；第三步第一时间配合窗口与临床切换**应急预案**（比如通知导诊安抚患者、启用本地自费/挂账登记流程待医保恢复后补结算，避免门诊大厅拥堵瘫痪）；第四步线路恢复后协助做好对账补结算核查，确保不漏单不重扣。", en: "First, confirm the external boundary with raw logs and timestamps. Second, escalate immediately to the IT lead and contact the municipal insurance bureau/telecom carrier for an ETA. Third, coordinate with frontline registration and clinics to activate the contingency workflow (clear patient signage, temporary self-pay/deferred settlement so visits keep moving without lobby gridlock). Fourth, once restored, verify reconciliation and back-settlement to prevent duplicate charges or dropped records." } }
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
      { zh: '如果核实后发现其实是临床科室自己录错了基础数据导致报表异常，怎么沟通才不伤和气？', en: 'What if the investigation reveals the clinic entered the source data incorrectly—how do you tell them constructively?', answer: { zh: "核心原则是**“对事不对人、给台阶、帮省事”**，绝不在群里直接点名批评科室录错。我会先私下把具体异常记录编号、截图和正确规则整理清楚，温和同步给科室对接老师：“老师，我们核对了一下，报表数字对不上是因为有几条记录录入了非标准格式，这很容易在忙的时候手滑，我把明细标出来方便咱们修正；后面我也可以看看能不能在系统里加个下拉字典或校验提示，帮大家省得再返工。”", en: "Keep it collaborative and blame-free—never call out a clinic publicly in a group chat. Share the exact record IDs privately with calm empathy: \"We traced the mismatch to a few records with non-standard entries—super easy to slip during busy clinics. Here’s the short list to fix, and afterward we can check whether adding a dropdown or validation hint helps prevent rework for your team.\"" } }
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
      { zh: '如果其中一家厂商坚持“改接口要额外收几万块二次开发费”，你怎么向上汇报并处理？', en: 'What if one vendor insists fixing the interface requires a paid change order—how do you escalate and handle it?', answer: { zh: "我不自己拍板也不和厂商硬吵，而是拿**事实与合同依据**整理一页清晰简报向上汇报：附上原接口文档条款、失败报文证据、明确界定这次异常属于“历史缺陷修复”还是“新增需求范围”。如果是合同约定范围内的 Bug 却变相收费，就建议由主管和采购/信息科出面依据合同 SLA 交涉；如果确属新需求，则同步评估费用合理性、临床收益和是否有低成本临时替代方案，交由领导决策。", en: "Never argue emotionally or commit to costs unilaterally. Bring leadership a concise one-page brief with the interface spec, failing payload logs, and contract wording distinguishing a warranty bug from a true scope change. If it is clearly a defect within existing scope, escalate through procurement/IT management against SLA terms; if genuinely new scope, present cost vs. clinical value alongside any low-cost workaround." } }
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
      zh: '我最实在的快速学习例证，是从英语本科和银行职场跨入 ANU 计算机硕士，并在短时间内啃下多个全新技术模块。比如在 **Stuverse** 项目里，原本大家只做了基础 REST 聊天，为了实现真正的实时推送和未读红点提醒，我需要从头搭一套安全可靠的 WebSocket 实时通道。我没有盲目乱改，而是先查官方文档梳理 WebSocket 鉴权安全隐患（避免把长期 Bearer Token 裸露在 URL 里），拆解出“HTTPS 签发 60 秒一次性 Ticket + SHA-256 哈希存 PostgreSQL + 连接管理器 + 前端 `ChatProvider` 自动换票重连”的清晰设计，同步写出 `chat-contracts.md` 接口契约文档和 `test_realtime.py` 自动化测试，最终顺利和队友的 Chat Foundation 分支合并跑通。同样，在完全陌生的 **Flow Matching / MeanFlow** 课程实验中，我也通过精读论文 + 搭对照实验矩阵快速吃透了高维失效机理。加上英语专八读一手技术文档毫无障碍，这能帮我入职后快速跟上医院的既有业务和新工具。',
      en: 'My clearest proof of rapid learning is transitioning from an English degree and banking into ANU’s Master of Computing and owning unfamiliar engineering modules end-to-end. In **Stuverse**, when we needed real-time messaging beyond basic REST, I researched WebSocket auth pitfalls (avoiding exposing long-lived Bearer tokens in WS URLs), designed and built the `realtime/` package using 60-second one-time SHA-256 hashed tickets in PostgreSQL, wrote `chat-contracts.md` and `test_realtime.py`, and implemented the React Native `ChatProvider` with unread red-dot notifications and auto-reconnection. Likewise, for **Flow Matching & MeanFlow**, I rapidly turned research papers into a 32-page empirical benchmark. Combined with TEM-8 fluency for reading primary technical docs, I can ramp up smoothly on unfamiliar hospital workflows and tools.'
    },
    followUps: [
      { zh: '平时你是怎么跟进 AI 框架和行业新技术动态的？最近学到的一个实用工具是什么？', en: 'How do you keep up with fast-changing AI frameworks? Name one practical tool or technique you learned recently.', answer: { zh: "我英语专八读一手资料无障碍，平时主要靠看官方文档、开源仓库 Release/Issue 以及实操跑通最小实验来跟进，而不是只刷二手公众号总结。最近一个具体收获是在 **ANU 高级机器学习课和 Stuverse 联调**里，我进一步把 **PostgreSQL 原子更新（单条 `UPDATE ... RETURNING` 保证并发一次性消费 Ticket）** 和 **MeanFlow 区间平均速度建模** 这类方法从文档/论文落到代码对比里，加深了对“工程简洁可靠性”和“算力成本权衡”的理解。", en: "With TEM-8 English, I rely primarily on official docs, open-source release notes/issues, and small hands-on experiments rather than second-hand summaries. Recently, during **Stuverse** and **ANU coursework**, I applied two concrete patterns: single-statement atomic PostgreSQL updates (`UPDATE ... RETURNING` for strict one-time WS ticket consumption) and MeanFlow interval-velocity comparisons—sharpening both concurrency safety and compute-cost trade-off judgment." } }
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
      { zh: '如果发现某个需求本身其实不需要 AI，用 EMR 里的固定模板快捷键就能更快解决，你会怎么建议？', en: 'What if you discover a simple EMR template macro solves the doctor’s pain faster than AI—what would you recommend?', answer: { zh: "我会非常坦诚地**建议先用固定模板快捷键，不上 AI**！技术是用来解决临床痛点的，不是为了追时髦硬套大模型。如果一个确定性的模板宏就能 1 秒解决、零幻觉、零 GPU 成本、零维护负担，那它就是比 AI 更好的方案。我会把两种方案的耗时、准确性和运维成本摆出来给科室参考，并记入需求台账——省下来的算力和精力留给真正需要语义理解的高价值场景。", en: "I would enthusiastically recommend the simple EMR template macro instead of AI! Engineering exists to solve clinical problems, not force LLMs everywhere. If a deterministic macro solves it in one second with zero hallucination, zero GPU cost, and zero maintenance overhead, that is objectively the superior solution—saving AI effort for genuinely complex unstructured problems." } }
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
      zh: '选择医院信息中心是我结合过往经历认真权衡后的决定。之前在**建行北京分行**做客户经理的两年，我一方面很认可服务真实公众带来的踏实感，另一方面在参与**跨行支付金融系统测试验收**时发现，比起做销售，我更喜欢用扎实的技术和严谨的流程去保障公共服务系统平稳运转——这也是我下定决心去澳大利亚国立大学读计算机硕士的原因。医院信息中心既是高价值的公共服务机构，又能把我过去积累的“编程与数据库能力、严谨的系统测试与 AI 实验习惯、一线服务沟通和跨部门协作”全部用起来。我的三年规划很踏实、不画大饼：第一年虚心跟着科室前辈学透院内既有系统、业务流程与数据安全规范，踏实做好日常工单、提数报表、测试验收与基础运维，做到零马虎；第二年能独当一面承接科室的数据处理脚本、内部小工具开发，并在科室需要时务实做好 AI 工具调研与小范围验证评估；第三年成长为科室里靠谱、省心、临床和同事都愿意对接的技术骨干。',
      en: 'Choosing a hospital information center is a deliberate decision tying my background together. During two years at **CCB Beijing Branch**, I valued serving everyday people—and while supporting **cross-bank payment system UAT**, I discovered I enjoy keeping essential public systems reliable far more than retail sales, which drove me to pursue my Master of Computing at **ANU**. A hospital information center unites all my strengths—coding/databases, disciplined testing & experimentation, frontline empathy, and cross-department teamwork—in a meaningful public mission. My 3-year plan is grounded and realistic: in Year 1, learn the hospital’s real workflows and data-security rules humbly from senior staff while delivering rock-solid support, testing, and SQL reporting; in Year 2, independently own internal tooling, data tasks, and pragmatic small-scale AI tool evaluations as needed; and in Year 3, become a dependable, trusted backbone engineer bridging clinical needs and technical execution.'
    },
    followUps: [
      { zh: '医院信息中心的薪资可能不如一线互联网大厂高，你介意吗？', en: 'Compensation in public hospitals can be lower than big tech firms—how do you think about that?', answer: { zh: "我事先了解过公立医院和互联网大厂的薪酬结构差异，也认真权衡过才投递的。之前在建行工作两年，我清楚稳定公共平台带来的踏实感、职业成长和长期价值——比起短期高薪但高波动、纯做商业流量的工作，我更看重**这份岗位能让我长期扎根公共医疗服务领域，同时把工程、测试验收、沟通和服务能力沉淀下来**。所以薪资方面我心态很平和，也做好了长期投入的准备。", en: "I researched public-hospital compensation ahead of time and applied deliberately. Having worked two years at CCB, I value stability, meaningful public service, and steady long-term skill growth over short-term high-churn commercial hype. A hospital IT center lets me build a durable career uniting engineering, compliance rigor, and frontline impact, so I am completely comfortable with the compensation structure." } }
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
      { zh: '如果凌晨 2 点值班电话响了，一个急诊护士因为操作不熟反复报错语气很急，你怎么处理？', en: 'If your on-call phone rings at 2 AM and a stressed ER nurse speaks sharply because she hit an unfamiliar error, how do you respond?', answer: { zh: "完全理解她凌晨面对急诊压力时的焦虑，所以第一步**绝不顶嘴、不评判“你怎么连这都不会”**，而是用温和沉稳的语气先安抚并接住急事：“老师您别急，我在线帮您看，现在影响患者处置了吗？”第二步用最简短的大白话一步步引导她排查或直接远程协助把当前报错先解决掉，保证急诊流程恢复；第三步事后把这次容易卡壳的操作点记入值班台账，第二天抽空补一张极简图文操作提示给急诊护士站，避免下次再熬夜踩坑。", en: "At 2 AM in an ER, stress is about patients, not personal hostility. First, stay calm and empathetic without lecturing: \"No worries, I’m right here—let’s get this sorted fast.\" Second, guide her step by step in plain language (or hop on remote assist) to unblock care immediately. Third, log the confusing step afterward and share a crisp one-page tip sheet so nobody hits the same snag again at 2 AM." } }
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
      { zh: '如果主任反问：“既然不能保证 100% 准，那出医疗纠纷谁负责？”你如何回答？', en: 'What if the chief asks: "If it’s not 100% accurate, who bears liability if a clinical error happens?"', answer: { zh: "我会直截了当地说清楚责任边界：**“主任，AI 绝对不是用来替医生担责、也不可能替医生下诊断或开医嘱的，临床诊疗决策和最终签字责任依然在医师这里。”** 正因为如此，我们才不会把 AI 当成黑盒“自动驾驶”，而是定位为“辅助查资料/起草初稿的小助手”——所有结论必须附带原文出处方便医生几秒钟复核，拿不准就直接拒答提示人工处理。如果某个场景无法做到方便快捷的人工核验，那就不应该上 AI。", en: "I answer directly and honestly: \"Director, AI never replaces physician judgment or assumes clinical liability—final clinical decisions and sign-off always stay with the licensed doctor.\" That is precisely why we frame it as a drafting/lookup assistant with highlighted source citations for quick human verification and explicit abstention when unsure. If clinicians cannot verify it fast, AI should not be deployed there." } }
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
      { zh: '你平时如何避免“所有临时需求都变成火烧眉毛的紧急工单”？', en: 'How can an IT team reduce recurring last-minute "emergency" data requests over time?', answer: { zh: "长期看靠**“需求前置分类 + 常用报表自助化/模板化 + 明确响应 SLA”**：第一，把每周/每月反复要提的常规数据沉淀成参数化 SQL 模板或固定看板，减少临时手工跑数；第二，建立清晰的工单分级机制（涉及医疗安全/上级迎检硬死线的走加急绿色通道，普通科研统计提前 2–3 天提单）；第三，每月简单复盘哪些临时需求高频出现，逐步用自动化工具提前消化掉。", en: "Three habits reduce chronic emergencies: (1) turn recurring ad-hoc extracts into parameterized SQL templates or self-service dashboards; (2) publish clear SLA tiers (urgent green lane for patient safety or hard regulatory deadlines; 2–3 days notice for routine analytics); and (3) review ticket logs monthly to automate the top repeat requests." } }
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
      zh: '各位面试官好，我是孙扬，目前就读于澳大利亚国立大学计算机硕士，人工智能与软件工程方向，非常荣幸参加贵院信息中心工程师岗位的面试。我的经历可以概括为三个踏实的标签：**Java + SQL 扎实的工程与数据库底子、严谨的定量实验与排障习惯，以及两年职场磨出来的强合规验收与一线沟通力**。\n首先，在编程、数据库与全栈落地方面，我个人最顺手的工程主力是 **Java 和 SQL**，同时在读研和实习中也落地了 Python/TypeScript 全栈与工具开发：在 **Stuverse** 跨校全栈平台（React Native + FastAPI + PostgreSQL/pgvector + JWT + Docker Compose）中，我除了参与整体架构与核心 PR 联调外，本人深耕最深的是 PostgreSQL 多对多业务表设计、Posts 分页/屏蔽校验与逻辑软删除留痕，以及基于会话消息扩展出的全栈 **WebSocket 实时推送与未读红点**（60 秒一次性 SHA-256 Ticket 鉴权、契约文档与自动化测试）；在**智源研究院（BAAI）**实习期间开发了部门网页内容监控系统，也参与了 FlagOS 等项目的跨部门对接与外籍专家英文接待。\n其次，在 AI 框架实验方面，我在 ANU 基于 **PyTorch 与 Hugging Face Datasets** 系统完成了 **NanoGPT 17 组语料混合配比实验**（清洗转为 `train.bin/val.bin`，将全量测试 PPL 从 26.34 降至 21.23 并分析 4 类生成缺陷）与 **Flow Matching**（sinusoidal time embedding + Euler ODE）在 `D=2/8/32` 维下的高维稳定性对比，养成了不盲信单一指标、算清成本与误差的习惯。\n此外，读研前我在**中国建设银行北京分行**工作两年，既做过高频一线服务（开立个人养老金账户千余户），也参与了**跨行支付金融系统**的分阶段测试验收、流程梳理与上线问题跟进；本科是英语专业、持有专八证书。我目前还没有医院信息化实践经历，但我很踏实、学得快，期待入职后虚心向科室前辈学习，从一线工单、数据处理、测试验收和实用小工具做起，为信息中心出一份踏实的力。谢谢各位老师！',
      en: '[Personalized Chinese Self-Intro for Sun Yang — Resume-Anchored + Real Repo Depth!] Covers ANU Master of Computing, Java+SQL primary strength, Stuverse full-stack overview matching the resume (React Native/FastAPI/PostgreSQL-pgvector/JWT/Docker) plus his deepest personal modules (many-to-many tables, Posts soft-delete, 60s SHA-256 Ticket WebSocket + ChatProvider red dot), ANU NanoGPT & Flow Matching benchmarks, BAAI web monitoring & coordination, CCB 2-year service & cross-bank payment UAT, TEM-8 English, and humble onboarding attitude.'
    },
    followUps: [
      { zh: '把刚才的自我介绍压缩到 45 秒版本再说一遍。', en: 'Now condense that exact self-introduction into a tight 45-second elevator pitch.', answer: { zh: "各位老师好，我是孙扬，澳大利亚国立大学计算机硕士（AI 与软件工程方向），本科英语专业八级。我最顺手的工程主力是 **Java 和 SQL**，在 **Stuverse** 全栈项目里深耕了 PostgreSQL 多表建模、软删除接口和带 60 秒一次性 SHA-256 Ticket 的 WebSocket 实时推送；在 **ANU** 完成了 NanoGPT 17 组配比与 Flow Matching 多维对照实验；在**智源**实习开发了网页监控系统，也在**建行**做过两年一线服务和跨行支付系统测试验收。我目前还没有医院实习经历，但踏实学得快，期待从基础运维、提数和测试验收做起，长期扎根贵院信息中心。谢谢老师！", en: "Good morning, panel. I’m Sun Yang, pursuing a Master of Computing at ANU (AI & SE), with a B.A. in English (TEM-8). My primary engineering languages are **Java and SQL**. I went deepest on Stuverse’s PostgreSQL schema, soft-delete Posts API, and 60s SHA-256 ticket WebSocket chat; ran NanoGPT (17 trials) and Flow Matching benchmarks at ANU; developed a web monitor at BAAI; and spent two years at CCB doing frontline service and cross-bank payment UAT. I’m eager to learn hospital workflows humbly from day one and grow long-term here. Thank you!" } }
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
      zh: '（为你的英语专八 + 简历主干与真实代码细节定制的自然英文稿，约 95 秒）\nGood morning/afternoon, panel members. My name is Sun Yang, and I am pursuing a Master of Computing at the Australian National University, specializing in AI and Software Engineering. It is a great honor to interview for the Hospital Information Center Engineer role.\nWhat I bring to this team is a grounded combination of software and database engineering, disciplined AI evaluation habits, and real-world frontline service experience. My most comfortable engineering languages are Java and SQL, and I also build full-stack and experimental tools in Python and TypeScript. In our cross-campus team project **Stuverse** (built with React Native, FastAPI, PostgreSQL/pgvector, JWT auth, and Docker Compose), I collaborated on cross-module integration while focusing most deeply on the PostgreSQL many-to-many tables, the Posts API with pagination, block checks, and soft deletion for auditability, and extending Chat into full-stack WebSocket realtime messaging using 60-second single-use SHA-256 hashed tickets, automated tests, and unread red-dot notifications. In graduate ML coursework at ANU, I ran controlled PyTorch benchmarks on **NanoGPT** (17 corpus-mixing trials cutting full-test PPL from 26.34 to 21.23) and **Flow Matching** (sinusoidal time embeddings + Euler ODE across D=2, 8, and 32). During my **BAAI** internship, I also developed a departmental web content monitor and supported cross-department coordination and English liaison for the African Union delegation.\nBefore my master’s, I worked two years at **China Construction Bank Beijing Branch**, serving frontline clients and participating in workflow mapping, staged UAT, and defect tracking for a cross-bank payment system. While I am new to live hospital systems, I am eager to learn humbly from senior engineers, start solidly with daily support, testing, and data work, and contribute reliably long-term. Thank you!',
      en: 'Good morning/afternoon, panel members. My name is Sun Yang, and I am pursuing a Master of Computing at the Australian National University, specializing in AI and Software Engineering. It is a great honor to interview for the Hospital Information Center Engineer role.\n\nWhat I bring to this team is a grounded combination of software and database engineering, disciplined AI evaluation habits, and real-world frontline service experience. My most comfortable engineering languages are Java and SQL, and I also build full-stack and experimental tools in Python and TypeScript. In our cross-campus team project **Stuverse** (built with React Native, FastAPI, PostgreSQL/pgvector, JWT auth, and Docker Compose), I collaborated on cross-module integration while focusing most deeply on the PostgreSQL many-to-many tables, the Posts API with pagination, block checks, and soft deletion for auditability, and extending Chat into full-stack WebSocket realtime messaging using 60-second single-use SHA-256 hashed tickets, automated tests, and unread red-dot notifications. In graduate ML coursework at ANU, I ran controlled PyTorch benchmarks on **NanoGPT** (17 corpus-mixing trials cutting full-test PPL from 26.34 to 21.23) and **Flow Matching** (sinusoidal time embeddings + Euler ODE across D=2, 8, and 32). During my **BAAI** internship, I also developed a departmental web content monitor and supported cross-department coordination and English liaison for the African Union delegation.\n\nBefore my master’s, I worked two years at **China Construction Bank Beijing Branch**, serving frontline clients and participating in workflow mapping, staged UAT, and defect tracking for a cross-bank payment system. While I am new to live hospital systems, I am eager to learn humbly from senior engineers, start solidly with daily support, testing, and data work, and contribute reliably long-term. Thank you!'
    },
    followUps: [
      { zh: '[English] What do you consider your biggest strength and one area you are actively improving?', en: 'What do you consider your biggest strength and one area you are actively improving?', answer: { zh: "My biggest strength is bridging engineering and people calmly—combining solid coding/database discipline, two years of frontline service and payment UAT at CCB, and TEM-8 English to learn docs quickly and explain technical issues clearly. One area I am actively improving is real-world healthcare IT domain depth: since I have not interned in a hospital yet, I stay humble, ask precise questions, and plan to learn hospital systems and workflows thoroughly on the job rather than making assumptions.", en: "My biggest strength is bridging engineering and people calmly—combining solid coding/database discipline, two years of frontline service and payment UAT at CCB, and TEM-8 English to learn docs quickly and explain technical issues clearly. One area I am actively improving is real-world healthcare IT domain depth: since I have not interned in a hospital yet, I stay humble, ask precise questions, and plan to learn hospital systems and workflows thoroughly on the job rather than making assumptions." } }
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
      zh: '（贴合你真实 Stuverse 提交 + ANU NanoGPT/Flow Matching 课程实验的地道英文示范）\nSure. I would highlight two complementary pieces of work from my master’s studies. First, in **Stuverse**, a cross-campus full-stack app built with FastAPI, PostgreSQL, and React Native, I personally owned the many-to-many database tables, the Posts backend (pagination, block checking, and soft deletion to preserve records), and the WebSocket realtime messaging layer—using 60-second single-use SHA-256 hashed tickets in PostgreSQL so long-lived Bearer tokens are never exposed in WebSocket URLs, backed by contract docs and automated tests (`test_realtime.py`). Second, in my graduate coursework on **NanoGPT** and **Flow Matching**, I practiced disciplined validation: running 17 corpus-mixing trials (~90 hours on RTX 4080L) to cut full-test perplexity from 26.34 to 21.23 while documenting 4 concrete failure modes, and benchmarking `x-prediction` vs `v-prediction` stability across D=2, 8, and 32 plus MeanFlow step-count trade-offs.\nIf applying those engineering and validation habits inside a hospital environment, I would prioritize four safeguards: keeping all data and any AI evaluation strictly on-premise; scrubbing patient personal information before testing; preserving audit trails (like soft deletion and access logs); and evaluating on full, realistic test sets with clinician oversight rather than relying on optimistic spot samples.',
      en: 'Sure. I would highlight two complementary pieces of work from my master’s studies. First, in **Stuverse**, a cross-campus full-stack app built with FastAPI, PostgreSQL, and React Native, I personally owned the many-to-many database tables, the Posts backend (pagination, block checking, and soft deletion to preserve records), and the WebSocket realtime messaging layer—using 60-second single-use SHA-256 hashed tickets in PostgreSQL so long-lived Bearer tokens are never exposed in WebSocket URLs, backed by contract docs and automated tests (`test_realtime.py`). Second, in my graduate coursework on **NanoGPT** and **Flow Matching**, I practiced disciplined validation: running 17 corpus-mixing trials (~90 hours on RTX 4080L) to cut full-test perplexity from 26.34 to 21.23 while documenting 4 concrete failure modes, and benchmarking `x-prediction` vs `v-prediction` stability across D=2, 8, and 32 plus MeanFlow step-count trade-offs.\n\nIf applying those engineering and validation habits inside a hospital environment, I would prioritize four safeguards: keeping all data and any AI evaluation strictly on-premise; scrubbing patient personal information before testing; preserving audit trails (like soft deletion and access logs); and evaluating on full, realistic test sets with clinician oversight rather than relying on optimistic spot samples.'
    },
    followUps: [
      { zh: '[English] How would you explain "RAG" to a doctor in one simple sentence?', en: 'How would you explain "RAG" to a doctor in one simple sentence?', answer: { zh: "\"Think of RAG as an open-book exam for AI: before answering your question, it first looks up the exact paragraph in your approved hospital manual and shows you the quote so you can verify it in seconds.\"", en: "\"Think of RAG as an open-book exam for AI: before answering your question, it first looks up the exact paragraph in your approved hospital manual and shows you the quote so you can verify it in seconds.\"" } }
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
      { zh: '[English] Do you have any questions for our interview panel?', en: 'Do you have any questions for our interview panel?', answer: { zh: "\"Yes, thank you. For a new engineer joining the Information Center, what are the top one or two systems or day-to-day workflows you would hope I master first during my initial three months?\"", en: "\"Yes, thank you. For a new engineer joining the Information Center, what are the top one or two systems or day-to-day workflows you would hope I master first during my initial three months?\"" } }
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
      { zh: '用硬成果打消“跨专业技术不够深”的担忧：随口点出 Stuverse 多表建模 + 逻辑软删除 + 60 秒一次性 Ticket 的 WebSocket 实时聊天、NanoGPT 17 组实验与 Flow Matching 32 页报告、智源网页监控与 Java 基础工程训练', en: 'Neutralize any tech-depth doubts with concrete proof: Stuverse (PostgreSQL schema, soft-delete Posts, ticket-authenticated WebSocket realtime), NanoGPT/Flow Matching empirical studies, BAAI monitor, and Java engineering fundamentals' }
    ],
    answer: {
      zh: '各位老师，乍一看我的经历像跨了几个行业，但其实贯穿始终只有一条非常清晰的主线——**“用扎实的技术与沟通，服务高信任度的公共民生场景”**。本科读英语、拿专八，练的是信息理解与表达；毕业进建行北京分行做了两年客户经理，一方面让我彻底体会到服务真实公众的价值，另一方面在参与**跨行支付金融系统项目**的流程梳理、测试验收和上线跟进时，我发现相比单纯做金融销售，我更着迷于把支撑大家日常运转的底层信息系统维护好、打磨顺。所以我坚定地辞职去澳大利亚国立大学系统攻读计算机硕士，并在北京智源人工智能研究院实习，通过 **Stuverse 全栈多表建模与 WebSocket 实时通讯**、**NanoGPT 与 Flow Matching 课程对照实验**、**智源网页监控系统**以及扎实的 **Java + SQL 工程训练**把计算机功底踏实补了起来。现在应聘医院信息中心绝不是一时兴起，而是我过去所有积累的交汇点——这里既需要编程、数据库与实验验证能力，也极度看重强合规流程意识、一线服务心态和跨部门沟通力。我投入两年时间完成转型，就是希望能踏实扎根在值得长期深耕的公共服务岗位上。',
      en: 'At first glance my path spans several domains, yet one clear thread connects every step: **using reliable technology and clear communication to serve high-trust public institutions.** My English degree (TEM-8) sharpened communication; two years at CCB Beijing Branch taught me frontline service—and while participating in testing, workflow mapping, and UAT for a **cross-bank payment system**, I realized my real passion was engineering reliable infrastructure rather than retail sales. That led me to deliberately pursue a Master of Computing at ANU and intern at BAAI, building real technical depth through **Stuverse** (PostgreSQL many-to-many modeling, soft-delete Posts API, and ticket-authenticated WebSocket realtime chat), PyTorch coursework benchmarks (**NanoGPT & Flow Matching**), BAAI’s web monitoring tool, and solid **Java + SQL** foundations. Applying to a hospital information center is not a whim—it is the intersection where my coding/database skills, regulated-system UAT habits, frontline empathy, and bilingual communication all pay off. I invested two years in this transition precisely to build a steady, long-term career here.'
    },
    followUps: [
      { zh: '你放弃银行稳定工作出国读计算机，家人支持吗？如果医院前期工作偏琐碎运维，你会有心理落差吗？', en: 'Did your family support leaving a stable bank job for computing? Will routine hospital IT support feel underwhelming?', answer: { zh: "家人非常支持，因为这不是一时冲动，而是在建行参与跨行支付系统验收、确认自己更热爱技术工程后才做的决定，并且我也顺利读到了 ANU 硕士和智源实习。至于前期运维支持偏琐碎，我完全没有落差——在银行两年天天处理一线客户咨询、跟进测试细节，本身就打磨出了耐得住性子的心态；先从一线工单、SQL 提数和测试验收把医院真实业务摸透，我觉得特别踏实。", en: "My family was very supportive because this was a deliberate decision sparked by cross-bank payment UAT at CCB—not an impulse—and backed by tangible progress at ANU and BAAI. As for routine early ops work, I have zero ego about it: two years of frontline banking inquiries taught me patience, and hands-on support/UAT/SQL work is the best way to truly master hospital workflows." } },
      { zh: '你原本就在建行工作，读完计算机硕士为什么不考虑回到银行的金融科技（FinTech）岗位？', en: 'Since you previously worked at CCB, why not return to a bank FinTech / banking IT role after your Master of Computing?', answer: { zh: "银行金融科技确实是不错的赛道，我在建行也学到了很规范的流程和测试习惯。但认真对比后，我更倾向来医院信息中心，主要有三点原因：第一，**社会价值感更直接**——银行科技最终服务资金流转和业务指标，而医院信息中心每次系统保障、提数支持或工具改进，直接帮到的是医生护士和来院患者，这份踏实感更吸引我；第二，**复合能力更匹配、不被切得太碎**——大行软开往往分工极细，可能长期只盯一小块模块，而医院信息中心既需要编码、数据库和测试验收，也很看重一线服务、跨部门和厂商沟通，正好把我“技术 + 银行一线 + 智源协作 + 英语专八”的优势全用起来；第三，我希望在北京找一个有口碑、值得长期扎根的公共服务平台踏实干下去，而不是只盯着短期薪酬高低。", en: "Bank FinTech is certainly a solid path, and I gained great process and testing discipline at CCB. After weighing both carefully, I prefer a hospital information center for three reasons: first, **the impact feels far more tangible**—instead of purely driving financial transactions and commercial KPIs, every reliable system, report, or support fix directly helps clinicians and patients; second, **it uses my full hybrid skillset**—large bank IT centers often slice roles very narrowly, whereas a hospital IT center needs someone comfortable across coding, SQL, UAT, frontline empathy, cross-team coordination, and primary English docs; and third, I want a respected, long-term public-service home in Beijing rather than chasing short-term pay differences." } }
    ],
    pitfalls: {
      zh: '忌吐槽建行销售业绩压力大才逃跑读研（显得抗压差或逃避现实）；要把转型讲成“在跨行支付系统验收中发现热爱技术赋能，主动升级能力”。',
      en: 'Never frame leaving the bank as "escaping sales stress"—frame it as discovering your love for mission-critical system engineering during payment UAT.'
    }
  },
  {
    id: 'q32',
    track: 'resume_deep',
    req: 'req1',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 150,
    title: {
      zh: '【Stuverse 本人深耕模块深挖】你在 Stuverse 里重点负责了多对多建表、Posts 模块（分页/屏蔽校验/逻辑软删除）以及基于会话扩展的 WebSocket 实时聊天与未读红点。请讲清为什么用“60 秒一次性 SHA-256 Ticket”而不是直接传 Bearer Token？逻辑软删除又有什么工程意义？',
      en: '[Stuverse Deepest Code Ownership] In Stuverse, you focused most deeply on the many-to-many tables, Posts module (pagination, block checks, soft delete), and extending Chat into WebSocket realtime messaging with unread red dots. Why use 60-second single-use SHA-256 tickets instead of Bearer tokens in WS URLs, and why choose soft deletion?'
    },
    intent: {
      zh: '紧贴你最熟的一手代码，检验安全意识、数据库留痕素养和工程测试规范！既与简历全栈架构完全统一，又能用真实提交细节大幅拉开深度。',
      en: 'Tests security design, database auditability, and testing rigor straight from the code you wrote deepest—seamlessly complementing the full-stack architecture on your resume.'
    },
    framework: [
      { zh: '顺畅衔接简历全景与本人深耕：`Stuverse` 是跨校全栈团队项目（覆盖简历写明的 React Native、FastAPI、PostgreSQL/pgvector、JWT 和 Docker Compose），我参与了整体架构联调与核心 PR 评审合并，其中由我本人亲手深耕最深的是：① PostgreSQL 多对多表（`opportunities/events/user_*/tags`）；② `posts` 接口（分页、`is_saved`、`check_block`、逻辑软删除）；③ 在 Chat 会话基础上扩展的全栈 `realtime/` WebSocket 实时推送与前端 `ChatProvider` 未读红点', en: 'Connect resume scope to your deepest work smoothly: Stuverse is a full-stack team app (React Native, FastAPI, PostgreSQL/pgvector, JWT, Docker Compose) where you reviewed/merged core PRs and personally went deepest on: (1) PostgreSQL many-to-many tables (`opportunities/events/tags`), (2) Posts API (pagination, `is_saved`, `check_block`, soft deletion), and (3) extending Chat into full-stack WebSocket `realtime/` + frontend `ChatProvider` unread red dot' },
      { zh: '讲透“60 秒一次性 SHA-256 Ticket”安全设计：WebSocket 握手不方便自定义 `Authorization` 请求头，若把长期 Bearer Token 拼在 WS URL Query 里，极易泄露到代理、网关和访问日志；因此先走已鉴权 HTTPS 接口签发 **60 秒短效一次性 Ticket**，PostgreSQL 仅存其 **SHA-256 哈希值**，握手消耗一次即作废，防止重放和长效凭证泄露', en: 'Explain 60s single-use SHA-256 WS tickets: placing long-lived Bearer tokens in WS URLs leaks credentials into proxy/server logs; instead, an authenticated HTTPS endpoint issues a 60s one-time ticket stored only as a SHA-256 hash in PostgreSQL and consumed once on connect' },
      { zh: '讲透“逻辑软删除”的数据审计意义：用户删帖不做物理 `DELETE`，而是标记为逻辑不可见，避免破坏关联数据、保留排查与审计留痕——与医院信息系统“严禁物理硬删业务记录、必须全程留痕”的理念高度一致', en: 'Explain soft deletion: hiding posts rather than hard `DELETE` prevents broken references and preserves audit traceability—matching hospital IT rules against hard-deleting records' }
    ],
    answer: {
      zh: '在 **Stuverse** 这个跨校全栈团队项目中，整体架构涵盖 React Native 前端、FastAPI 后端、PostgreSQL/pgvector、JWT 认证和 Docker Compose 容器化，我除了参与跨模块联调和核心 PR 评审合并，本人亲手深耕最深的是三块工作——PostgreSQL 多对多关联表（`opportunities`、`events` 及标签关联表）、`posts` 核心业务接口，以及在会话消息基础上打通的全栈 **WebSocket 实时推送与未读红点提醒**。\n具体说到两个核心设计：第一，**为什么用 60 秒一次性 SHA-256 Ticket 做 WebSocket 鉴权**？如果建立 WebSocket 连接时把用户的长期 JWT Bearer Token 直接拼在 URL 查询参数里，Token 很容易被写进代理或服务端访问日志造成长期泄露。所以我拆成了 `realtime/tickets.py` 机制：前端先用已鉴权的 HTTPS 请求换取一张 **60 秒过期的一次性短效 Ticket**，后端只把它的 **SHA-256 哈希值**写入 PostgreSQL；WebSocket 建连校验通过后立即核销，防止重放和明文泄露。前端 `ChatProvider` 负责统一管理会话列表、换票重连与未读红点，并同步写了 `chat-contracts.md` 契约文档和 `test_realtime.py` 自动化测试。第二，**Posts 为什么改做逻辑软删除**？最初删帖是物理删行，后来我优化为仅做不可见标记——既避免破坏外键关联，又完整保留了事后排查与审计痕迹，这种重留痕的习惯在医院信息系统里同样关键。',
      en: 'In our cross-campus team project **Stuverse**—spanning React Native, FastAPI, PostgreSQL/pgvector, JWT auth, and Docker Compose—I collaborated on cross-module PR reviews and integration while going deepest hands-on on three core pieces: the PostgreSQL many-to-many tables (`opportunities`, `events`, and tag join tables), the `posts` backend module, and extending Chat into full-stack **WebSocket realtime messaging & unread red-dot notifications**.\n\nFirst, why **60-second single-use SHA-256 tickets** for WebSocket auth? Placing a long-lived JWT Bearer token directly in a WebSocket URL risks leaking credentials into proxy and access logs. In `realtime/tickets.py`, an authenticated HTTPS request exchanges for a 60-second one-time ticket whose **SHA-256 hash** (never plaintext) is stored in PostgreSQL and consumed once on handshake—preventing replay and exposure. On the frontend, `ChatProvider` manages conversation state, ticket renewal, and unread red dots, backed by `chat-contracts.md` and `test_realtime.py`. Second, in `posts`, switching deletion to **soft deletion** (marking posts invisible rather than hard-deleting) protects referential integrity and preserves audit trails—a discipline equally vital in hospital systems.'
    },
    followUps: [
      { zh: '如果两个客户端同时拿同一张 60 秒 Ticket 发起并发 WebSocket 握手，怎么在数据库层面保证它严格只被消费一次？', en: 'If two concurrent WebSocket handshakes submit the exact same 60-second ticket simultaneously, how do you guarantee strict single-use consumption in PostgreSQL?', answer: { zh: "在我写的 `realtime/repositories.py` 里，是靠**单条原子 SQL `UPDATE ... RETURNING`** 让 PostgreSQL 行级锁保证严格“只有一个赢家”：更新条件同时卡死 `ticket_hash == digest`、`consumed_at IS NULL`、`expires_at > now`，外加两个 `EXISTS` 子查询实时确认对应的登录 `Tokens` 和 `User` 依然 `is_active = True` 且未过期，同时把 `consumed_at` 设为 `now` 并 `RETURNING user_id, token_id`。这样哪怕两个并发请求同一毫秒打过来，也只有一个能拿到返回行，另一个拿到空直接被拒；而且一旦用户退出登录吊销 Token，已签发的 Ticket 也会立刻失效。", en: "In `realtime/repositories.py`, a single atomic PostgreSQL **`UPDATE ... RETURNING`** statement relies on row-level locking so exactly one concurrent caller wins: the `WHERE` clause checks `ticket_hash == digest`, `consumed_at IS NULL`, `expires_at > now`, plus two `EXISTS` subqueries verifying the parent `Tokens` row and `User` row are still `is_active = True` and unexpired, while setting `consumed_at = now` and returning `user_id, token_id`. If a second handshake races in, it gets zero rows and is rejected—and revoking the login session immediately invalidates any unused ticket." } },
      { zh: '既然 Posts 改成了软删除，后续查询分页列表时怎么保证既不漏加“未删除”过滤条件，又不影响查询性能？', en: 'Once Posts uses soft deletion, how do you prevent queries from forgetting the active filter and keep pagination fast?', answer: { zh: "在 `posts` 模块里，我给 `Post`（以及 `UserPost`、`UserBlocks`）统一加了 `is_active` 布尔标记，删帖只做 `post.is_active = False`。为了防止漏写过滤条件，可以把公共查询统一封装在仓库/Service 函数里默认带上 `Post.is_active == True`，同时写自动化测试专门校验“软删除后列表不可见但库内留存”；性能上除了配合 `created_at` 复合索引外，在 PostgreSQL 里还可以建**部分索引（Partial Index，如 `WHERE is_active = true`）**，让索引只维护活跃帖子，查询又快又省空间。", en: "In `posts`, deletion sets `post.is_active = False` while queries filter `Post.is_active == True`. To avoid accidentally forgetting the filter, centralize read queries behind repository/service helpers that enforce the active check by default and cover soft-deleted visibility in automated tests. For pagination speed, pair cursor/keyset pagination with a PostgreSQL **partial index (`WHERE is_active = true`)** so hot indexes ignore deleted rows and stay compact." } }
    ],
    pitfalls: {
      zh: '讲这题时自然带出简历里的 JWT/pgvector/Docker 全景，再把镜头拉到自己写得最深的 60 秒 Ticket + 软删除 + `test_realtime.py`，既不和简历打架又能打出极强技术深度！',
      en: 'Anchor smoothly in your resume’s full-stack architecture before zooming into your own deepest code (60s SHA-256 ticket, soft deletion, `test_realtime.py`).'
    }
  },
  {
    id: 'q33',
    track: 'resume_deep',
    req: 'req2',
    freq: 'must',
    difficulty: 'advanced',
    timeSec: 150,
    title: {
      zh: '【Stuverse 简历全景深挖】你简历里写了 Stuverse 的 JWT 认证、sentence-transformers + pgvector 语义推荐，以及 Docker Compose + health check。请讲清这套链路怎么协同运作的？如果放到医院内网场景，还需要补哪些安全与评测环节？',
      en: '[Stuverse Resume Deep-Dive] Your resume lists JWT auth, sentence-transformers + pgvector semantic recommendations, and Docker Compose with health checks in Stuverse. Walk through how this pipeline works, and what upgrades a hospital intranet would require.'
    },
    intent: {
      zh: '评委拿着你的简历第 2 页极有可能直接提问！既检验你对简历上每一项技术链路的真正理解，也考察在团队项目里既不与简历矛盾、又坦诚得体地说明分工协作的能力。',
      en: 'Interviewers reading Page 2 of your resume are very likely to ask this directly! Tests genuine command of every resume bullet plus graceful, honest team-collaboration framing.'
    },
    framework: [
      { zh: '先顺畅讲清简历三大模块的完整技术链路（证明你真懂全栈，绝不答空）：① **推荐检索链路**：汇总用户兴趣/技能/背景文本 → `sentence-transformers` 编码为向量写入 PostgreSQL `pgvector` 列 → 查询时按余弦距离（`<=>`）结合屏蔽/关系条件做相似度 Top-K 召回；② **JWT 认证链路**：注册密码加盐哈希存储、登录签发 JWT、受保护接口通过 FastAPI 依赖注入统一校验当前用户身份；③ **工程化运行**：`Docker Compose + Makefile + 环境变量 + health check` 保障数据库就绪与本地一键可复现', en: 'Walk cleanly through all three resume pipelines first: (1) `sentence-transformers` profile embeddings stored in PostgreSQL `pgvector`, queried via cosine distance (`<=>`) alongside relational filters; (2) salted password hashing + JWT issuance + FastAPI dependency-injected auth checks; (3) `Docker Compose`, `Makefile`, env configs, and health checks for repeatable local builds' },
      { zh: '得体坦诚说明团队协作边界（与简历零冲突）：自然说明这是多人协作的全栈项目——推荐和容器化分支由队友和团队一起推进、我深度参与了 PR 审核合并与跨模块联调并掌握整体链路，同时我本人一线编码最深的是多对多建表、Posts 软删除/屏蔽校验以及 WebSocket 60 秒一次性 Ticket 实时推送与测试', en: 'Frame team division gracefully with zero resume clash: note it is a collaborative full-stack project where you reviewed/merged recommendation and Docker PRs and know the full pipeline, while your deepest hands-on commits centered on many-to-many tables, soft-delete Posts, and 60s-ticket WebSocket realtime chat' },
      { zh: '务实落到医院内网安全与评测加固：① 身份接入院内统一认证与按科室/角色的最小权限（RBAC），严禁自由注册；② 若把 `PostgreSQL + pgvector` 思路用于院内制度/文档检索评估，必加关键词混合检索、版本号与生效日期过滤，且全程内网私有化、患者数据脱敏；③ 全量操作审计日志留痕 + 内网离线镜像打包与核心业务资源隔离', en: 'Grounded hospital intranet upgrades: (1) Hospital SSO + dept/role RBAC instead of open signup; (2) If adapting `PostgreSQL + pgvector` for internal SOP lookup, add keyword hybrid search, version/effective-date filters, strictly on-prem hosting & PHI masking; (3) Immutable audit logs + offline air-gapped packaging isolated from core production systems' }
    ],
    answer: {
      zh: '这套全栈链路在 **Stuverse** 团队项目里配合得很紧密，我先讲清三个核心模块的工作原理：第一是**语义推荐链路**，把用户的技能、兴趣和背景信息整理成文本，用 `sentence-transformers` 编码成向量存入 PostgreSQL 的 `pgvector` 字段，查询时直接在 SQL 层通过余弦距离计算相似度，并结合关系表里的屏蔽关系过滤后返回 Top-K 推荐——PostgreSQL 一库同时管关系数据和向量，部署维护很轻量。第二是**认证与权限**，用户密码哈希落库，登录后签发 JWT，FastAPI 用依赖注入在各业务接口统一拦截校验身份；同时在我扩展的 WebSocket 实时聊天里，为了避免长期 JWT 暴露在 WS 链接中，又额外叠加了 60 秒一次性 SHA-256 Ticket 机制。第三是**容器与工程化**，通过 `Docker Compose`、`Makefile`、环境变量隔离配置和 `health check` 保障本地环境一致。在团队分工上我也实事求是：推荐算法和容器编排分支主要是和队友协同推进、我参与了 PR 审核与联调集成，我自己亲手写得最深的是多对多建表、Posts 分页软删除以及整套 WebSocket 实时推送与 `test_realtime.py`。\n如果把类似技术放到医院内网做内部文档检索或小工具，我认为至少要补四层保障：一是接入院内统一身份认证和按科室/角色的最小权限（RBAC）；二是全链路 HTTPS/WSS 与不可篡改的操作查询审计日志；三是涉及检索时结合关键词精确匹配与文档版本有效期过滤，并严守数据不出内网和脱敏底线；四是适配离线内网打包部署，做好与核心业务系统的资源隔离。',
      en: 'Those three modules work together cleanly in **Stuverse**. First, for **semantic recommendations**, user skills, interests, and background text are encoded via `sentence-transformers` into PostgreSQL `pgvector` columns and ranked by cosine distance right alongside relational filters—keeping relational and vector storage lean inside one database. Second, for **auth & security**, passwords are stored hashed, logins issue JWT tokens verified via FastAPI dependency injection across REST endpoints, and when I extended Chat to WebSocket realtime, I layered 60-second single-use SHA-256 tickets so long-lived JWTs never appear in WS URLs. Third, for **reproducible operations**, `Docker Compose`, `Makefile`, env-externalized configs, and health checks keep local development consistent. To be candid on team collaboration: teammates led the recommendation and Docker branches while I reviewed/merged their PRs and handled integration, whereas my own deepest coding focused on many-to-many tables, soft-delete Posts, and the WebSocket realtime layer with `test_realtime.py`.\n\nAdapting such a stack for a hospital intranet requires four key upgrades: (1) hospital SSO and department/role RBAC; (2) enforced HTTPS/WSS and tamper-evident audit logs; (3) hybrid keyword + vector retrieval with policy version/effective-date filtering strictly on-premise with PHI masking; and (4) offline air-gapped packaging isolated from core production systems.'
    },
    followUps: [
      { zh: '在 PostgreSQL `pgvector` 里，常用的距离度量和索引类型（如 HNSW / IVFFlat）各有什么特点？', en: 'In PostgreSQL `pgvector`, how do common distance metrics and indexes (HNSW vs. IVFFlat) differ?', answer: { zh: "距离度量常见有三种：**余弦距离（`<=>`）**看方向相似、对文本向量长度不敏感，最常用在语义检索；**L2 欧氏距离（`<->`）**看绝对空间距离；**负内积（`<#>`）**在向量已归一化时与余弦等价且算得最快。索引方面：**HNSW** 是基于多层近邻图的索引，召回率和查询速度通常更好，但建索引较慢、占内存偏多；**IVFFlat** 基于聚类倒排列表，内存占用小、构建快，但需先有代表性数据做聚类且调 `lists/probes` 才能兼顾召回与速度。", en: "Common `pgvector` metrics: **cosine distance (`<=>`)** measures angle similarity (standard for text embeddings), **L2 (`<->`)** measures Euclidean distance, and **negative inner product (`<#>`)** is fastest when vectors are L2-normalized. For indexes: **HNSW** (multi-layer graph) delivers stronger recall/latency at higher memory and build cost, whereas **IVFFlat** (inverted cluster lists) uses less memory and builds faster but needs representative data and `lists/probes` tuning." } },
      { zh: '医院内网不能连公网 Docker Hub，你怎么把 Docker Compose 项目部署到离线内网环境？', en: 'Since hospital intranets cannot access public Docker Hub, how would you deploy a Docker Compose stack offline?', answer: { zh: "基本流程是“外网构建打包 → 安全介质摆渡 → 内网校验导入”：先在合规的外网构建机上 `docker build` 好镜像（或 `docker pull` 固定版本镜像并做漏洞扫描），用 `docker save -o app.tar <image>` 导出 tar 包并生成 SHA-256 校验码；通过院方允许的摆渡流程导入内网隔离机后，核对校验码再用 `docker load -i app.tar` 导入（或推到院内私有 Registry），最后把 `docker-compose.yml` 里的镜像名指向本地镜像并配好环境变量启动即可。", en: "Build offline via a controlled staging pipeline: build/pull pinned image tags on an internet-connected build host, run vulnerability scans, export with `docker save -o app.tar <image>` plus a SHA-256 checksum, transfer through the hospital’s approved air-gap media workflow, verify checksums, run `docker load -i app.tar` (or push to an internal private registry), and point `docker-compose.yml` at the local image tag." } }
    ],
    pitfalls: {
      zh: '切忌被问到简历上的 `pgvector`/`JWT`/`Docker` 时直接一句“那不是我写的我不知道”甩锅（显得简历注水！），也忌硬装每一行都是自己写的！“讲清原理 + 得体说明团队协作与本人最深模块”是最稳的满分答法。',
      en: 'Never brush off resume items with "a teammate wrote it, I don’t know," and never falsely claim solo authoring—explain the mechanics fluently while honestly highlighting your PR integration role and deepest personal modules.'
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
      zh: '【NanoGPT 课程实验深挖】你简历里的 NanoGPT 故事生成是 ANU 课程实验，而且医院通常不从零训练语言模型。你在 17 组数据配比和约 90 小时实验里，最实在的工程收获是什么？怎么迁移到医院工作？',
      en: '[NanoGPT Coursework Deep-Dive] Your NanoGPT story-generation project was an ANU coursework experiment, and hospitals rarely train LLMs from scratch. What concrete engineering lessons came from your 17 trials (~90 GPU hours), and how do they transfer?'
    },
    intent: {
      zh: '极易被问到的“课程作业含金量核查题”！坦诚承认是课程作业 + 报出 `report.pdf` 里的真实一手数字与止损经历，立刻赢得“不虚标、真动手”的高分印象。',
      en: 'Checks the real substance behind a coursework project! Being candid that it was coursework while citing exact numbers and dead-end decisions from your report proves genuine hands-on rigor.'
    },
    framework: [
      { zh: '先坦诚定位（不包装成生产大模型）：这就是 ANU 高级机器学习课的实验作业（约 29.92M 参数的 baby-GPT，6 层 6 头 384 维，RTX 4080L 上跑了约 90 小时），我同意医院不需要从零预训练模型', en: 'Frame candidly: this was an ANU graduate ML coursework assignment (29.92M-param baby-GPT: 6 layers, 6 heads, 384 dim; ~90h on RTX 4080L), and hospitals clearly do not pre-train LLMs from scratch' },
      { zh: '亮出 3 条真实实验发现（一手数据最有说服力）：① **数据清洗与配比决定上限**：固定 ROCStories 为目标和测试集，清洗掉 WritingPrompts 提示前缀并把外部故事统一截断到前 5 个完整句，跑了 **17 组混合配比**，把全量测试 PPL 从 **26.34 稳步降到 21.23**；② **算力账与及时止损**：尝试把模型扩宽到 `n_head=8, n_embd=400` 时，单步迭代从 **200ms 暴涨到 1300ms** 却没达标，立刻止损回退聚焦数据工程；③ **不能只看抽样指标**：发现抽样验证 loss（最低 **2.9978**）比全量测试集偏乐观，于是人工抽检输出并归类了 4 类真实坏例（短语重复、角色名/人称漂移 *Kelly→Kelley / He→She*、前后逻辑矛盾、突兀结尾）', en: 'Share 3 concrete findings: (1) Data curation drove gains—fixed ROCStories test, stripped WritingPrompts prefixes and truncated external stories to 5 complete sentences across 17 mixes, dropping full-test PPL from 26.34 → 21.23; (2) Compute sanity—widening to `n_head=8, n_embd=400` jumped step time 200ms → 1300ms/iter without meeting goals, so you cut losses early; (3) Never trust sampled metrics alone—sampled val loss (`2.9978`) looked rosier than full test, and manual audits caught 4 failure modes (repetition, character/pronoun drift, contradictions, abrupt endings)' },
      { zh: '自然迁移到医院 AI 工具评估：如果科室要评估第三方或开源 AI 工具，我绝不会只看演示 PPT 或抽样高分，而是用全量真实脱敏样本跑对照测试、算清硬件耗时成本，并把具体错误类型逐条整理给科室判断', en: 'Transfer to hospital IT: never judge a vendor/open-source AI tool by a demo or small sample—evaluate on full de-identified test sets, track latency/compute cost, and categorize concrete failure cases honestly' }
    ],
    answer: {
      zh: '我非常坦诚地说，**NanoGPT** 确实是我在 ANU 机器学习课上完成的一项系统实验，而且我完全认同医院信息中心不需要从零训练语言模型。但那次在 RTX 4080L 上累计跑了约 90 小时的实验，给了我三个特别实在的“AI 评测避坑习惯”：第一是**数据清洗与格式对齐比盲目改模型更管用**——基于约 29.92M 参数的 baby-GPT（6 层 6 头 384 维），我将 ROCStories 与去掉前缀、统一截断到前 5 个完整句的 TinyStories、WritingPrompts 清洗转为 `train.bin / val.bin`，固定测试集跑了 **17 组混合配比**，把全量测试集 PPL 从 **26.34 稳步降到 21.23**。第二是**会算硬件耗时账、果断止损**——中间我试过扩宽模型到 `n_head=8, n_embd=400`，结果单步迭代直接从 **200ms 飙到 1300ms** 却效果不达标，我马上停掉回退聚焦数据质量。第三是**绝不轻信抽样高分**——我实测发现抽样验证 loss（最低 **2.9978**）会比全量测试集偏乐观，而且即便 PPL 降了，人工读生成结果依然分析出过拟合、重复生成、叙事不一致（比如 Kelly 变 Kelley、He 变 She）和逻辑衔接弱 4 类典型问题。以后在信息中心帮科室评估外部或开源 AI 工具时，我也会用同样的严谨态度：看全量测试、算算力成本、查人工坏例，不靠感觉拍板。',
      en: 'To be completely transparent, **NanoGPT** was a graduate ML coursework study at ANU, and I fully agree hospitals should not pre-train language models from scratch. Still, spending ~90 GPU hours on an RTX 4080L trained three practical AI evaluation habits I carry forward. First, **data hygiene beats blind architecture tweaking**: on a 29.92M-parameter baby-GPT (6 layers, 6 heads, 384 dim), I cleaned and converted ROCStories plus prefix-stripped, 5-sentence-truncated TinyStories and WritingPrompts into `train.bin / val.bin` and ran **17 controlled mixing trials** on a fixed test split—lowering full-test perplexity from **26.34 to 21.23**. Second, **watch compute costs and cut dead ends**: widening to `n_head=8, n_embd=400` spiked iteration time from **200ms to 1300ms** without meeting targets, so I stopped immediately and returned to data curation. Third, **never trust sampled headline numbers**: sampled val loss (`2.9978`) proved overly optimistic compared with full-test PPL, and manual inspection exposed overfitting, repetition, narrative inconsistency (*Kelly→Kelley, He→She*), and weak logical transitions. If asked to evaluate an external or open-source AI tool at the hospital, I will apply that exact rigor: full-set testing, latency/hardware accounting, and structured bad-case audits.'
    },
    followUps: [
      { zh: '你刚才说抽样验证 loss 和全量测试集结果有偏差，能具体解释一下为什么会出现这种现象吗？', en: 'Why did your sampled validation loss look more optimistic than full-test perplexity?', answer: { zh: "主要有两个原因：一是**采样方差与批次大小限制**——训练期为了速度，`eval_iters=200` 只从验证集里随机抽了一小部分 batch 估算 loss，碰巧抽到较简单的样本就会比全量测试集显得偏低；二是**评估口径与分词边界差异**——全量评估（导出 `eval_stories.txt` 逐条评估）覆盖了全部难例和完整故事长度分布，没有抽样运气成分。所以我后面在判断哪个配比真有效时，一律以**全量测试集 PPL** 为准，不看单次抽样低点。", en: "Two factors explain it: (1) **sampling variance**—in-training evaluation (`eval_iters=200`) draws random mini-batches for speed, so lucky batches can underestimate true error; and (2) **full-distribution coverage**—evaluating every story in `eval_stories.txt` captures all hard edge cases and full story-length distributions without sampling noise. That is why final decisions relied strictly on full-test PPL." } }
    ],
    pitfalls: {
      zh: '忌遮遮掩掩把课程作业包装成商业大模型项目；大大方方承认是 ANU 课程实验，但用真实数字（29.92M / 17 组 / 26.34→21.23 / 200ms→1300ms / 4 类坏例）证明每一组实验都是自己真刀真枪跑出来的！',
      en: 'Never inflate coursework into a commercial LLM—own it honestly as ANU coursework and back it with your exact experimental numbers.'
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
      zh: '【Flow Matching & MeanFlow 课程实验深挖】你在 ANU 另一项课程实验中对比了 Flow Matching 的 x/v-prediction 与 MeanFlow（32 页实验报告）。请用通俗的话讲讲你的核心结论，以及它如何体现你的工程评估能力？',
      en: '[Flow Matching & MeanFlow Deep-Dive] In another ANU coursework study (32-page report), you compared Flow Matching x/v-prediction and MeanFlow. Explain your key findings in plain language and what they show about your evaluation discipline.'
    },
    intent: {
      zh: '同时检验“深奥算法说人话（沟通力）”与“控制变量拆解因果、权衡效果与算力成本（验证力）”。',
      en: 'Tests plain-language technical communication plus controlled-ablation discipline balancing quality against compute cost.'
    },
    framework: [
      { zh: '先诚实定位并一句说人话：这是 ANU 课程里的深度对比实验（5 层 MLP、宽度 256，测了 `Swiss Roll` / `8-Mode Gaussians` / `Concentric Circles` 3 种分布 × 4 种组合 × `D=2/8/32` 维）。通俗说，`v-prediction` 是预测每一步怎么走（速度），`x-prediction` 是直接瞄准目标终点', en: 'Frame candidly & plainly: ANU coursework benchmark (5-layer MLP width 256 across 3 distributions × 4 combos × `D=2, 8, 32`). Simply put, `v-prediction` predicts step-by-step velocity while `x-prediction` aims directly at the clean endpoint' },
      { zh: '讲清最硬核的 3 组对照结论：① **低维正常 ≠ 高维稳健**：在 2 维里两者都不错，但扩到 8 维退化、32 维时 `v-prediction` 明显崩塌，因为真实数据只落在低维 2D 流形上，而速度 `v = ε - x` 混进了全维高斯噪声，损失函数选择反而是次要因素；② **补救消融看性价比**：在 32 维把 MLP 加宽到 1024 确实救回最多，但算力变贵且依然只逼近默认宽度的 `x-prediction`，时间步偏移只有小幅改善；③ **推理步数与 MeanFlow 权衡**：标准 Euler 积分 50 步收敛、1–5 步失效；引入 **MeanFlow**（输入 `[zt; t; r]`）在 5 步内就能恢复全局结构，代价是训练期 JVP 计算开销更高', en: '3 concrete conclusions: (1) Low-dim success hides high-dim failure—`x-prediction` stays stable at `D=32` (clean data stays on the intrinsic 2D manifold), whereas `v-prediction` collapses as `v = ε - x` mixes full-dim noise; loss choice is secondary; (2) Rescue ablations weigh ROI—widening MLP `256 → 1024` rescued best but raised compute cost while barely matching default `x-prediction`; (3) Step-count & MeanFlow trade-off—standard Euler fails at 1–5 steps (converges by 50), whereas MeanFlow recovers global structure by 5 steps at higher JVP training cost' },
      { zh: '落回实际工作习惯：遇事不拍脑袋——简单样例跑通不代表复杂真实场景稳妥；选方案一定要把“效果、算力开销、推理速度和维护代价”放在同一张表里量化对比', en: 'Practical engineering habit: toy success ≠ real-world reliability; always evaluate options on one controlled table weighing accuracy, compute cost, and latency' }
    ],
    answer: {
      zh: '这项也是我 ANU 课程里花很大精力做的一份 32 页对照实验。用通俗的话讲，Flow Matching 是把随机噪声一步步“搬”成目标分布：`v-prediction` 相当于预测每一步的移动速度，`x-prediction` 相当于直接预测目标终点。我用统一配置的 5 层 MLP（加入 **sinusoidal time embedding**，宽度 256）配合 **Euler ODE sampling**，在 **Swiss Roll、8-Mode Gaussians 和 Concentric Circles** 3 种分布、4 种 `x/v-prediction × x/v-loss` 组合以及 **D=2、8、32** 维下做了完整网格对比，得出三条很直观的结论：第一，**低维表现好不代表高维不翻车**——在 2 维里两种方法都很稳，但扩到 8 维退化、32 维时 `v-prediction` 直接崩塌，根因是干净数据始终在低维 2D 流形上，而速度目标混进了全维噪声，反观损失函数空间只是次要因素；第二，**补救措施必须算投入产出比**——在 32 维我做了消融实验，把网络从 256 加宽到 1024 挽救效果最强，但算力贵了很多却仍然只是逼近默认宽度的 `x-prediction`，说明方向选对远胜盲目堆硬件；第三，**速度与训练成本的权衡**——标准 Euler 积分 1 到 5 步会崩、50 步才稳定，我还延伸探索了 **MeanFlow**，它在 5 步就能恢复全局结构，但代价是训练期计算更重。这段训练沉淀给我的核心习惯就是：面对任何工具或方案选型，都不迷信简单 Demo，坚持控制变量、同时把效果、速度和成本摆上桌面对比。',
      en: 'This was another intensive ANU coursework benchmark resulting in a 32-page report. In plain terms, Flow Matching transports random noise toward a target distribution: `v-prediction` predicts step-by-step velocity while `x-prediction` predicts the clean endpoint directly. Using a standardized 5-layer MLP with **sinusoidal time embedding** (width 256) and **Euler ODE sampling** across **Swiss Roll, 8-Mode Gaussians, and Concentric Circles**, 4 `x/v-prediction × x/v-loss` combos, and **D=2, 8, and 32**, I found three clear lessons. First, **low-dimensional demos hide high-dimensional failure**: both looked great at D=2, yet `v-prediction` degraded at D=8 and collapsed at D=32 because clean data stays on the intrinsic 2D manifold while `v = ε - x` injects full-dimensional off-manifold noise (with loss space being secondary). Second, **measure ROI on fixes**: widening the MLP from 256 to 1024 offered the strongest rescue at D=32, yet cost far more compute and still only approached default-width `x-prediction`. Third, **quantify speed vs. training cost**: standard Euler needed ~50 steps (failing at 1–5), while my extension into **MeanFlow** recovered global structure by 5 steps at higher JVP training overhead. The takeaway I bring to work is simple: never trust toy demos—use controlled matrices comparing quality, speed, and resource cost side by side.'
    },
    followUps: [
      { zh: '如果科室同时有两款工具或算法方案要评估，你会怎么设计一张让业务领导一眼看懂的对比评测表？', en: 'If our department needs to evaluate two candidate tools or algorithms, how would you design an objective comparison table for leadership?', answer: { zh: "我会做成一页极简的**“红线 + 核心指标 + 成本 + 风险”四行对照表**，去掉算法黑话：第 1 行写**合规红线**（能否本地私有化、数据是否不出网、有无审计留痕）；第 2 行写**业务实效**（同一套脱敏样本上的准确率、严重错误/幻觉条数、平均节省时间）；第 3 行写**体验与硬件成本**（平均响应秒数、所需显卡/预算、维护难度）；第 4 行写**局限与建议**（哪类样本还容易错、是否建议先小范围试跑），领导 30 秒就能拍板。", en: "I keep it to one jargon-free decision matrix with four rows: (1) **Compliance gates** (on-prem hosting, data residency, audit logs); (2) **Real-world accuracy** (same de-identified eval set: score, critical errors/hallucinations, estimated time saved); (3) **UX & cost** (response latency, GPU/license budget, ops effort); and (4) **Limitations & recommendation** (weak edge cases, pilot go/no-go)—readable by leadership in 30 seconds." } }
    ],
    pitfalls: {
      zh: '忌满嘴公式把听众讲懵；用“瞄准终点 vs 预测每步速度”讲通直觉，再报出真实实验维度（3 分布 / D=2,8,32 / 256→1024 消融 / MeanFlow 5 步权衡）最显功底。',
      en: 'Keep math intuitive ("aiming at endpoint vs. step velocity") and anchor credibility with your real experimental grid and trade-offs.'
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
      { zh: '如果监控的目标网页突然改版导致解析失败，你的系统怎么发现并快速修复？', en: 'If a monitored webpage suddenly changes its HTML layout and breaks parsing, how does your system detect and recover from it?', answer: { zh: "主要靠**三类异常信号 + 降级隔离**：① 解析结果突变告警——比如平时能抽出 10 条动态，突然连续 2 次抽出 0 条或正文为空，立刻标记为“疑似改版”而非静默成功；② HTTP 状态码、重定向异常与超时监控；③ 单个目标站点失败只记录日志并跳过，不拖垮其他站点的定时调度。发现疑似改版后保留原始 HTML 快照，人工快速对照新 DOM 结构更新选择器规则并补回归用例。", en: "Use three signals plus fault isolation: (1) schema/volume anomaly checks—if a site that normally yields 10 items suddenly returns 0 twice in a row, flag it as a suspected layout change rather than silent success; (2) HTTP status/redirect/timeout logging; and (3) isolate failures per site so one broken page never stalls the batch. Save a raw HTML snapshot to update selectors quickly." } },
      { zh: '如果让你把类似的监控思路用到医院里，你觉得医院信息中心最需要监控哪些内容？', en: 'How could you apply a similar monitoring mindset inside a hospital information center?', answer: { zh: "思路完全可以迁移到医院信息中心的日常轻量化保障上：比如① 监控院内各业务接口或关键服务的存活心跳与响应延迟（提前于科室打电话发现卡顿）；② 监控定时报表/数据同步任务是否按点产出且行数合理，防“半夜跑空表”；③ 监控外部权威政策或行业标准网站的新通知变化，减轻人工盯盘重复劳动。当然前提是严格走只读与低频探测，不给核心业务系统添负担。", en: "The same lightweight monitoring mindset transfers neatly to hospital IT ops: (1) tracking uptime heartbeats and latency for key internal interfaces before clinics call in; (2) watching nightly ETL/reporting jobs for missed schedules or zero-row outputs; and (3) monitoring external policy bulletins for timely updates—always via low-frequency, read-only checks that never burden production systems." } }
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
      { zh: '回忆一下在建行跨行支付系统验收时，你抓到过哪类印象最深的业务流程漏洞或测试缺陷？怎么推动解决的？', en: 'Recall one memorable workflow gap or defect you caught during CCB payment system UAT—how did you drive it to resolution?', answer: { zh: "面试时我会只讲自己真实遇到过的小例子（绝不编造）——核心按四步说清楚：**① 当时测什么环节**（如某笔跨行交易在状态切换/超时或界面提示处的边界用例）；**② 怎么发现不一致**（对照业务流程图逐项验收时，发现提示文案或流转状态与业务规则不符）；**③ 怎么推动闭环**（整理复现步骤、截图与预期结果提交给对接研发，并跟进回归复测直至通过）；**④ 沉淀了什么习惯**（把这类边界场景补进验收清单，确保上线前不遗漏）。", en: "Keep it strictly real and concise in four steps: (1) what stage/flow you were testing (e.g., an edge-case state transition or unclear prompt during cross-bank payment UAT); (2) how you spotted the mismatch against the mapped workflow; (3) how you logged exact repro steps/screenshots and tracked it through re-testing; and (4) how you added that edge case back into the pre-launch checklist. *(Fill in your own specific real case before the interview!)*" } }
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
      { zh: '在 GenericLink-Java 里，你是怎么检测并抛出并发修改异常（`ConcurrentModificationException`）的？', en: 'In GenericLink-Java, how did you implement fail-fast `ConcurrentModificationException` detection?', answer: { zh: "使用的是 Java 集合经典的 **fail-fast（快速失败）机制**：链表内部维护一个修改计数器 `modCount`，每当发生会改变结构的操作（如 `add`、`remove`、`clear`）时就递增 `modCount`；创建迭代器 `Iterator`（或 `subList` 视图）时，会快照记录当时的 `expectedModCount = modCount`。后续每次调用 `next()` 或迭代器 `remove()` 前先校验两者是否相等，一旦发现不一致（说明迭代期间集合被外部结构性修改了），立刻抛出 `ConcurrentModificationException` 避免静默数据错乱。", en: "Using Java’s standard **fail-fast mechanism**: the list maintains a structural modification counter `modCount`, incremented on `add`, `remove`, or `clear`. Each `Iterator` (or `subList` view) captures `expectedModCount = modCount` at creation. Before every `next()` or iterator `remove()`, it checks `modCount == expectedModCount`; any mismatch throws `ConcurrentModificationException` immediately instead of silently corrupting traversal." } }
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
      { zh: '[现场切换英文] Could you briefly explain how you would protect patient privacy when running an LLM PoC in our hospital?', en: 'Could you briefly explain how you would protect patient privacy when running an LLM PoC in our hospital?', answer: { zh: "\"I would follow three strict rules: first, keep all data and local open-weight models strictly inside the hospital intranet—never send patient records to public cloud APIs; second, strip and de-identify personal identifiers before any testing; and third, enforce least-privilege access, audit logging, and human clinician review on every output.\"", en: "\"I would follow three strict rules: first, keep all data and local open-weight models strictly inside the hospital intranet—never send patient records to public cloud APIs; second, strip and de-identify personal identifiers before any testing; and third, enforce least-privilege access, audit logging, and human clinician review on every output.\"" } }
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
      zh: '【简历边界压力追问】看你简历，你做过 Stuverse（含 pgvector 检索）、NanoGPT 和 Flow Matching 实验，但还没在真实医院环境里部署过大模型或完整临床 AI。如果入职后科室让你协助评估或验证一个 AI 工具，你怎么补齐这块经验？',
      en: '[Resume Gap Pressure Probe] Your resume covers Stuverse (with pgvector retrieval), NanoGPT, and Flow Matching, yet you have not deployed production LLMs inside a real hospital. If our department asks you to evaluate or pilot an AI tool, how will you close the gap?'
    },
    intent: {
      zh: '最真实的“实事求是 + 务实补齐”压力题！严防虚标和画大饼，同时检验新人面对未知 AI 验证课题时，能否拿出一套清晰踏实的评估方法。',
      en: 'High-signal honesty & execution probe—rejects bluffing while testing whether you bring a disciplined, grounded evaluation playbook to a new AI task.'
    },
    framework: [
      { zh: '1 句话利落认短板（不绕弯、不趁机吹简历）：坦承没在医院生产环境部署过大模型，也没有临床 AI 上线经验', en: 'Own the gap in one clean sentence (no defensiveness, no resume brag): state plainly you have not deployed production LLMs or clinical AI inside a hospital' },
      { zh: '补齐动作 ① 先补业务与合规边界：先问清科室痛点、哪些数据绝不能出内网/必须脱敏、错误底线是什么（只做辅助、不替医生决策），不直接碰生产数据', en: 'Step 1 · Close the domain & compliance gap first: ask senior staff what exact workflow problem matters, what data cannot leave the intranet / must be de-identified, and what counts as an unacceptable error—never touch live data first' },
      { zh: '补齐动作 ② 隔离测试机从零跑通：查一手官方文档和部署指南，在独立离线测试机亲手走一遍安装、配置、接口联通、显存/耗时与报错日志，不会的直接记录下来请教前辈', en: 'Step 2 · Hands-on ramp-up in an isolated sandbox: follow primary docs to deploy a minimal setup offline yourself (installation, hardware/memory use, latency, logs, common failures), logging unknowns to verify with senior engineers' },
      { zh: '补齐动作 ③ 用脱敏真题做真实评测 + 沉淀文档：不轻信演示 Demo，拿经审批脱敏的真实样例（含无答案陷阱题）测答对率、瞎编/幻觉、响应速度与算力成本，把结果、失败案例和部署踩坑写成简明报告供科室拍板', en: 'Step 3 · Benchmark honestly & document everything: avoid vendor demos; test on approved de-identified cases (including unanswerable traps) for accuracy, hallucination, latency, and compute cost, then hand over an honest pros/cons report and runbook for team review' }
    ],
    answer: {
      zh: '老师说得很实在，我确实没有在医院生产环境部署过大模型，也没做过临床 AI 上线，这点我不绕弯子。如果科室让我协助评估或验证一个 AI 工具，我会老老实实分四步把这块经验补起来：\n第一步，**先问清业务和合规边界，不急着动手装软件**。先找科室前辈和业务同事确认三件事：这个工具到底要解决哪个具体痛点、哪些数据绝对不能出内网或必须先脱敏、出错的底线在哪（比如只能辅助查阅，不能替代临床判断）。\n第二步，**在独立隔离测试机里从零亲手跑一遍**。对照工具的官方文档和开源社区踩坑记录，自己一步步完成环境部署、离线加载模型或接入沙箱接口，重点盯住显存/资源占用、并发慢不慢、报错日志怎么看。以前没碰过的部署细节，我会边查边记，拿不准的直接带着具体现象去请教前辈。\n第三步，**不看宣传演示，拿脱敏真实样例建个小测试集**。用科室审批脱敏后的高频问题（尽量混进几条“资料里找不到答案”的陷阱题），统一跑完记录答对率、瞎编情况、响应时间和失败原因，把错例一条条挑出来看，而不是只交一个好看的平均分。\n第四步，**整理成客观报告和复现手册请前辈把关**。把部署步骤、硬件开销、好坏样例、局限性和维护风险如实写清楚交给科室判断——哪怕最终评估下来结论是“现阶段不适合上”，也能帮科室省下踩坑成本。我觉得新人补这块短板，靠的就是在安全隔离环境里把一次完整验证亲手走扎实。',
      en: 'That is completely fair—I have not deployed a production LLM or launched clinical AI in a hospital, and I won\'t pretend otherwise. If the department asked me to help evaluate or pilot an AI tool, I would close that gap in four concrete steps:\n\nFirst, **learn the workflow and compliance boundaries before installing anything**. I would confirm three things with senior staff and clinicians: the exact problem we are trying to solve, which data must stay on-premises or be de-identified, and the failure red lines (e.g., reference assistance only, never autonomous clinical decisions).\n\nSecond, **get hands-on in an isolated offline sandbox**. Following official documentation and real deployment notes, I would stand up a minimal setup myself—tracking hardware/memory usage, latency, error logs, and configuration pitfalls—and bring specific, well-documented questions to senior engineers whenever I hit a blind spot.\n\nThird, **benchmark on real de-identified cases instead of vendor demos**. Using approved sample questions (including unanswerable traps), I would log accuracy, hallucinations, response time, and failure modes, inspecting bad cases individually rather than reporting a single flattering average.\n\nFourth, **deliver an honest report and repeatable runbook for team review**. I would clearly document setup steps, compute costs, limitations, and maintenance risks so the department can decide objectively—even if the right answer is "not ready for adoption yet." That is the most reliable way for a junior engineer to build real hospital AI experience safely.'
    },
    followUps: [
      { zh: '如果科室让你对比两款外部供应商的文档问答工具，你第一步会先向供应商和科室分别要什么材料？', en: 'If asked to benchmark two vendor document-QA tools for the department, what materials would you request first from the vendors and from our team?', answer: { zh: "向**供应商**主要要三样：本地私有化部署的硬件资源清单与离线交付方式、数据安全承诺（绝不回传公网训练）以及标准测试接口/沙箱账号；向**科室内部**主要要三样：经审批脱敏后的真实高频问题样例（含部分无答案陷阱题）、认可的“正确标准答案与严重错误红线”，以及明确的使用场景预期（比如响应时间上限和医生复核流程）。材料对齐后再同场盲测才公平。", en: "From **vendors**, I would request hardware specs and offline deployment packaging, explicit data-residency commitments (zero external egress), and an isolated sandbox/API. From **our department**, I would request approved de-identified sample questions (including unanswerable traps), agreed ground-truth rubric and severe-error criteria, and workflow constraints (max latency and clinician review flow)—then benchmark both blind on the same set." } }
    ],
    pitfalls: {
      zh: '绝不要为了迎合面试官而硬吹自己部署过院内大模型！坦诚边界 + 与简历一致的团队协作说明 + 实打实的评测习惯，最受医院技术评委信任。',
      en: 'Never bluff about production hospital LLM deployments! Stay consistent with your resume, honest about boundaries, and anchored in disciplined evaluation.'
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
      zh: '【6分钟必问 · PPT 实担核查】你刚才 PPT 里讲了 Stuverse、NanoGPT/Flow Matching 和智源监控系统。直说：哪些核心代码和数据库表是你亲手写得最深的？最难调通的一个问题是什么？',
      en: '[6-Min Q&A · Code Ownership] Looking at your PPT projects (Stuverse, NanoGPT/Flow Matching, BAAI Monitor), which exact code and database tables did you personally go deepest on, and what was the trickiest issue you debugged?'
    },
    intent: {
      zh: '刚听完 4 分钟 PPT 后评委最爱出的“第 1 刀”！专门核实本人真实分工，既和简历保持一致又把亲手写透的代码亮出来。回答必须 75 秒内干脆利落！',
      en: 'The #1 opening probe right after your 4-min PPT! Verifies genuine hands-on ownership cleanly consistent with your resume—must stay crisp under 75–90 seconds.'
    },
    framework: [
      { zh: '前 25 秒清晰自然切分“项目全景 vs 本人最深模块”：Stuverse 团队整体覆盖简历里的 React Native、FastAPI、JWT、pgvector 推荐和 Docker 容器化（我参与了核心 PR 评审与联调，熟悉完整链路）；其中我本人亲手写得最深的是三块：① PostgreSQL 多对多表（`opportunities/events/tags`）；② `posts` 分页、`is_saved`、`check_block` 与逻辑软删除；③ 在会话基础上打通的全栈 `realtime/` WebSocket（60 秒 SHA-256 一次性 Ticket、`chat-contracts.md`、`test_realtime.py`）和前端 `ChatProvider` 未读红点。另外智源网页监控系统和 ANU 两项实验也是我亲手实践', en: 'First 25s: bridge resume scope to your deepest work smoothly—Stuverse spans React Native, FastAPI, JWT, pgvector recommendations, and Docker (where you reviewed/merged core PRs), while your deepest hands-on commits were: (1) PostgreSQL many-to-many tables (`opportunities/events/tags`), (2) Posts pagination/`is_saved`/`check_block`/soft delete, (3) full-stack WebSocket `realtime/` (60s SHA-256 one-time tickets + `test_realtime.py`) & frontend `ChatProvider` red dot; plus BAAI monitor and ANU experiments' },
      { zh: '后 50 秒讲 1 个真实提交里的联调排障闭环：比如把 WebSocket 实时层整合进团队聊天基础分支时，遇到前后端 API Origin 不一致导致鉴权换票失败以及 Ticket 过期重连竞态——先对齐客户端校验与 API Origin，再改为重连强制换新票并在 `test_realtime.py` 补全用例，彻底跑通', en: 'Next 50s: give 1 true debugging loop from your commits—integrating WebSocket realtime with the team’s chat branch hit auth/API-origin mismatch and ticket-expiry reconnection edge cases; fixed client validation & API origin alignment, forced fresh ticket exchange on reconnect, and locked tests in `test_realtime.py`' }
    ],
    answer: {
      zh: '（65–80 秒精准版）非常坦诚地汇报分工：在 **Stuverse** 跨校全栈团队项目里，整体覆盖了简历里的 JWT 认证、pgvector 推荐和 Docker Compose 容器化，我深度参与了多分支 PR 评审和联调、熟悉整体链路；其中由我本人一行行深耕代码最深的是三块——PostgreSQL 多对多关联表（`opportunities`、`events` 和标签关联表）、`posts` 后端模块（分页、`is_saved`、`check_block` 和保留审计留痕的逻辑软删除），以及在会话消息基础上扩展的全栈 **WebSocket 实时推送与未读红点**（后端 `realtime/` 60 秒 SHA-256 一次性 Ticket 鉴权、`chat-contracts.md` 与 `test_realtime.py`，前端 `ChatProvider` 与红点提醒）。此外智源网页内容监控系统和 ANU 两项生成模型实验也由我亲手完成。\n印象最深的一次排障是在把 WebSocket 实时层集成进团队聊天分支时，前端换取 Ticket 频繁失败、断线重连后红点不同步。我逐层查请求日志和契约字段，定位到客户端校验与后端 API Origin 没对齐，且重连时复用了已消费的一次性 Ticket。修复 `auth` 端 API Origin 配置、改为重连前强制重换新 Ticket 并在 `test_realtime.py` 补上用例后，前后端彻底稳定跑通。',
      en: '(Crisp 75-second delivery) Being completely transparent on ownership: our team app **Stuverse** covers the full stack on my resume—JWT auth, pgvector recommendations, and Docker Compose—where I reviewed/merged core PRs and know the full pipeline, while my own deepest line-by-line code centered on three modules: the PostgreSQL many-to-many tables (`opportunities`, `events`, and tag join tables), the `posts` module (pagination, `is_saved`, `check_block`, and audit-friendly soft deletion), and extending Chat into full-stack **WebSocket realtime messaging & unread red dots** (`realtime/` 60s SHA-256 one-time tickets, `chat-contracts.md`, `test_realtime.py`, plus React Native `ChatProvider`). I also developed the BAAI web monitor and completed both ANU coursework studies.\n\nOne real debugging loop: integrating my realtime layer into the team’s chat branch triggered ticket-exchange failures and red-dot drift on reconnect. Tracing logs revealed a client auth/API-origin mismatch plus reconnects retrying an already-consumed single-use ticket. Aligning client validation and API origin, forcing fresh ticket requests on reconnect, and adding tests in `test_realtime.py` fixed it cleanly.'
    },
    altAnswers: [
      {
        label: {
          zh: '备选版本二 · NanoGPT 调参卡瓶颈与多源语料突破视角（65–80 秒）',
          en: 'Alternative Version B · NanoGPT Tuning Plateau & Data-Mixing Breakthrough (65–80s)'
        },
        note: {
          zh: '术语核查（对照 `ass1/report.pdf`）：引入 TinyStories / WritingPrompts 属于**预训练阶段的多源语料混合训练 / 继续预训练（mixed-corpus / continued pre-training）**，**不是**后训练（SFT/RLHF/DPO 对齐阶段）。报告实测：单用 ROCStories 基线 PPL 24.91；加入 TinyStories 后从 26.34 降至 **24.67**；继续混入清洗截断后的 WritingPrompts 并续训小幅微调（`lr=5e-4, dropout=0.1`）后才进一步突破到 **21.23**。',
          en: 'Term check against `ass1/report.pdf`: mixing TinyStories & WritingPrompts is **mixed-corpus / continued pre-training**, NOT post-training (SFT/RLHF/DPO). Measured full-test PPL: ROCStories baseline `24.91`; adding TinyStories moved `26.34 → 24.67`; adding cleaned 5-sentence WritingPrompts + resumed checkpoints (`lr=5e-4, dropout=0.1`) broke through to **`21.23`**.'
        },
        zh: '（65–80 秒精准版）同样先坦诚汇报分工：在 **Stuverse** 团队项目里我深耕最深的是 PostgreSQL 多对多建表、`posts` 分页/拉黑校验与逻辑软删除，以及基于会话扩展的全栈 WebSocket 实时推送（60 秒 SHA-256 一次性 Ticket、`test_realtime.py` 与前端红点提醒），推荐和容器部分参与了 PR 评审与联调；智源网页监控系统和 ANU 的两项生成模型实验也由我亲手完成。\n要说最难调通、印象最深的问题，其实是 **NanoGPT** 那个项目——它非常“吃配置”，我把学习率、Dropout、模型宽度等参数轮番调了一遍，比如试过把 `n_head` 从 6 扩到 8、`n_embd` 从 384 扩到 400，结果单步训练耗时直接从 **200ms 飙到 1300ms**，效果反而不达预期；后来回头发现，官方默认的 baby-GPT 预设参数（6 层 6 头 384 维、`lr=1e-3, dropout=0.2`）反而是最稳的基线，但光在 ROCStories 单一数据集上调参，全量测试 PPL 始终卡在 **25 上下**（基线 **24.91**）很难往下破。\n后来我转换思路，从“死磕超参”转向**预训练阶段的多源语料混合与继续训练**（不是 SFT/RLHF 那种后训练）：先清洗并截断成统一的五句格式引入 **TinyStories**（PPL 从 26.34 稳步降到 **24.67**），再进一步按比例混入 **WritingPrompts**、配合从较强 checkpoint 续训及小幅降学习率/Dropout（`5e-4` / `0.1`），前后跑了 **17 组配比**，最终才把全量 PPL 大幅压到了 **21.23**。这段经历让我深刻意识到：**当模型效果卡瓶颈时，与其盲目堆参数或硬调超参，不如先回头治理和补充高质量数据**。',
        en: '(Crisp 75-second delivery) Starting cleanly on ownership: in **Stuverse**, my deepest hands-on code covered PostgreSQL many-to-many tables, `posts` (pagination, block checks, soft deletion), and full-stack WebSocket realtime messaging (60s SHA-256 one-time tickets, `test_realtime.py`, frontend unread red dots), alongside PR reviews/integration for recommendation and Docker branches. I also developed the BAAI web monitor and completed both ANU generative-model experiments.\n\nThe trickiest challenge to get right was actually **NanoGPT**. I swept through hyperparameters—learning rate, dropout, and even widening from `n_head=6, n_embd=384` to `n_head=8, n_embd=400`, which spiked step latency from **200ms to 1300ms** without meeting targets. Ironically, the official baby-GPT default preset (`lr=1e-3, dropout=0.2`) turned out to be the most stable baseline—yet tuning on ROCStories alone left full-test perplexity stuck right around **25** (`24.91` baseline).\n\nInstead of endlessly tuning hyperparameters, I pivoted to **mixed-corpus / continued pre-training** (still pre-training rather than SFT/RLHF post-training). First I cleaned and truncated **TinyStories** into 5-sentence format (moving PPL from 26.34 to **24.67**), then mixed in cleaned **WritingPrompts** while resuming from stronger checkpoints with slightly lower LR/dropout (`5e-4` / `0.1`). Across **17 mixing trials**, that finally broke full-test PPL sharply down to **21.23**—teaching me that when a model plateaus, fixing and enriching data beats blind hyperparameter tweaking.'
      }
    ],
    followUps: [
      { zh: '你在 `posts` 里把删除改成了逻辑软删除，如果数据库数据量大了，软删除记录越来越多怎么处理？', en: 'Since `posts` uses soft deletion, how would you manage table growth once deleted rows accumulate over time?', answer: { zh: "主要从“查询性能”和“容量治理”两层处理：① **短期保证查询快**：像我们现在过滤 `Post.is_active == True`，可以在 PostgreSQL 上建立**部分索引（Partial Index，`WHERE is_active = true`）**，让常用列表查询只扫描活跃数据、不受历史已删行拖累；② **长期控容量**：等数据量真正上来后，按时间制定归档策略——把超过保留期且已标记删除的冷记录定期搬迁到低成本历史归档表/冷存储（既保留审计可查，又保持热表瘦身），并做好备份验证。", en: "Handle both query speed and storage growth: (1) for immediate performance on `Post.is_active == True`, add a PostgreSQL **partial index (`WHERE is_active = true`)** so hot list queries skip deleted rows entirely; (2) as tables grow large over time, archive old inactive rows beyond the active retention window into a separate history/cold table—preserving audit traceability while keeping the live table lean." } }
    ],
    pitfalls: {
      zh: '忌在 6 分钟环节花 2 分钟泛泛重述项目背景，也绝不要误把队友的推荐/Docker 说成自己写的！直切真实分工 + 1 个真实排障闭环。',
      en: 'Skip re-explaining the PPT background and never claim teammates’ code—go straight to your exact commits + 1 genuine debugging story.'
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
      zh: '【6分钟必问 · 可演示成果追问】你 PPT 里列了可演示的成果（Stuverse 实时通讯与数据库模块、智源监控系统、ANU 实验报告）。如果只给你 60 秒现场演示，你会重点展示哪 3 个技术细节？',
      en: '[6-Min Q&A · Demo Proof] Your PPT lists demonstrable deliverables (Stuverse realtime & DB modules, BAAI monitor, ANU benchmark reports). With just 60 seconds to demo, which 3 technical details would you highlight?'
    },
    intent: {
      zh: '紧扣官方通知原话“可演示的成果”！考察你能否跳过花哨界面、直接亮出最硬核的工程细节（安全机制、留痕设计、测试与数据证据）。',
      en: 'Directly addresses "demonstrable deliverables" from the notice—tests whether you showcase real engineering substance (security, auditability, automated tests, empirical proof).'
    },
    framework: [
      { zh: '细节 1（Stuverse 安全鉴权与实时推送闭环）：展示先经 HTTPS 签发 60 秒一次性 Ticket（数据库查仅存 SHA-256 哈希）、建立 WebSocket 实时推消息并在前端亮起未读红点，再演示二次重放同一 Ticket 直接被拒', en: 'Detail 1 (Stuverse secure realtime loop): show HTTPS issuing a 60s single-use ticket (PostgreSQL storing only its SHA-256 hash), live WebSocket message delivery triggering the frontend red dot, and immediate rejection if replayed' },
      { zh: '细节 2（数据留痕与自动化测试证据）：展示 Posts 软删除后界面隐藏但 PostgreSQL 原记录保留可追溯，以及 `test_realtime.py` / `chat-contracts.md` 自动化测试全绿通过', en: 'Detail 2 (Auditability & automated tests): show Posts soft deletion hiding UI items while preserving PostgreSQL rows for audit, plus green `test_realtime.py` checks alongside `chat-contracts.md`' },
      { zh: '细节 3（工具落地与严谨评测证据）：展示智源网页监控的变更去重告警与异常日志，或 ANU 实验的 17 组 NanoGPT PPL 曲线与 32 页 Flow Matching 对比图表，证明“重验证、留证据、可复现”', en: 'Detail 3 (Ops tooling & empirical rigor): show BAAI monitor’s hash-diff alerts/logs or the ANU 17-run NanoGPT & 32-page Flow Matching benchmark charts—proving verifiable, reproducible work' }
    ],
    answer: {
      zh: '（60 秒精准版）如果只有 60 秒，我不会只点几个花哨页面，而是直接展示最能证明工程习惯的三个细节：第一，**演示 Stuverse 的 WebSocket 安全握手与未读红点**——先用已登录态换取 60 秒一次性 Ticket，顺手查一下 PostgreSQL 确认库里只存了 SHA-256 哈希没有明文，连上 WebSocket 实时收到消息并亮起红点，再故意拿同一张 Ticket 重连展示服务端立刻拒绝防重放；第二，**演示数据留痕与自动化测试**——在 Posts 里删一条帖子，展示前端已不可见但数据库里靠软删除完整保留了记录便于追溯，并现场跑一遍 `test_realtime.py` 证明核心路径有自动化测试护航；第三，**演示智源监控的去重日志或 ANU 实验数据表**——亮出异常捕获日志，或 17 组 NanoGPT 配比降 PPL（26.34→21.23）与 4 类坏例清单，证明我无论做工具还是做 AI 实验，交付的都是有日志、有测试、经得起核查的结果。',
      en: '(Crisp 60-second delivery) In 60 seconds, I would skip UI fluff and show three concrete engineering proofs. First, **Stuverse’s WebSocket ticket security & live delivery**: fetch a 60-second one-time ticket over HTTPS, verify PostgreSQL stores only its SHA-256 hash, push a live message triggering the frontend unread red dot, and replay the same ticket to show instant rejection. Second, **auditability & automated testing**: delete a Post to show it disappears from the UI while staying intact in PostgreSQL via soft deletion, then run `test_realtime.py` green alongside `chat-contracts.md`. Third, **observability & quantitative evidence**: show the BAAI monitor’s deduplicated alert/error logs or the ANU 17-trial NanoGPT PPL table (26.34 → 21.23) and 4-class error audit—proving reproducible, verifiable delivery.'
    },
    followUps: [
      { zh: '如果是智源的网页内容监控系统，怎么避免目标网站偶发超时或改版把整个定时任务拖死？', en: 'In the BAAI web monitoring tool, how do you prevent a target timeout or layout change from stalling the scheduler?', answer: { zh: "关键是做好**超时熔断、并发隔离和解析校验**：给每个 HTTP 请求都设明确的连接与读取超时及有限次退避重试，避免单个卡死网站拖住整批任务；每个目标站点独立 `try/except` 捕获异常并记日志后继续处理下一个；同时对抓取结果做基本结构与数量校验（比如连续异常返回空内容就发疑似改版告警并留存快照），不让单点故障影响全局调度。", en: "Apply strict timeouts, per-target isolation, and sanity checks: enforce connection/read timeouts with bounded backoff retries so one hanging site never stalls the batch; wrap each target in independent exception handling and structured logging; and detect layout drift via empty/abnormal extraction counts with alert snapshots so failures surface early without cascading." } }
    ],
    pitfalls: {
      zh: '忌只说“我可以给大家看登录页面和发帖页面”，也不要现场去演示队友写的功能！只展示你最熟、能秒答每一行原理的真实交付。',
      en: 'Never demo cosmetic UI or a teammate’s feature—show only modules where you can defend every line of design and code.'
    }
  },
  {
    id: 'q43',
    track: 'hit_domain',
    req: 'req2',
    freq: 'must',
    difficulty: 'core',
    timeSec: 90,
    title: {
      zh: '【6分钟必问 · 务实切入点】作为一名刚入职的医院信息中心新人，你觉得在日常工作里，自己能最先帮科室做哪些实在的事？如果科室后续要验证一些 AI 小工具，你会怎么配合？',
      en: '[6-Min Q&A · Grounded Contribution] As a new junior engineer in a Hospital Information Center, what practical work can you contribute first, and how would you help if the department evaluates small AI tools later?'
    },
    intent: {
      zh: '检验新人是否脚踏实地、摆得正位置！信息中心评委极反感校招生一上来大谈重构医院架构或代替医生看病，最喜欢“先做好本职支撑、再务实配合工具验证”的踏实人。',
      en: 'Tests humility and realistic job expectations! Panels dislike fresh grads pitching grandiose hospital overhauls—they value dependable support first and pragmatic small-scale evaluation second.'
    },
    framework: [
      { zh: '先摆正新人定位（绝不假大空）：信息中心首先保障医院日常运转与临床服务，我刚入职一定先跟着前辈学透现有系统、流程和规章，绝不眼高手低画大饼', en: 'Stay grounded (zero hype): start by learning existing workflows, systems, and rules from senior staff—never pitch unrealistic architecture overhauls' },
      { zh: '阶段 1（立刻能上手的 3 类实在活）：① 配合做好日常临床运维支持、系统升级前的测试验收与缺陷跟进（直接复用建行跨行支付测试验收与一线沟通经验）；② 承接规范的 SQL 提数、数据核对与报表脚本（守住只读权限与脱敏纪律）；③ 协助开发/维护科室内部轻量监控或自动核对小工具（复用智源网页监控与 Java/SQL 开发能力）', en: 'Phase 1 (immediate practical help): (1) frontline support, pre-launch UAT testing & defect tracking (transferring CCB UAT + service experience); (2) careful SQL reporting & data checks honoring privacy rules; (3) lightweight internal monitoring/checking tools (transferring BAAI monitor + Java/SQL skills)' },
      { zh: '阶段 2（科室有需求时务实配合 AI 验证）：绝不盲目鼓吹高风险临床诊疗 AI，而是配合科室围绕低风险、重复耗时高的内部场景（如制度/流程文档检索、文本规范检查或第三方 AI 工具评估），在严格遵守数据不出内网和脱敏的前提下，用真实样本跑清对照指标和错误清单，为科室提供客观参考', en: 'Phase 2 (pragmatic AI evaluation when needed): stay away from risky autonomous diagnosis; assist on low-risk repetitive tasks (internal SOP lookup, formatting checks, or evaluating vendor tools) strictly on-prem with de-identified data and honest benchmark reports' }
    ],
    answer: {
      zh: '（70 秒务实真诚版）作为刚入职的新人，我非常清楚信息中心不是空谈概念的地方，而是保障医院日常顺畅运转的支撑科室。所以我入职后不会好高骛远画大饼，而是分两步踏实干活：第一步，**先接住科室最实在的日常基础工作**——跟着前辈熟悉院内既有系统和规范，把临床一线工单沟通、新模块或厂商升级前的测试验收与问题闭环（正好用上我在建行做支付系统验收和一线服务的底子）、以及规范的 SQL 提数与数据核对干稳干细，有机会也帮科室写些像监控告警、自动巡检这样减少重复劳动的小工具。第二步，**如果后续科室有 AI 应用调研或小工具验证的需求**，我会保持非常务实的态度：严格守住患者数据脱敏和不出内网底线，优先配合低风险、纯辅助性的内部需求（比如制度文档查询或评估外部开源/厂商工具），像我做实验那样拿真实脱敏样本跑清准确率、耗时和坏例，把真实效果和局限如实汇报给科室，绝不夸大也不添乱。',
      en: '(Crisp 70-second grounded answer) As a new hire, I know an Information Center is first and foremost about keeping hospital operations steady—not pitching grand buzzwords. I would focus on two practical steps. First, **deliver reliably on foundational work**: learn the hospital’s real systems and rules humbly from senior colleagues, take ownership of frontline ticket communication, pre-launch UAT testing and defect tracking (drawing directly on my CCB payment UAT and service background), careful SQL data checks, and lightweight internal monitoring/automation tools like the one I built at BAAI. Second, **when the department needs help evaluating or piloting AI tools**, I would stay strictly grounded: uphold data privacy and intranet boundaries, focus on low-risk assistive use cases or objective vendor/open-source tool evaluations, and report honest benchmark metrics, latency, and failure cases rather than hype.'
    },
    followUps: [
      { zh: '如果入职头半年几乎全是常规运维支持、测试跟进和写 SQL，没有安排 AI 任务，你会觉得落差大吗？', en: 'If your first six months consist mostly of routine support, UAT testing, and SQL queries with no AI projects yet, would you feel disappointed?', answer: { zh: "完全不会觉得落差大。医院信息中心的首要职责本来就是保障全院日常系统稳定运转，作为没有医院经验的新人，头半年把常规支持、UAT 测试跟进和 SQL 提数扎扎实实做好，才能真正理解临床业务、赢得科室同事信任。AI 只是在有明确场景和需求时的加分工具，先守好本职基本盘、有需要时再稳妥配合验证，我认为是最靠谱的成长路径。", en: "Not at all. A hospital IT center’s core duty is keeping essential operations reliable. As a new hire with no prior hospital internship, spending the first six months mastering routine support, UAT, and SQL builds the clinical context and team trust required for anything more advanced. Strong fundamentals always come before flashy AI pilots." } }
    ],
    pitfalls: {
      zh: '忌用力过猛大谈“重构全院多院区 HIS/CDR 架构”或“做专科手术大模型”——这不仅脱离信息中心校招新人的真实职责，还显得很假大空！踏实、守底线、能干活、不添乱才是最高分。',
      en: 'Avoid pitching grandiose hospital-wide architecture overhauls or autonomous clinical models—stay humble, practical, and aligned with junior IT Center reality.'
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
      zh: '6 分钟结束前最常见的“临门一脚”总结题！要在 50–60 秒内把你的独特组合拳打得真诚踏实、不油腻不吹牛。',
      en: 'The classic final-60-second closer! Deliver your unique strengths sincerely, concisely, and without hype in under one minute.'
    },
    framework: [
      { zh: '一句话总起：我目前没有医院实习经历，但我是少见把**“扎实的编码与数据库动手能力 + 严谨实验评测习惯 + 两年强合规一线职场历练”**结合在一起的踏实候选人', en: 'One-sentence hook: candidly note no hospital internship yet, while uniting hands-on coding/DB skills, rigorous evaluation habits, and 2 years of regulated frontline experience' },
      { zh: '三条极短硬证据（每条 10 秒）：① 工程与实验能直接干活（Java/SQL 主力，Stuverse 真实全栈与安全 WebSocket 落地，智源监控系统，ANU 严谨定量实验）；② 职场沟通与合规底色稳（建行两年一线服务与跨行支付测试验收 + 智源跨部门协作）；③ 学得快、心态稳（英语专八 + 跨界完成 ANU 计算机硕士，甘愿从基础运维和提数踏实干起）', en: '3 crisp 10-second proofs: (1) real code & data delivery (Java/SQL, Stuverse realtime/DB, BAAI monitor, ANU benchmarks); (2) proven UAT, frontline service & cross-department teamwork; (3) fast learner (TEM-8 + ANU MComp) eager to start from fundamentals' },
      { zh: '10 秒真诚表态收尾：不把医院当跳板，希望长期踏实扎根在积水潭医院信息中心', en: '10s sincere close: not seeking a stepping stone—committed to growing steadily with Beijing Jishuitan Hospital’s Information Center' }
    ],
    answer: {
      zh: '（55 秒真诚收口稿）各位老师，我很坦诚：比起有医院实习的同学，我确实需要入职后从零学起院内业务。但我认为自己最难得的优势，是把**“能落地的技术底子、严谨的测试实验习惯，和成熟踏实的职场服务心态”**结合在了一起。第一，**动手能干活**——Java 和 SQL 是我的主力，我在 Stuverse 深入交付了多表建模、软删除接口和安全 WebSocket 实时通讯，在智源开发了网页内容监控系统，也做过严谨的 PyTorch 对比实验；第二，**做事稳、好沟通**——建行两年一线服务和跨行支付系统验收，加上智源跨部门对接，让我懂流程纪律、有耐心，能把业务需求和报错细节沟通清楚；第三，**学习快、沉得住气**——我用不到两年跨界完成 ANU 计算机硕士，加上英语专八，上手新系统新工具都很快。我非常看重这份工作，期待沉下心从每一项基础支持和任务做起，长期扎根积水潭医院信息中心。谢谢各位老师！',
      en: '(Crisp 55-second sincere closer) Panel members, I am candid that I will need to learn hospital workflows from scratch compared with peers who had hospital internships. Yet my strongest asset is combining **hands-on coding and database skills, disciplined evaluation habits, and mature frontline reliability** in one person. First, I deliver real code—grounded in Java and SQL, with verified full-stack database and secure WebSocket work in Stuverse, an internal monitoring tool at BAAI, and controlled PyTorch experiments at ANU. Second, I am steady and easy to work with—two years of frontline service and cross-bank payment UAT at CCB plus cross-department work at BAAI trained my process discipline and communication. Third, I learn fast and stay humble—proven by my ANU Master of Computing transition and TEM-8 fluency. I am genuinely committed to starting from foundational work and growing long-term with Beijing Jishuitan Hospital’s Information Center. Thank you!'
    },
    followUps: [
      { zh: '还有什么想反问评委老师的问题吗？（建议只问 1 个精炼踏实的问题，如：“如果新人入职，科室最看重前三个月先练好哪一块能力？”）', en: 'Do you have one brief question for the panel? (Tip: ask a grounded onboarding question, e.g., what skills matter most in a new hire’s first three months.)', answer: { zh: "老师您好，我有一个简短的问题想请教：如果我有幸加入咱们信息中心，作为刚入职的新人，科室最看重我在前三个月先熟悉和练好哪一类系统或具体工作，才能最快帮团队分担起来？谢谢老师！", en: "\"Thank you—just one brief question: if I join the Information Center, which specific system or routine workflow would be most valuable for me to focus on in the first three months so I can help the team effectively?\"" } }
    ],
    pitfalls: {
      zh: '忌超过 60 秒啰嗦重复；忌贬低其他候选人或说假大空口号；真诚、踏实、有具体实证最打动医院评委。',
      en: 'Keep it strictly under 60 seconds, avoid hype or comparing negatively with peers, and close with grounded sincerity.'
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
      { zh: '坦诚不心虚（先定调）：大方承认自己写得最顺手、底子最熟的是 **Java + SQL**（从大学课程里的 Java 工程训练打下的底子）；在写 Python 后端接口、监控脚本和 PyTorch 实验时，确实会像现代工程师一样合理借助 AI 辅助查语法和提效', en: 'Own it candidly without defensiveness: Java + SQL is your most comfortable primary stack, and you pragmatically use AI coding tools for syntax/boilerplate when building Python APIs, scripts, and PyTorch experiments' },
      { zh: '划清“AI 提效”与“本人硬核把控”的 3 条铁边界：① **表结构、契约与安全方案我亲自定**（PostgreSQL 多对多建模、Posts 逻辑软删除、60 秒 SHA-256 一次性 WebSocket Ticket）；② **实验矩阵与联调排障我亲自做**（NanoGPT 17 组配比与坏例归类、Flow Matching 多维对照、前后端 API Origin 与重连排错）；③ **交付前亲自写测试验证**（`test_realtime.py` / 单元测试逐条跑通，绝不盲贴看不懂的黑盒代码）', en: 'Draw 3 sharp boundaries of human ownership: (1) schemas, API contracts & security design (PostgreSQL tables, soft delete, 60s SHA-256 WS tickets); (2) experimental design & real log debugging (17-run NanoGPT, Flow Matching, auth/API-origin fixes); (3) automated verification (`test_realtime.py` & unit tests)—never shipping black-box code' },
      { zh: '顺势转成医院优势：医院后台生态本身大量使用 **Java + 关系型数据库**，我的主力习惯正好对口；而 Python 这边有扎实的编程与调试思维打底，读写脚本和做 AI 工具验证完全没问题', en: 'Pivot into hospital strength: hospital enterprise backends rely heavily on Java + SQL (your comfort zone!), while solid CS fundamentals let you read, debug, and validate Python scripts and AI tools reliably' }
    ],
    answer: {
      zh: '（65 秒满分诚实版）老师问得特别实在，我也完全不遮掩：我最顺手、平时写起来最有把握的主力语言确实是 **Java 和 SQL**（像课程里从零手写 Java 分层架构、链表优化和 JUnit 边界测试让我打下了很稳的底子）。至于 **Stuverse 后端、智源网页监控和 PyTorch 实验**这些 Python 代码，因为团队选型和 AI 生态都在 Python 上，我在写样板语法和查库 API 时确实会合理借助 AI 编程工具提效。但我一直守着三条底线：第一，**数据库表结构、接口契约和安全设计**必须是我自己想明白画出来的（比如 Stuverse 的多对多表、Posts 软删除和 60 秒一次性 SHA-256 Ticket 机制）；第二，**实验怎么控变量、报错日志怎么查怎么改**必须是我亲手跑通弄懂的；第三，**绝不交付自己看不懂的黑盒代码**，核心路径一定会写自动化测试验证。医院既有后台本身大量是 Java + 数据库，正好契合我的习惯；而 Python 侧的日常脚本与 AI 工具评估我也能高效稳妥地接住。',
      en: '(Crisp 65-second honest defense) That is a very fair question, and I want to be completely transparent: **Java and SQL** are indeed the languages I am most comfortable writing from scratch (built through solo Java layering, complexity optimization, and JUnit testing assignments). For Python projects like **Stuverse’s backend, the BAAI monitor, and PyTorch coursework experiments**, I do leverage modern AI tools to speed up syntax and boilerplate—while strictly owning three things myself: **database schemas, API contracts, and security design** (such as Stuverse’s many-to-many tables, soft deletion, and 60s SHA-256 single-use WS tickets); **controlled experimental setups and hands-on log debugging**; and **automated test verification** (`test_realtime.py`) so I never ship black-box code I cannot explain. Since many hospital backends run on Java and relational databases, my home stack aligns well, while my Python and testing workflow handles scripts and AI evaluations smoothly.'
    },
    followUps: [
      { zh: '那如果把你放到医院内网纯离线环境（没有外部 AI 编程助手可连），让你写一段 Java 或 SQL 处理病案数据，你会受影响吗？', en: 'Inside an air-gapped hospital intranet with zero external AI coding assistants, how would you perform writing Java or SQL?', answer: { zh: "核心的 **Java 和 SQL 基本功完全不受影响**。我平时写得最顺手、最习惯独立手写的就是 Java 分层、基础数据结构和 SQL 建模查询，这些不依赖外部 AI 工具就能稳稳完成；遇到陌生 API 细节或语法边界时，查内网本地离线文档（JDK Javadoc、PostgreSQL 文档）和现有项目源码也完全能解决。唯一会少掉的是写重复样板代码时的提速，但代码质量和排障能力不受影响。", en: "My core **Java and SQL** work would not be hampered at all. Those are the languages I am most comfortable writing from scratch without AI tools, and for unfamiliar API details I am completely used to consulting offline documentation (Javadoc, PostgreSQL docs) and existing repo code. I would simply lose a bit of boilerplate typing speed, not design quality or debugging ability." } }
    ],
    pitfalls: {
      zh: '忌硬撑撒谎说“我从不用 AI，Python 底层我也全手写背得滚瓜烂熟”（一追问立刻穿帮！）；也忌消极地说“我 Python 不会，都是 AI 生成的”（显得没把控力）。记住：**工具提效 + 我亲自把控设计/排障/验证 + 离线 Java/SQL 完全独立手写**！',
      en: 'Never bluff about never using AI, and never sound passive ("AI wrote it"). Pair honest productivity with rock-solid personal ownership of design, debugging, and offline Java/SQL fluency!'
    }
  }
];
