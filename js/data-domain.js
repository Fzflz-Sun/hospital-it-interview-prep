// 24 Bilingual Healthcare IT × AI Flashcards & 3 Practical Technical Drills
window.DOMAIN_DATA = {
  flashcards: [
    {
      id: 'fc01',
      cat: 'hit',
      term: 'HIS',
      full: { zh: '医院信息系统', en: 'Hospital Information System' },
      explain: {
        zh: '医院运转的“人财物大动脉”，覆盖门急诊挂号、划价收费、医保结算、药房药库、住院管理与医嘱流转。',
        en: 'The hospital’s operational & financial backbone: registration, billing, insurance settlement, pharmacy inventory, ADT, and order routing.'
      },
      pitch: {
        zh: '面试话术：“HIS 偏运营与收费流转，稳定性第一；做统计或 AI 验证时绝不能直连生产 HIS 跑重查询。”',
        en: 'Interview pitch: "HIS drives operational & billing flow—stability is paramount, so heavy analytics must run on replicas or CDR, never production HIS."'
      }
    },
    {
      id: 'fc02',
      cat: 'hit',
      term: 'EMR',
      full: { zh: '电子病历系统', en: 'Electronic Medical Record' },
      explain: {
        zh: '以患者临床诊疗过程为核心，记录主诉、现病史、查体、病程记录、手术记录、出院小结与护理文书。',
        en: 'Patient-centric clinical documentation system recording history, progress notes, operative reports, discharge summaries, and nursing records.'
      },
      pitch: {
        zh: '面试话术：“EMR 包含大量非结构化自由文本，是病历内涵质控、关键信息抽取与出院小结 AI 辅助验证的黄金场景。”',
        en: 'Interview pitch: "EMR’s rich unstructured text makes it the prime candidate for LLM quality-control and discharge-summary drafting PoCs."'
      }
    },
    {
      id: 'fc03',
      cat: 'hit',
      term: 'LIS',
      full: { zh: '实验室检验信息系统', en: 'Laboratory Information System' },
      explain: {
        zh: '连接血常规、生化、免疫等检验设备，负责标本条码全流程追踪、检验审核与危急值自动报警。',
        en: 'Interfaces with lab analyzers to track specimen barcodes, validate lab results, and trigger automated critical-value alerts.'
      },
      pitch: {
        zh: '面试话术：“LIS 产出高度结构化的时序数值，做趋势异常检测或 SQL 指标分析时要特别注意不同仪器的单位换算和参考范围。”',
        en: 'Interview pitch: "LIS provides structured time-series lab data—always check unit normalization and reference ranges across analyzers."'
      }
    },
    {
      id: 'fc04',
      cat: 'hit',
      term: 'PACS / RIS',
      full: { zh: '医学影像归档与通信系统 / 放射信息系统', en: 'Picture Archiving & Communication / Radiology Info System' },
      explain: {
        zh: '基于 DICOM 协议存储、传输和调阅 CT、MRI、DR、超声等影像，RIS 管理放射科预约排队与报告书写。',
        en: 'Stores and distributes CT, MRI, X-ray, and ultrasound scans via DICOM; RIS manages radiology scheduling and reporting.'
      },
      pitch: {
        zh: '面试话术：“PACS 单次检查影像体量极大，对存储和带宽敏感，也是肺结节/眼底等医疗 CV 模型验证的主要数据来源。”',
        en: 'Interview pitch: "PACS handles massive DICOM files and anchors medical computer-vision PoCs like nodule screening."'
      }
    },
    {
      id: 'fc05',
      cat: 'hit',
      term: 'ESB / 集成平台',
      full: { zh: '医院信息集成平台（企业服务总线）', en: 'Hospital Integration Platform (Enterprise Service Bus)' },
      explain: {
        zh: '通过统一消息总线和标准协议打通不同厂商的 HIS/EMR/LIS/PACS，消除点对点“蜘蛛网接口”。',
        en: 'Unifies multi-vendor HIS/EMR/LIS/PACS via a central message bus and standard protocols, eliminating brittle point-to-point interfaces.'
      },
      pitch: {
        zh: '面试话术：“多厂商接口扯皮时，第一时间查集成平台的原始报文日志与错误码，就能快速客观定责。”',
        en: 'Interview pitch: "When vendors finger-point over broken integrations, pulling raw ESB payload logs settles root cause objectively."'
      }
    },
    {
      id: 'fc06',
      cat: 'hit',
      term: 'CDR & EMPI',
      full: { zh: '临床数据中心 & 患者主索引', en: 'Clinical Data Repository & Enterprise Master Patient Index' },
      explain: {
        zh: 'CDR 汇聚全院患者 360° 临床数据；EMPI 通过身份证、姓名、手机号等规则将同一患者在不同卡/系统里的记录合并为唯一 ID。',
        en: 'CDR consolidates a 360° clinical patient view; EMPI resolves duplicate hospital card IDs into a single master patient identifier.'
      },
      pitch: {
        zh: '面试话术：“统计 30 天再入院率必须按 EMPI 聚合，否则同一患者换张就诊卡就会漏算。”',
        en: 'Interview pitch: "Readmission queries must group by EMPI—otherwise a patient with two registration cards gets undercounted."'
      }
    },
    {
      id: 'fc07',
      cat: 'standard',
      term: 'HL7 v2',
      full: { zh: '第七层健康信息传输标准 v2', en: 'Health Level Seven v2 Messaging' },
      explain: {
        zh: '医院院内最广泛使用的经典文本消息协议（管道符分隔），用于同步患者入出转（ADT）、医嘱（ORM）、检验结果（ORU）。',
        en: 'Classic pipe-delimited messaging standard powering real-time hospital syncing of ADT, orders (ORM), and lab results (ORU).'
      },
      pitch: {
        zh: '面试话术：“虽然 FHIR 更现代，但医院大量既有系统仍跑 HL7 v2，读懂 MSH/PID/OBX 段在排障时极实用。”',
        en: 'Interview pitch: "While FHIR is modern, HL7 v2 remains ubiquitous in hospitals—reading MSH/PID/OBX segments speeds up debugging."'
      }
    },
    {
      id: 'fc08',
      cat: 'standard',
      term: 'FHIR',
      full: { zh: '快速医疗互操作性资源标准', en: 'Fast Healthcare Interoperability Resources' },
      explain: {
        zh: 'HL7 推出的新一代互操作标准，采用 RESTful API + JSON/XML 资源模型（Patient、Observation、Encounter），对 Web 和 AI 极其友好。',
        en: 'Modern HL7 standard using RESTful APIs and JSON resources (Patient, Observation, Encounter)—ideal for web apps and AI services.'
      },
      pitch: {
        zh: '面试话术：“如果医院把临床数据封装成标准 FHIR JSON，给新 AI 应用验证喂数据会省掉大量重复适配。”',
        en: 'Interview pitch: "Exposing clean FHIR JSON resources dramatically lowers integration friction for new AI PoC services."'
      }
    },
    {
      id: 'fc09',
      cat: 'standard',
      term: 'DICOM',
      full: { zh: '医学数字成像和通信标准', en: 'Digital Imaging and Communications in Medicine' },
      explain: {
        zh: '国际通用医学影像格式与网络传输协议，单个 `.dcm` 文件同时包含像素矩阵和患者/设备检查元数据 Header。',
        en: 'International standard for medical imaging files and transmission, bundling pixel arrays with patient/scanner header metadata.'
      },
      pitch: {
        zh: '面试话术：“做医学影像 AI 验证时切记脱敏不只看图像角标，DICOM Header 标签里也藏着患者姓名和检查号！”',
        en: 'Interview pitch: "In imaging AI PoCs, remember to scrub PHI from DICOM header tags as well as burned-in image pixels!"'
      }
    },
    {
      id: 'fc10',
      cat: 'standard',
      term: 'ICD-10 / DRG / DIP',
      full: { zh: '国际疾病分类编码 & 医保按病组/病种分值付费', en: 'ICD-10 Coding & DRG / DIP Insurance Payment' },
      explain: {
        zh: 'ICD-10 统一疾病诊断编码；DRG/DIP 是医保支付改革核心模式，按病案首页主要诊断和手术编码分组结算。',
        en: 'ICD-10 standardizes diagnoses; DRG/DIP are value-based insurance reimbursement models driven by discharge summary coding.'
      },
      pitch: {
        zh: '面试话术：“病案首页 ICD 编码质控和 DRG 入组分析是医院最刚需的数据与 AI 应用验证场景之一。”',
        en: 'Interview pitch: "ICD coding quality checks and DRG/DIP grouping analytics are high-ROI hospital data & AI validation use cases."'
      }
    },
    {
      id: 'fc11',
      cat: 'hit',
      term: '智慧医院三位一体',
      full: { zh: '智慧医疗（电子病历评级）· 智慧服务 · 智慧管理', en: 'Smart Hospital Three-in-One Ratings' },
      explain: {
        zh: '国家卫健委三大核心建设评级：电子病历应用水平分级（0-8 级）、智慧服务分级（0-5 级）、智慧管理分级（0-5 级），常配互联互通测评。',
        en: 'NHC’s three national ratings: EMR Grading (L0–8, clinical), Smart Service (L0–5, patient), and Smart Management (L0–5, ops), alongside Interoperability.'
      },
      pitch: {
        zh: '面试话术：“评级不是走过场，它倒逼全院建好数据标准和诊疗闭环，正是后续 AI 落地的肥沃土壤。”',
        en: 'Interview pitch: "These ratings drive standardized data and closed-loop clinical safety—the exact foundation AI PoCs rely on."'
      }
    },
    {
      id: 'fc12',
      cat: 'security',
      term: '等保 2.0 (三级)',
      full: { zh: '网络安全等级保护 2.0（三级标准）', en: 'Multi-Level Protection Scheme 2.0 (Level 3)' },
      explain: {
        zh: '三甲医院核心业务系统（HIS/EMR 等）的法定安全基准，覆盖内外网隔离、身份鉴别、日志审计、入侵防范与容灾备份。',
        en: 'Mandatory cybersecurity baseline for tertiary hospital core systems covering network segmentation, access audit, intrusion defense, and DR.'
      },
      pitch: {
        zh: '面试话术：“任何新开发的院内脚本和 AI 服务上线验证前，都必须先过权限控制、日志留痕和内网隔离这几关。”',
        en: 'Interview pitch: "Before piloting any internal tool or AI service, I verify RBAC, audit logging, and intranet isolation per MLPS 2.0."'
      }
    },
    {
      id: 'fc13',
      cat: 'security',
      term: 'PHI 脱敏 / 去标识化',
      full: { zh: '受保护健康信息脱敏与防重识别', en: 'PHI De-identification & Anonymization' },
      explain: {
        zh: '数据进入测试库、科研或 AI 验证前，必须移除/替换姓名、身份证、电话、住址、病历号等直接标识，并防准标识组合重识别。',
        en: 'Stripping or pseudonymizing direct identifiers (name, ID, phone, address, MRN) and guarding quasi-identifiers before analytics or AI PoCs.'
      },
      pitch: {
        zh: '面试话术：“自由文本病历里常混入家属手机号或姓名，因此需要‘规则正则 + 医学 NER’双重脱敏，而非只删姓名列。”',
        en: 'Interview pitch: "Free-text notes often hide phone numbers or names, so I combine regex with NER rather than just dropping a name column."'
      }
    },
    {
      id: 'fc14',
      cat: 'security',
      term: 'CDSS & 诊疗闭环',
      full: { zh: '临床决策支持系统 & 医嘱/危急值闭环', en: 'Clinical Decision Support & Closed-Loop Safety' },
      explain: {
        zh: 'CDSS 在医生开医嘱时提示用药禁忌/剂量/诊疗规范；闭环管理确保医嘱、标本、输血、危急值每一步扫码核对可追踪。',
        en: 'CDSS alerts doctors to drug interactions/guidelines at order time; closed-loop tracking verifies every step of orders, meds, and critical labs.'
      },
      pitch: {
        zh: '面试话术：“传统规则型 CDSS 确定性强，LLM 语义理解强，两者结合是当前医院 AI 验证最稳妥的范式。”',
        en: 'Interview pitch: "Pairing deterministic rule-based CDSS with semantic LLM understanding is the safest architecture for clinical AI PoCs."'
      }
    },
    {
      id: 'fc15',
      cat: 'ai',
      term: 'RAG',
      full: { zh: '检索增强生成', en: 'Retrieval-Augmented Generation' },
      explain: {
        zh: '先从外部权威知识库（诊疗指南、医保政策、院内制度）检索相关片段，再让大模型基于原文生成带引用的回答。',
        en: 'Retrieves grounded passages from authoritative hospital docs (guidelines, policies, SOPs) so the LLM generates cited, up-to-date answers.'
      },
      pitch: {
        zh: '面试话术：“在医院动态知识场景，RAG 远优于直接微调：更新政策零重训成本、能精确溯源原文并显著压低幻觉。”',
        en: 'Interview pitch: "For evolving hospital policies, RAG beats fine-tuning: instant updates, clause-level citations, and lower hallucination."'
      }
    },
    {
      id: 'fc16',
      cat: 'ai',
      term: 'Hybrid Search + Rerank',
      full: { zh: '向量 + BM25 混合检索与重排', en: 'Dense + BM25 Hybrid Retrieval & Reranking' },
      explain: {
        zh: '向量检索擅长语义相似，BM25 擅长精确匹配专业术语/药品名/政策编码；先各自召回再用 Cross-Encoder Rerank 精排 Top-K。',
        en: 'Combines semantic vector search with exact keyword BM25 (crucial for drug names/ICD codes), refined by a cross-encoder reranker.'
      },
      pitch: {
        zh: '面试话术：“医疗充满精确编码和罕见药名，纯向量检索极易漏检，加 BM25 + Rerank 是提升医疗 RAG 召回率的必杀技。”',
        en: 'Interview pitch: "Medical jargon and ICD codes defeat pure vector search—BM25 hybrid search plus reranking is essential for recall."'
      }
    },
    {
      id: 'fc17',
      cat: 'ai',
      term: 'vLLM / Ollama',
      full: { zh: '本地私有化大模型推理引擎', en: 'On-Premise LLM Serving Engines' },
      explain: {
        zh: 'Ollama 开箱即用适合单机快速 PoC 验证；vLLM/SGLang 靠 PagedAttention 和连续批处理支撑多并发生产级私有化部署。',
        en: 'Ollama excels at 5-minute single-node prototyping; vLLM/SGLang uses PagedAttention and continuous batching for multi-user on-prem serving.'
      },
      pitch: {
        zh: '面试话术：“我用 Ollama 快速跑通原型，进入多医生并发验证阶段切到 vLLM 并暴露 OpenAI 兼容内网接口，做到患者数据零出院。”',
        en: 'Interview pitch: "Prototype fast with Ollama, then switch to vLLM behind an intranet OpenAI-compatible API for multi-clinician load testing."'
      }
    },
    {
      id: 'fc18',
      cat: 'ai',
      term: 'AWQ / GPTQ / GGUF',
      full: { zh: '大模型权重量化压缩技术', en: 'LLM Quantization Formats (INT8 / INT4)' },
      explain: {
        zh: '把 FP16 模型权重压缩到 INT8/INT4，大幅节省显存并提速，让 14B/32B 模型能在医院有限的 24G/48G 显卡上流畅运行。',
        en: 'Compresses FP16 weights to INT8/INT4 to slash VRAM needs and boost speed so 14B–32B models fit on hospital 24GB–48GB GPUs.'
      },
      pitch: {
        zh: '面试话术：“量化不是一开了之，我会用同一套院内评测集对比 FP16 与 INT4 的精度损失和首字延迟（TTFT）再拍板。”',
        en: 'Interview pitch: "Never quantize blindly—always benchmark FP16 vs. INT4 accuracy drop and TTFT on the same clinical eval set."'
      }
    },
    {
      id: 'fc19',
      cat: 'ai',
      term: 'LoRA / PEFT',
      full: { zh: '低秩自适应参数高效微调', en: 'Low-Rank Adaptation (Parameter-Efficient Fine-Tuning)' },
      explain: {
        zh: '冻结原模型主体参数，只训练极少量低秩旁路矩阵，低显存成本教会模型特定病历风格或严格 JSON 结构化抽取规范。',
        en: 'Freezes base weights and trains compact low-rank adapters to enforce strict hospital note styles or extraction schemas on modest GPUs.'
      },
      pitch: {
        zh: '面试话术：“知识靠 RAG，格式和专科表达规范才考虑 LoRA 微调，且前提是有脱敏并经医生审核的标注数据。”',
        en: 'Interview pitch: "Use RAG for knowledge and LoRA only for strict style/format control—using de-identified, clinician-verified data."'
      }
    },
    {
      id: 'fc20',
      cat: 'ai',
      term: 'Faithfulness & Abstention',
      full: { zh: '生成忠实度 & 未知拒答率', en: 'RAG Faithfulness & Abstention Accuracy' },
      explain: {
        zh: '忠实度衡量回答的每句论断是否严格忠于检索原文；拒答率检验知识库没有依据时模型能否老实说“未找到依据”而非瞎编。',
        en: 'Faithfulness verifies every claim is grounded in retrieved text; abstention measures whether the model says "not found" instead of fabricating.'
      },
      pitch: {
        zh: '面试话术：“我的医疗评测集必含 15%-20% 无答案陷阱题，专门压测模型的拒答防幻觉底线。”',
        en: 'Interview pitch: "My medical eval suites always include 15–20% unanswerable traps to stress-test hallucination abstention."'
      }
    },
    {
      id: 'fc21',
      cat: 'ai',
      term: 'Sensitivity / Precision / AUC',
      full: { zh: '灵敏度(召回率) · 精确率 · ROC曲线下面积', en: 'Sensitivity (Recall), Precision & AUROC' },
      explain: {
        zh: '医学模型核心指标：灵敏度衡量“真病人没漏诊的比例”（筛查最看重）；精确率衡量“报警里有几个是真的”（防医生报警疲劳）。',
        en: 'Core medical ML metrics: Sensitivity catches true positives (critical for screening); Precision curbs false alarms (preventing clinician alert fatigue).'
      },
      pitch: {
        zh: '面试话术：“筛查类 AI 看重高灵敏度防漏诊，但病历弹窗质控必须保高精确率，否则误报太多医生直接关掉插件。”',
        en: 'Interview pitch: "Screening prioritizes high Sensitivity, whereas EMR pop-up alerts need high Precision to prevent alert fatigue."'
      }
    },
    {
      id: 'fc22',
      cat: 'ai',
      term: 'Human-in-the-Loop',
      full: { zh: '人机协同闭环（医生最终审核）', en: 'Human-in-the-Loop Clinical Governance' },
      explain: {
        zh: 'AI 定位为“临床副驾驶”负责初筛、检索和草稿，关键医疗判断与文书签字权严格由执业医师把关，同时把医生修改反馈沉淀为迭代数据。',
        en: 'Positions AI as a copilot for lookup/drafting while licensed clinicians retain final sign-off, feeding edits back into quality improvement.'
      },
      pitch: {
        zh: '面试话术：“所有面向临床的 AI 原型都必须高亮原始依据并保留一键驳回与人工签字审计日志。”',
        en: 'Interview pitch: "Every clinical AI PoC should highlight source evidence and log physician review/approval for full accountability."'
      }
    },
    {
      id: 'fc23',
      cat: 'security',
      term: '双活容灾 & 应急预案',
      full: { zh: '高可用架构与医院信息系统停机应急演练', en: 'Active-Active HA & Downtime Contingency Plan' },
      explain: {
        zh: '医院 7×24 小时运转，通过集群双活、读写分离、定时异地备份及纸质/单机离线应急预案，把核心系统 RTO/RPO 压到最低。',
        en: '24/7 clinical continuity via active-active clusters, read replicas, automated backups, and rehearsed downtime workflows minimizing RTO/RPO.'
      },
      pitch: {
        zh: '面试话术：“突发门诊故障时，先保临床就诊秩序和快速止血恢复，绝不能为了查清楚根因让门诊干等半小时。”',
        en: 'Interview pitch: "In a peak-hour outage, restore clinical service and enact contingency first—never keep patients waiting to chase root cause."'
      }
    },
    {
      id: 'fc24',
      cat: 'ai',
      term: 'TTFT & 降级熔断',
      full: { zh: '首字延迟与 AI 服务优雅降级', en: 'Time-to-First-Token & Graceful Degradation' },
      explain: {
        zh: 'TTFT 决定医生等待的体感速度（流式输出大幅改善体验）；降级熔断确保即便 AI GPU 服务挂了，HIS/EMR 主业务丝毫不受影响。',
        en: 'TTFT drives perceived responsiveness via streaming; circuit breakers ensure an AI server crash never slows or blocks core HIS/EMR.'
      },
      pitch: {
        zh: '面试话术：“在医院把 AI 接入医生站，第一条架构铁律就是异步解耦+超时熔断，AI 挂了医生照常秒开医嘱。”',
        en: 'Interview pitch: "Rule #1 when embedding AI into clinician workstations: async decoupling and strict timeouts so HIS/EMR never stalls."'
      }
    }
  ],

  drills: [
    {
      id: 'drill_sql',
      badge: { zh: 'Req 1 · SQL 高频实战', en: 'Req 1 · Hospital SQL Pattern' },
      title: {
        zh: '住院患者平均住院日 & 30 天再入院率统计（CDR 只读库版）',
        en: 'Inpatient ALOS & 30-Day Readmission Rate via SQL Window Functions'
      },
      summary: {
        zh: '面试被问“怎么写 SQL 查再入院率 / 最近一次检验结果”时，能清晰说出 CTE + EMPI 主索引 + LAG/LEAD 窗口函数 + 只读备库防锁表，直接碾压只会 GROUP BY 的候选人。',
        en: 'When asked how to query readmissions or latest lab values, combining CTEs + EMPI + LAG()/ROW_NUMBER() + read-replica safety sets you apart instantly.'
      },
      code: `-- Always run on CDR / Read Replica, NEVER directly lock live HIS!
WITH target_admissions AS (
  SELECT
    empi_id,                          -- Enterprise Master Patient Index (dedup multi-card patients)
    admission_id,
    admit_time,
    discharge_time,
    DATEDIFF(discharge_time, admit_time) AS los_days,
    LAG(discharge_time) OVER (
      PARTITION BY empi_id
      ORDER BY admit_time
    ) AS prev_discharge_time
  FROM cdr_inpatient_visits
  WHERE primary_icd10 LIKE 'I50%'     -- e.g., Heart Failure ICD-10 prefix
    AND visit_status = 'DISCHARGED'   -- Exclude canceled / currently admitted
    AND discharge_time >= '2026-01-01'
    AND discharge_time <  '2027-01-01'
)
SELECT
  COUNT(*) AS total_discharges,
  ROUND(AVG(los_days), 2) AS avg_length_of_stay,
  SUM(
    CASE
      WHEN prev_discharge_time IS NOT NULL
       AND DATEDIFF(admit_time, prev_discharge_time) BETWEEN 0 AND 30
      THEN 1 ELSE 0
    END
  ) AS readmit_30d_cnt,
  ROUND(
    100.0 * SUM(
      CASE
        WHEN prev_discharge_time IS NOT NULL
         AND DATEDIFF(admit_time, prev_discharge_time) BETWEEN 0 AND 30
        THEN 1 ELSE 0
      END
    ) / NULLIF(COUNT(*), 0), 2
  ) AS readmit_30d_rate_pct
FROM target_admissions;`,
      takeaways: [
        { zh: '按 `empi_id` 分区而非单次就诊卡号，避免同一患者多卡漏算。', en: 'Partition by `empi_id`, not single visit card ID, to catch returning multi-card patients.' },
        { zh: '用 `discharge_time >= ... AND < ...` 替代 `YEAR(discharge_time) = 2026`，避免索引失效！', en: 'Use range predicates (`>=` and `<`) instead of `YEAR(col)` so the date index stays active!' },
        { zh: '用 `NULLIF(COUNT(*), 0)` 防止空科室除零报错，且不返回任何患者个人隐私字段。', en: 'Guard divide-by-zero with `NULLIF` and return only aggregated counts—zero PII exposed.' }
      ]
    },
    {
      id: 'drill_python',
      badge: { zh: 'Req 1 + Req 5 · Python 清洗与脱敏', en: 'Req 1 + Req 5 · Clinical Cleaning & PHI Scrubbing' },
      title: {
        zh: 'AI 验证前必做：病历文本 PHI 自动脱敏 + 异常值质控管道',
        en: 'Pre-PoC Pipeline: Automated PHI De-Identification & Clinical Sanity Checks'
      },
      summary: {
        zh: '把真实历史病历送进院内 AI 沙箱前，这段“正则 + 盐值哈希假名化 + 合理值域拦截”脚本能直观展示你的工程严谨度与合规意识。',
        en: 'Before feeding historical clinical text into an on-prem AI sandbox, this regex + salted pseudonymization + sanity-check pattern demonstrates real compliance rigor.'
      },
      code: `import hashlib, re
import pandas as pd

ID_CARD_RE = re.compile(r'\\b\\d{17}[\\dXx]\\b')
PHONE_RE   = re.compile(r'\\b1[3-9]\\d{9}\\b')

def pseudonymize_id(raw_id: str, secret_salt: str) -> str:
    """Stable one-way pseudonym so visits still link without exposing MRN."""
    return hashlib.sha256(f"{secret_salt}:{raw_id}".encode()).hexdigest()[:12]

def scrub_free_text_phi(text: str) -> str:
    """First-pass regex scrub (pair with Medical NER for person names/addresses)."""
    if not isinstance(text, str):
        return ""
    text = ID_CARD_RE.sub("[ID_REDACTED]", text)
    text = PHONE_RE.sub("[PHONE_REDACTED]", text)
    return text

def clean_clinical_batch(df: pd.DataFrame, salt: str):
    # 1. Immutable copy & deduplication
    clean = df.drop_duplicates(subset=["encounter_id"]).copy()
    # 2. Pseudonymize patient ID & scrub free text
    clean["patient_token"] = clean["empi_id"].astype(str).apply(lambda x: pseudonymize_id(x, salt))
    clean["note_clean"] = clean["clinical_note"].apply(scrub_free_text_phi)
    # 3. Quarantine physiological outliers instead of silently dropping
    invalid_mask = (clean["body_temp_c"] < 34.0) | (clean["body_temp_c"] > 43.0)
    quarantine = clean[invalid_mask]
    valid = clean[~invalid_mask].drop(columns=["empi_id", "patient_name", "clinical_note"], errors="ignore")
    return valid, quarantine`,
      takeaways: [
        { zh: '对异常生理指标（如体温 370℃）做“隔离留痕（Quarantine）”而非静默删除，方便回溯源系统录入错误。', en: 'Quarantine impossible vitals (e.g., 370°C) with audit logs instead of silently dropping rows.' },
        { zh: '用加盐哈希生成假名 ID，既去掉真实患者信息，又保留了同一患者多次就诊的关联分析能力。', en: 'Salted hashing strips real identity while preserving longitudinal visit linkage across encounters.' },
        { zh: '面试加分句：“正则负责强规则号段，真实病历里的医生手写姓名/住址我还会再叠加一道轻量化中文 NER。”', en: 'Interview bonus: "Regex catches structured IDs/phones, paired with lightweight NER for handwritten names and addresses."' }
      ]
    },
    {
      id: 'drill_ai_poc',
      badge: { zh: 'Req 2 · 私有化医疗 RAG 验证蓝图', en: 'Req 2 · On-Premise Medical RAG PoC Blueprint' },
      title: {
        zh: '医院私有化 AI 应用验证（PoC）最小闭环架构 & 评测清单',
        en: 'Minimal On-Premise Hospital AI Validation Architecture & Eval Rubric'
      },
      summary: {
        zh: '面对任何“如果让你用 AI 框架在医院做一个 XX 应用验证”的开放题，套用下面这套架构和评测框架，3 分钟讲得滴水不漏。',
        en: 'For any open-ended "How would you validate an AI app in our hospital?" question, this exact blueprint structures a rock-solid 3-minute answer.'
      },
      code: `[Hospital Intranet Sandbox - Zero External Internet Calls]
  1. Document Ingestion & Governance
     PDF/Word/SOP -> Layout & Table Parser -> Section-Aware Chunks
     Metadata: { doc_id, version, effective_date, dept, status="ACTIVE" }

  2. Hybrid Retrieval + Rerank (LangChain / LlamaIndex)
     Query -> [Dense Medical Embedding (FAISS/Milvus)] + [BM25 Exact Terms]
           -> Reciprocal Rank Fusion -> Cross-Encoder Reranker (Top-5)

  3. On-Premise LLM Serving (Ollama for MVP -> vLLM for Multi-User Load)
     Prompt Contract:
       - Answer ONLY using retrieved chunks; cite [Doc Title + Clause]
       - If evidence is missing/conflicting -> output explicit ABSTENTION
       - Deterministic rules (dosage bounds / ICD lookup) -> Python Rule Engine

  4. Quantitative PoC Gate (80-100 Real Cases + 20% Unanswerable Traps)
     [Retrieval]  Recall@5 >= 90% | MRR
     [Safety]     Faithfulness >= 95% | Abstention Accuracy >= 95% | Critical Hallucination = 0
     [Ops / UX]   TTFT < 1.5s (Streaming) | Fallback Circuit Breaker to HIS/EMR
     [Clinical]   Blind Review by 3-5 Frontline Staff + Edit Rate / Time Saved`,
      takeaways: [
        { zh: '明确标注“元数据版本号与生效日期”，一眼看出你懂医院医保/制度频繁更新的痛点。', en: 'Explicit `version` & `effective_date` metadata shows real awareness of evolving hospital policies.' },
        { zh: '清晰区分：确定性规则归代码，语义理解与摘要归大模型，最终签字归医生。', en: 'Clean boundary: deterministic checks in code, semantic drafting in LLM, final sign-off with clinicians.' },
        { zh: '把“成功门槛”提前量化写进验证方案，进可推进试点、退可理性证伪省预算。', en: 'Pre-defining quantitative pass/fail gates turns every PoC into actionable evidence for leadership.' }
      ]
    }
  ]
};
