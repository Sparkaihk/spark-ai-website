export type PathologyCopy = { zh: string; en: string; zhTW: string };
export function copy(zh: string, en: string, zhTW: string): PathologyCopy {
  return { zh, en, zhTW };
}

export const pathology = {
  name: copy("数智病理云", "Digital Pathology Cloud", "數智病理雲"),
  title: copy("为数智病理云提供长期可信的影像存储与生命周期治理底座", "Trusted long-term image storage and lifecycle governance for digital pathology", "為數智病理雲提供長期可信的影像儲存與生命週期治理底座"),
  subtitle: copy("兼容现有设备 · 数据全程留院 · 轻量试点验证 · 开放中立生态", "Existing equipment compatibility · On-premises data · Lightweight pilot validation · Open, neutral ecosystem", "兼容現有設備 · 數據全程留院 · 輕量試點驗證 · 開放中立生態"),
  apply: copy("申请 90 天轻量验证方案", "Request a 90-day pilot plan", "申請 90 天輕量驗證方案"),
  architecture: copy("了解 DLSM 技术架构", "Explore the DLSM architecture", "了解 DLSM 技術架構"),
  scope: copy("面向中国内地医疗机构的拟议院内部署与试点方案；设备、接口、性能与交付范围以现场调研、书面约定和验收结果为准。平台不提供病理诊断。", "Proposed on-premises deployment and pilot for mainland Chinese healthcare institutions. Equipment, interfaces, performance and delivery scope depend on discovery, written agreement and acceptance. The platform does not provide pathology diagnoses.", "面向中國內地醫療機構的擬議院內部署與試點方案；設備、接口、性能與交付範圍以現場調研、書面約定和驗收結果為準。平台不提供病理診斷。"),
  scenarioTitle: copy("按应用场景设计解决方案", "Solutions by use case", "按應用場景設計解決方案"),
  scenarios: [
    { title: copy("医院与县域医共体", "Hospitals & county medical consortia", "醫院與縣域醫共體"), items: [
      copy("海量全切片影像（WSI）高速调阅验证，按访问频率和留存要求分级归档，评估降本空间。", "Validate high-volume whole-slide image (WSI) retrieval and assess cost savings from tiered archival based on access and retention needs.", "海量全切片影像（WSI）高速調閱驗證，按存取頻率和留存要求分級歸檔，評估降本空間。"),
      copy("历史影像完整性校验、可信恢复演练及合规留存。", "Validate historical image integrity, rehearse trusted recovery and support compliant retention.", "歷史影像完整性校驗、可信恢復演練及合規留存。"),
      copy("预留医保病理云索引编码字段，按当地接口规范与授权要求评估合规对接。", "Reserve medical-insurance pathology index fields and assess integration against local interface and authorization requirements.", "預留醫保病理雲索引編碼欄位，按當地接口規範與授權要求評估合規對接。")
    ]},
    { title: copy("多中心科研与联合体", "Multicenter research & consortia", "多中心科研與聯合體"), items: [
      copy("在院方审批和授权范围内建设标准基线库，记录来源、版本及质量指标。", "Build standardized baseline repositories within institutional approval and authorization, documenting provenance, versions and quality metrics.", "在院方審批和授權範圍內建設標準基線庫，記錄來源、版本及質量指標。"),
      copy("县域成本基线与三甲医院临床复核标准互补，明确各机构责任。", "Complement county cost baselines with tertiary-hospital clinical review criteria and define institutional responsibilities.", "縣域成本基線與三甲醫院臨床複核標準互補，明確各機構責任。"),
      copy("科研课题和日常业务独立核算；跨机构研究另行履行伦理、授权和数据安全审查。", "Account for research projects and routine operations separately; cross-institution research requires its own ethics, authorization and data-security review.", "科研課題和日常業務獨立核算；跨機構研究另行履行倫理、授權和數據安全審查。")
    ]},
    { title: copy("算力与数据基础设施", "Compute & data infrastructure", "算力與數據基礎設施"), items: [
      copy("在院方授权范围内衔接异构算力调度，不默认向外部算力发送影像。", "Integrate heterogeneous compute scheduling within hospital authorization; no default transfer of images to external compute.", "在院方授權範圍內銜接異構算力調度，不默認向外部算力發送影像。"),
      copy("对磁盘、对象存储、闪存及可选光学介质开展分级存储对比和 TCO 评估。", "Compare tiered disk, object storage, flash and optional optical media using total cost of ownership (TCO).", "對磁盤、對象儲存、閃存及可選光學介質開展分級儲存對比和 TCO 評估。"),
      copy("安全退租：交还目录和审计证据；在法定留存约束下清理经授权可删除的副本，验证销毁结果与残留风险。", "Secure exit: return catalogues and audit evidence; subject to mandatory retention, remove authorized disposable copies and verify destruction and residual risk.", "安全退租：交還目錄和審計證據；在法定留存約束下清理經授權可刪除的副本，驗證銷毀結果與殘留風險。")
    ]}
  ],
  flowTitle: copy("4 步轻量合作流程", "Four-step engagement model", "4 步輕量合作流程"),
  steps: [
    { duration: copy("10 个工作日", "10 working days", "10 個工作日"), title: copy("现场调研与需求基线", "Discovery & baseline", "現場調研與需求基線"), body: copy("盘点扫描仪、病理系统、影像规模、存储成本和访问需求；确认隔离环境及验收基线。", "Inventory scanners, pathology systems, image volume, storage cost and access needs; agree the isolated environment and acceptance baseline.", "盤點掃描儀、病理系統、影像規模、儲存成本和存取需求；確認隔離環境及驗收基線。") },
    { duration: copy("90 天", "90 days", "90 天"), title: copy("院内隔离环境轻量验证", "Isolated on-premises pilot", "院內隔離環境輕量驗證"), body: copy("优先采用只读零侵入接入方案；按审批范围验证完整性、调阅、归档和恢复，不改变现有临床流程。", "Prefer read-only, non-invasive integration; validate integrity, retrieval, archival and restoration within approvals without changing clinical workflows.", "優先採用唯讀零侵入接入方案；按審批範圍驗證完整性、調閱、歸檔和恢復，不改變現有臨床流程。") },
    { duration: copy("独立验收", "Independent acceptance", "獨立驗收"), title: copy("指标验收与 TCO 核算", "Metrics & TCO review", "指標驗收與 TCO 核算"), body: copy("院方或独立评估方核验恢复成功率、调阅时延、完整性、目录重建和总拥有成本；结果不与采购绑定。", "The hospital or an independent evaluator reviews recovery success, retrieval latency, integrity, catalogue reconstruction and TCO, independently of procurement.", "院方或獨立評估方核驗恢復成功率、調閱時延、完整性、目錄重建和總擁有成本；結果不與採購綁定。") },
    { duration: copy("院方决策", "Hospital decision", "院方決策"), title: copy("续用、扩容或无损退出", "Continue, expand or exit", "續用、擴容或無損退出"), body: copy("由院方自主选择；退出时依约交付数据目录、校验清单和日志，验证独立恢复并依法处理临时副本。", "The hospital chooses. On exit, hand over catalogues, checksums and logs as agreed, validate independent recovery and lawfully dispose of temporary copies.", "由院方自主選擇；退出時依約交付數據目錄、校驗清單和日誌，驗證獨立恢復並依法處理臨時副本。") }
  ],
  commitments: [
    copy("不强制绑定硬件采购", "No mandatory hardware purchase", "不強制綁定硬件採購"),
    copy("院方保留身份映射表与密钥", "Hospital retains identity mappings and keys", "院方保留身份映射表與密鑰"),
    copy("支持脱离平台独立重建目录（作为退出验收项）", "Independent catalogue reconstruction outside the platform (exit acceptance criterion)", "支持脫離平台獨立重建目錄（作為退出驗收項）")
  ],
  stages: [
    { title: copy("只读接入", "Read-only access", "唯讀接入"), body: copy("现有 WSI 扫描仪、病理系统及文件、对象存储；不默认改写源数据。", "Existing WSI scanners, pathology systems, files and object stores; no default source-data writes.", "現有 WSI 掃描儀、病理系統及檔案、對象儲存；不默認改寫源數據。") },
    { title: copy("治理与校验", "Govern & verify", "治理與校驗"), body: copy("目录、来源、校验值、访问权限、保留规则与操作记录；身份映射和密钥由院方管理。", "Catalogue, provenance, checksums, access, retention and activity records; the hospital controls mappings and keys.", "目錄、來源、校驗值、存取權限、保留規則與操作記錄；身份映射和密鑰由院方管理。") },
    { title: copy("分级归档", "Tiered archival", "分級歸檔"), body: copy("在线调阅层与长期留存层分工，比较磁、电、光介质；冷原件恢复时间按实际环境验证。", "Separate online retrieval and long-term retention tiers, comparing magnetic, solid-state and optical media; validate cold-original restoration time.", "線上調閱層與長期留存層分工，比較磁、電、光介質；冷原件恢復時間按實際環境驗證。") },
    { title: copy("授权服务与可移交证据", "Authorized service & portable evidence", "授權服務與可移交證據"), body: copy("授权接口、恢复演练、可移交目录及校验清单；不向未获许可的 AI 训练流程开放数据。", "Authorized interfaces, restoration drills and portable catalogues and checksums; no data access for unauthorized AI training.", "授權接口、恢復演練、可移交目錄及校驗清單；不向未獲許可的 AI 訓練流程開放數據。") }
  ],
  securityTitle: copy("安全与合规：院方掌握数据主权", "Security & compliance: hospital-controlled data", "安全與合規：院方掌握數據主權"),
  restrictions: [
    copy("原始影像与患者身份映射表不出院，试点处理在院内隔离环境执行；任何例外须另行审批，不纳入默认方案。", "Original images and patient identity mappings stay within the hospital; the pilot runs in an isolated on-premises environment. Exceptions require separate approval and are excluded by default.", "原始影像與患者身份映射表不出院，試點處理在院內隔離環境執行；任何例外須另行審批，不納入默認方案。"),
    copy("境外人员默认不访问，香港节点不默认接收或远程访问内地医疗数据。", "Overseas access is denied by default; the Hong Kong node does not receive or remotely access mainland medical data by default.", "境外人員默認不存取，香港節點不默認接收或遠程存取內地醫療數據。"),
    copy("未经授权绝不用于模型训练；任何后续训练须另行审查处理依据、伦理及适用监管要求。", "No unauthorized model training. Any future training must separately satisfy lawful-processing, ethics and applicable regulatory requirements.", "未經授權絕不用於模型訓練；任何後續訓練須另行審查處理依據、倫理及適用監管要求。")
  ],
  separations: [
    copy("技术指标与商业采购分离：独立确认验收结果。", "Technical acceptance is separate from commercial procurement: independently confirm acceptance results.", "技術指標與商業採購分離：獨立確認驗收結果。"),
    copy("试点预算与科研课题经费分离：分别立项、记录和核算。", "Pilot budgets are separate from research funding: distinct approvals, records and accounting.", "試點預算與科研課題經費分離：分別立項、記錄和核算。"),
    copy("软件平台与硬件设备采购分离：不强制指定采购品牌。", "Software platform and hardware procurement are separate: no mandated hardware brand.", "軟件平台與硬件設備採購分離：不強制指定採購品牌。")
  ],
  reference: copy("面向中国内地医疗机构，项目设计和交付应遵循适用的《中华人民共和国个人信息保护法》《医疗卫生机构网络安全管理办法》以及院方医疗数据分类分级、等级保护和留存要求。以下为设计与试点原则，不代表已获监管认证或等保测评结论。", "For mainland Chinese healthcare institutions, project design and delivery must follow the applicable Personal Information Protection Law, Cybersecurity Management Measures for Medical and Health Institutions, and institutional medical-data classification, graded protection and retention requirements. These are design and pilot principles, not a claim of regulatory certification or completed security assessment.", "面向中國內地醫療機構，項目設計和交付應遵循適用的《中華人民共和國個人信息保護法》《醫療衛生機構網絡安全管理辦法》以及院方醫療數據分類分級、等級保護和留存要求。以下為設計與試點原則，不代表已獲監管認證或等保測評結論。"),
  ecosystemTitle: copy("开放、中立、联合的技术生态", "Open, neutral and collaborative ecosystem", "開放、中立、聯合的技術生態"),
  ecosystem: [
    { title: copy("向上兼容", "Application compatibility", "向上兼容"), body: copy("面向主流病理辅助诊断 AI 和远程会诊系统设计授权接口，具体兼容性按版本、接口及院方审批验证；不替代临床诊断。", "Design authorized interfaces for mainstream pathology AI and remote consultation systems. Validate compatibility by version, interface and hospital approval; no replacement for clinical diagnosis.", "面向主流病理輔助診斷 AI 和遠程會診系統設計授權接口，具體兼容性按版本、接口及院方審批驗證；不替代臨床診斷。") },
    { title: copy("向下适配", "Infrastructure compatibility", "向下適配"), body: copy("面向多品牌 WSI 扫描仪和磁盘、对象存储、可选光盘及蓝光归档介质，按现场条件验证，不限定单一厂商。", "Support an integration approach for multi-vendor WSI scanners, disk, object storage and optional optical or Blu-ray archive media, subject to site validation without exclusive vendor requirements.", "面向多品牌 WSI 掃描儀和磁盤、對象儲存、可選光盤及藍光歸檔介質，按現場條件驗證，不限定單一廠商。") },
    { title: copy("产学研协作", "Industry & research collaboration", "產學研協作"), body: copy("以粤港澳大湾区算力底座为协作方向，面向科研院所和三甲医院开展联合技术验证、标准研究与临床复核方法讨论；具体合作以双方书面确认及审批为准。", "Pursue collaboration around Greater Bay Area computing infrastructure, research institutes and tertiary hospitals for joint validation, standards research and clinical-review methods, subject to written confirmation and approvals.", "以粵港澳大灣區算力底座為協作方向，面向科研院所和三甲醫院開展聯合技術驗證、標準研究與臨床複核方法討論；具體合作以雙方書面確認及審批為準。") }
  ],
  about: copy("光慧科技有限公司（Spark AI Technology Limited）围绕 AIDC 运维、DLSM 数据生命周期治理和医疗影像长期治理开展技术研发与方案设计。依托香港与大湾区协作布局，提供技术交流、院内需求评估和轻量试点设计；临床数据的存储和访问严格按院方及适用法规要求执行。", "Spark AI Technology Limited develops technology and solution designs for AIDC operations, DLSM data lifecycle governance and long-term medical image governance. Our Hong Kong and Greater Bay Area collaboration strategy supports technical exchange, hospital discovery and lightweight pilot design; clinical-data storage and access follow institutional and applicable legal requirements.", "光慧科技有限公司（Spark AI Technology Limited）圍繞 AIDC 運維、DLSM 數據生命週期治理和醫療影像長期治理開展技術研發與方案設計。依託香港與大灣區協作佈局，提供技術交流、院內需求評估和輕量試點設計；臨床數據的儲存和存取嚴格按院方及適用法規要求執行。"),
  contact: copy("请提供机构名称、现有系统类型、影像规模区间、调研联系人和拟验证目标。请勿在邮件或官网上传患者信息、真实影像、身份映射表或密钥。", "Include institution, existing system types, estimated image-volume range, discovery contact and validation objectives. Do not email or upload patient information, real images, identity mappings or keys.", "請提供機構名稱、現有系統類型、影像規模區間、調研聯絡人和擬驗證目標。請勿在電郵或官網上傳患者信息、真實影像、身份映射表或密鑰。")
};
