/**
 * ZHANG MUSEUM — 张志鸿纪念馆
 * i18n · 开馆/闭馆双主题 · 滚动显现 · B站懒加载 · Matrix雨（闭馆限定）
 */

// ════════════════════════════════════════════
// I18N
// ════════════════════════════════════════════
const i18n = {
    zh: {
        'nav.hall1': '长廊', 'nav.hall2': '展厅', 'nav.hall3': '影音厅',
        'nav.hall4': '阅览室', 'nav.hall5': '仪器室', 'nav.exit': '档案室',
        'nav.theme': '闭馆', 'nav.pdf': '简历',

        'atrium.name': '张志鸿纪念馆',
        'atrium.role': '工业数据 × AI 工程师 —— 一座关于「让机器理解世界」的小型博物馆',
        'atrium.who.label': "馆长手记 / CURATOR'S NOTE",
        'atrium.who': '化工 × 数学 × AI 交叉背景。<b>八年旅美</b>，三年工业一线。白天让 IoT 数据上云、让压缩机少停机；晚上用 manim 把数学画成视频。我相信 <b>AI 放大工程判断</b>，而不是替代它。',
        'atrium.status': '求职中 · OPEN TO WORK',
        'atrium.loc': '中国 · 上海',
        'atrium.impact.label': '镇馆数据 / SELECTED IMPACT',
        'atrium.scroll': '向下滚动，开始参观',
        'impact.1': '异常响应提速 — 加氢站 IoT 预警系统',
        'impact.2': '设备故障率下降 — 预测性维护看板',
        'impact.3': '原型周期压缩 — AI 智能体工程工作流',

        'tour.label': '导览台 / CHOOSE YOUR ROUTE',
        'tour.r1.title': '⚡ 快速路线', 'tour.r1.who': '招聘方 · 3 分钟',
        'tour.r1.desc': '中庭 → 镇馆数据 → 直达档案室取简历 PDF。不绕路。',
        'tour.r2.title': '🔬 深度路线', 'tour.r2.who': '技术同行 / 面试官 · 15 分钟',
        'tour.r2.desc': '作品展厅（铭牌三视角）→ 影音厅 → 仪器室 → 长廊闭环。',
        'tour.r3.title': '🚶 漫游路线', 'tour.r3.who': '路人 / 朋友 · 随意',
        'tour.r3.desc': '影音厅先看片子，阅览室看书品，长廊听故事。出口有彩蛋。',

        'hall1.title': '经历长廊',
        'hall1.intro': '从纽约的课堂到上海的加氢站，一条把数据变成判断的路。',
        'job1.company': '中石化氢能源（上海）', 'job1.role': 'IT运维工程师 & 数据分析师',
        'job1.bullet1': '搭建边缘传感器数据平台，实现制造业 IoT 预警数据实时上云，异常检测响应时间缩短 80%',
        'job1.bullet2': '作为技术负责人与高校联合研发隔膜压缩机预测性维护系统，融合 ML 模型与化工领域知识',
        'job1.bullet3': '引入 AI 智能体开发工作流（多 Agent 流水线 + AI 结对编程），将原型开发周期从 2 周压缩至 3 天',
        'job1.bullet4': '搭建数据可视化看板，为运营团队提供实时决策支持，设备故障率降低 35%',
        'jobf.company': '自由数据分析师（独立接单）', 'jobf.role': '数据分析与金融建模',
        'jobf.bullet1': '为多家初创客户提供数据分析服务：股票市场信号研究、回测框架搭建与金融时序分析',
        'jobf.bullet2': '搭建自动化数据管道与可视化看板，交付可直接使用的投资组合风险评估与市场趋势报告',
        'job2.company': '耶希瓦大学', 'job2.role': '数据科学项目研究员',
        'job2.bullet1': 'Capstone 项目：优化 CNN 语音识别模型，测试集准确率提升 10%',
        'job2.bullet2': '保险预测项目：使用 Sklearn/TensorFlow 构建预测模型，准确率从 73% 提升至 88%',
        'job2.bullet3': 'AWS 数据分析：分析 COVID-19 对股市影响，Tableau 可视化展示',
        'job3.company': '上海财经大学海外考试中心', 'job3.role': '监考及机房维护',
        'job3.bullet1': '负责考试中心 IT 设备日常维护与网络管理',
        'job3.bullet2': '保障托福/GRE 等大型考试系统稳定运行',
        'tag.pdm': '预测性维护', 'tag.it': 'IT支持', 'tag.net': '网络管理',
        'edu1.school': '耶希瓦大学', 'edu1.degree': '理学硕士，数据分析与可视化', 'edu1.time': '2019 — 2021 | 纽约',
        'edu2.school': '加尔文大学', 'edu2.degree': '理学学士，数学（辅修工程/化学）', 'edu2.time': '2012 — 2017 | 密歇根',

        'hall2.title': '作品展厅',
        'hall2.intro': '每件展品配三块铭牌：业务价值给招聘方，技术细节给面试官，幕后给愿意多看一眼的人。',
        'view.biz': '业务价值', 'view.tech': '技术细节', 'view.bts': '幕后',
        'ex1.cat': '工业物联网', 'ex1.name': '加氢站云端预警系统',
        'ex1.desc': '搭建从边缘传感器到云端的全链路数据管道，开发实时可视化看板。多 Agent 架构分别负责数据采集、清洗、分析和告警。',
        'ex1.biz': '异常检测响应时间缩短 80%，运营团队第一次有了实时决策依据。',
        'ex1.tech': '边缘侧数据接入 → 实时上云管道 → 可视化看板；多 Agent 分工：采集 / 清洗 / 分析 / 告警。',
        'ex1.bts': '企业内部系统，无法公开源码——但架构图可以在面试里完整讲一遍。',
        'ex2.cat': '机器学习 × 化工', 'ex2.name': '压缩机预测性维护',
        'ex2.desc': '将 TensorFlow 预测模型与化工领域知识融合，构建隔膜压缩机故障预测系统，与高校联合研发。',
        'ex2.biz': '设备故障率下降 35%，非计划停机显著减少。',
        'ex2.tech': 'TensorFlow 时序预测 + 化工机理约束；多 Agent 协作快速迭代模型。',
        'ex2.bts': '我任技术负责人。领域知识和模型哪个更重要？答案是：特征工程里的化工常识。',
        'ex3.cat': '开源 / 本站', 'ex3.name': '本站 — 从 Matrix 到博物馆',
        'ex3.desc': '这个页面本身就是展品：Matrix 版由多 Agent 流水线构建；博物馆版同样由 AI 起草、人类验证。仓库即工作流的证明。',
        'ex3.biz': '「AI 工程化」不是简历上的一句话——你正在看的页面就是证据。',
        'ex3.tech': '纯 HTML/CSS/JS，零框架零依赖；GitHub Pages 托管；双语 + 双主题；体积 < 500KB。',
        'ex3.bts': 'git log 里能看到每一版演进：游戏 → 书架 → Matrix → 博物馆。',
        'ex3.link': '源码与构建记录',
        'hall2.more': '更多馆藏（31 个公开仓库）在 <a href="https://github.com/steinszzh" target="_blank" rel="noopener">GitHub</a> —— 包括多 Agent 编排框架、A 股分析、硬件教程。',
        'tag.ml': '预测ML', 'tag.domain': '领域知识',

        'hall3.title': '影音厅 · 数学可视化',
        'hall3.intro': '我用 manim 和 AI 辅助把数学画成短片。点击封面播放（B站嵌入，不占本站流量）。',
        'video.play': '点击播放 · BILIBILI',
        'v1.title': '梯度下降的几何：为什么"最陡"反而走得最慢？', 'v1.dur': "10'28\"",
        'v1.note': '机器学习基础系列的第一支：用最直观的几何直觉讲梯度下降的坑。',
        'v2.title': '两千年前的算法，竟写出最上头的鼓点！', 'v2.dur': "10'46\"",
        'v2.note': '从《几何原本》的辗转相除法到 Bjorklund 算法，再到古巴、巴西、西非的节奏——数学早就写好了鼓点。',
        'v3.title': '为什么聊得越久，AI 越变笨？', 'v3.dur': "7'42\"",
        'v3.note': '用数学看懂 KV Cache 与上下文工程——也是我日常 AI 工作流的理论注脚。',
        'v4.title': '乐理和数学的关系', 'v4.dur': "8'18\"",
        'v4.note': '一个上午的实验：AI 辅助写代码做数学可视化，到底有多快？答案：半个上午。',
        'hall3.more': '更多视频在 B 站：', 'hall3.link': '无知的草履虫要学习 →',

        'hall4.title': '阅览室',
        'hall4.intro': '书架是比简历更诚实的自我介绍。以下全部来自我的微信读书：真实在读、真实划线。',
        'shelf.stat_shelf': '在架', 'shelf.stat_read': '读过', 'shelf.stat_finish': '读完', 'shelf.stat_notes': '笔记',
        'shelf.f_all': '全部', 'shelf.f_taleb': '塔勒布', 'shelf.f_feynman': '费曼', 'shelf.f_kk': '凯文·凯利', 'shelf.f_sys': '系统与智能',
        'shelf.g_taleb': '不确定性五部曲 · 全部读完', 'shelf.g_feynman': '好奇者的科学精神',
        'shelf.g_kk': '技术预言三十年', 'shelf.g_sys': '工程师的另一半书架',
        'shelf.finished': '读完', 'shelf.reading': '在读',
        'shelf.myhighlight': '我的划线', 'shelf.famousquote': '书中金句', 'shelf.coreidea': '核心命题',
        'shelf.mynote': '我的想法', 'shelf.whymatters': '为什么它塑造了我',
        'shelf.src': '数据来源：我的微信读书 · 划线与想法均为真实记录',
        'book1.title': '反脆弱', 'book1.note': '积极拖延。',
        'book1.why': '越压越强的系统观是我的工作方法论：引入 AI 工作流时不搞大爆炸迁移——每周小改动、失败就回滚，一年下来系统自己长出了能力。',
        'book2.title': '黑天鹅', 'book2.quote': '「历史不会爬行，只会跳跃。」',
        'book2.why': '承认预测不了，才建得出预警。加氢站 IoT 系统的哲学：不赌哪次异常是真事故，只保证响应时间压缩 80%。',
        'book3.title': '随机漫步的傻瓜', 'book3.quote': '「如果失败的代价过于沉重，那么这件事成功的概率有多高，根本无关紧要。」',
        'book3.why': '自由职业做量化回测的第一课：先问输家去哪了。幸存者偏差从此刻进脑子——看设备故障数据时，我先看哪些异常根本没被记录。',
        'book4.title': '非对称风险',
        'book4.why': '没有切身利害的人不参与决策。驻场交付三年，我签字的每个技术方案都自己兜底——Skin in the Game 是职业底线。',
        'book5.title': '智慧与魔咒',
        'book5.why': '系统该适应人，而不是人适应系统。做数据看板同理：运营团队用不顺手，先改看板，绝不怪用户"不会看数据"。',
        'book6.title': '费曼讲演录', 'book6.quote': '「第一原则是：你不能欺骗自己——而你恰恰是最容易被自己欺骗的人。」',
        'book6.why': '这本书的英文原版就叫 The Pleasure of Finding Things Out（《发现的乐趣》）。它是我的工程诚实教材：AI 生成的代码，能验证的才合并。',
        'book7.title': '费曼讲物理：入门',
        'book7.why': '化工加物理背景给我的最大资产：模型输出再漂亮，也要过一遍物理常识——费曼管这个叫"知道"和"理解"的区别。',
        'book8.title': '失控', 'book8.quote': '「机器正在生物化，而生物正在工程化。」',
        'book8.why': '1994 年写透了我 2026 年的日常：分布式智能、自组织、蜂群思维。我的多 Agent 编排工作流，哲学全在这本书里。',
        'book9.title': '必然', 'book9.quote': '「当复制品免费时，你就得出售无法复制的东西。」',
        'book9.why': '科技有自己的方向，人只能顺势而为。这是我 2026 年全力押注 AI 工程化的底气之一。',
        'book10.title': '科技想要什么',
        'book10.why': '在读中。KK 问"科技想要什么"——我也在用同样的问题审视自己的工作流：它想长成什么样，而不是我想让它长成什么样。',
        'book11.title': '心智社会', 'book11.quote': '「大脑不是单一智能，而是无数各司其职的小智能体的社会。」',
        'book11.why': 'AI 奠基人 1986 年就说透了：智能来自大量简单智能体的协作。我今天的多 Agent 编排工作流不是追热点——是这本书的工程化实现。',
        'book12.title': '系统之美', 'book12.quote': '「系统的行为方式，取决于它的结构，而不是系统里的某个部件。」',
        'book12.why': '工业系统思维的教科书。流量、存量、反馈回路——加氢站的故障率不是哪个零件的问题，是系统结构的必然产物；要降故障，先改结构。',
        'book13.title': 'AI 3.0', 'book13.quote': '「今天的 AI 在狭义任务上超越人类，却依然缺乏人类幼儿都有的常识。」',
        'book13.why': '复杂科学家给 AI 热泼的一盆冷水。这决定了我的使用原则：生成归生成，验证归验证——LLM 负责起草，我负责签字。',
        'book14.title': '黑客与画家', 'book14.quote': '「黑客与画家的共同之处是，他们都是创作者。」',
        'book14.why': '程序员是创作者，不是码农。我写代码的方式更像画画：快速起稿、反复修改、保留手感——工具链和作品都在 GitHub 上。',
        'book15.title': '信号与噪声', 'book15.quote': '「信号是真相，噪声是让我们远离真相的东西。」',
        'book15.why': '数据时代的预测科学：分清信号和噪声。加氢站预警系统的核心难题——传感器流里九成是噪声：把噪声当信号会累死运维，把信号当噪声会漏掉事故。',

        'hall5.title': '仪器室',
        'hall5.intro': '技能不是进度条，是仪器——按「能解决什么问题」陈列。',
        'inst1.purpose': '让数据说话', 'inst1.sub': '分析 · 建模 · 可视化',
        'inst2.purpose': '让机器预测', 'inst2.sub': '机器学习 · 时序 · 故障预测',
        'inst3.purpose': '让产线在线', 'inst3.sub': '工业 IoT · 边缘到云',
        'inst4.purpose': '让 Agent 干活', 'inst4.sub': 'AI 工程化 · 多智能体编排 · 生产环境日常使用',
        'inst5.purpose': '让沟通无碍', 'inst5.sub': '跨文化协作',
        'inst6.purpose': '让知识成体系', 'inst6.sub': '数学 × 化工 × 物理的底层直觉',
        'tag.iotpipe': 'IoT 数据管道', 'tag.edge': '边缘到云', 'tag.dash': '实时看板',
        'tag.multiagent': '多 Agent 编排', 'tag.math': '数学建模', 'tag.chem': '化工机理', 'tag.sci': '科学写作',
        'skillcard4.zh': '中文（母语）', 'skillcard4.en': '英文（专业级，旅美 8 年）',

        'exit.title': '档案室 · 出口',
        'exit.intro': '带一份档案走，或者留个联系方式。',
        'exit.docs': '简历档案',
        'exit.docs.desc': '中英双语 PDF，2026-10 通用版。面试中提到的每个数字都能在这里找到出处。',
        'exit.pdf.zh': '中文简历', 'exit.pdf.en': 'English Résumé',
        'exit.contact': '联系馆长',
        'exit.contact.desc': '求职意向：数据工程师 · AI 工程师 · 制造业智能化（半导体 / 先进制造优先）。',
        'exit.copyright': '© 2026 张志鸿 · 本馆由人类设计与验证，AI 智能体加速建造 · 开馆时间：全天'
    },

    en: {
        'nav.hall1': 'Gallery', 'nav.hall2': 'Exhibits', 'nav.hall3': 'Cinema',
        'nav.hall4': 'Reading Room', 'nav.hall5': 'Instruments', 'nav.exit': 'Archive',
        'nav.theme': 'After Dark', 'nav.pdf': 'Résumé',

        'atrium.name': 'ZHIHONG ZHANG MUSEUM',
        'atrium.role': 'Industrial Data × AI Engineer — a small museum about making machines understand the world',
        'atrium.who.label': "CURATOR'S NOTE",
        'atrium.who': 'ChemE × Math × AI. <b>8 years in the US</b>, 3 years on the industrial frontline. By day I stream IoT data to the cloud and keep compressors running; by night I turn math into manim films. I believe <b>AI multiplies engineering judgment</b> — it never replaces it.',
        'atrium.status': 'OPEN TO WORK',
        'atrium.loc': 'Shanghai, China',
        'atrium.impact.label': 'SELECTED IMPACT',
        'atrium.scroll': 'Scroll down to begin the tour',
        'impact.1': 'faster anomaly response — H2 station IoT warning system',
        'impact.2': 'lower equipment failure rate — predictive maintenance dashboards',
        'impact.3': 'prototyping cycle — agentic AI engineering workflows',

        'tour.label': 'INFORMATION DESK / CHOOSE YOUR ROUTE',
        'tour.r1.title': '⚡ Express Route', 'tour.r1.who': 'Recruiters · 3 min',
        'tour.r1.desc': 'Atrium → impact numbers → straight to the Archive for the PDF. No detours.',
        'tour.r2.title': '🔬 Deep Route', 'tour.r2.who': 'Engineers / interviewers · 15 min',
        'tour.r2.desc': 'Exhibits (three-view plaques) → Cinema → Instruments → Gallery loop.',
        'tour.r3.title': '🚶 Wander Route', 'tour.r3.who': 'Friends & passers-by · anytime',
        'tour.r3.desc': 'Films first, bookshelf for taste, gallery for stories. An Easter egg awaits at the exit.',

        'hall1.title': 'The Gallery of Experience',
        'hall1.intro': 'From a New York classroom to a Shanghai hydrogen station — a road that turns data into judgment.',
        'job1.company': 'Sinopec Hydrogen Energy (Shanghai)', 'job1.role': 'IT Operations & Data Analyst',
        'job1.bullet1': 'Built edge sensor data platform with real-time cloud streaming, cutting anomaly detection response by 80%',
        'job1.bullet2': 'Led university collaboration on diaphragm compressor predictive maintenance, fusing ML models with chemical domain knowledge',
        'job1.bullet3': 'Introduced agentic AI workflows (multi-agent pipelines, AI pair-programming), compressing prototyping from 2 weeks to 3 days',
        'job1.bullet4': 'Built real-time dashboards for operations teams, reducing equipment failure rates by 35%',
        'jobf.company': 'Freelance Data Analyst (Independent)', 'jobf.role': 'Data Analysis & Financial Modeling',
        'jobf.bullet1': 'Delivered data analysis services for startup clients: stock market signal research, backtesting frameworks, and financial time-series analysis',
        'jobf.bullet2': 'Built automated data pipelines and dashboards; delivered portfolio risk assessment and market trend reports',
        'job2.company': 'Yeshiva University', 'job2.role': 'Data Science Researcher',
        'job2.bullet1': 'Capstone: optimized CNN speaker recognition model, improving test accuracy by 10%',
        'job2.bullet2': 'Insurance prediction: built Sklearn/TensorFlow models, boosting accuracy from 73% to 88%',
        'job2.bullet3': 'AWS Analytics: analyzed COVID-19 stock market impact with Tableau visualization',
        'job3.company': 'SUFE Overseas Exam Center', 'job3.role': 'Proctor & IT Maintenance',
        'job3.bullet1': 'Managed daily IT equipment maintenance and network administration',
        'job3.bullet2': 'Ensured stable operation of systems for TOEFL/GRE large-scale exams',
        'tag.pdm': 'Predictive Maintenance', 'tag.it': 'IT Support', 'tag.net': 'Networking',
        'edu1.school': 'Yeshiva University', 'edu1.degree': 'M.S. Data Analytics and Visualization', 'edu1.time': '2019 — 2021 | New York',
        'edu2.school': 'Calvin University', 'edu2.degree': 'B.S. Mathematics (Minors: Engineering/Chemistry)', 'edu2.time': '2012 — 2017 | Michigan',

        'hall2.title': 'Exhibition Hall',
        'hall2.intro': 'Every exhibit carries three plaques: business value for recruiters, technical detail for interviewers, and the backstory for those who linger.',
        'view.biz': 'Business Value', 'view.tech': 'Technical Detail', 'view.bts': 'Behind the Scenes',
        'ex1.cat': 'Industrial IoT', 'ex1.name': 'H2 Station Cloud Warning System',
        'ex1.desc': 'End-to-end data pipeline from edge sensors to cloud with a real-time dashboard. Multi-agent architecture for collection, cleaning, analysis, and alerting.',
        'ex1.biz': 'Anomaly response time cut by 80% — the ops team got real-time decision support for the first time.',
        'ex1.tech': 'Edge ingestion → real-time cloud streaming → dashboards; agents split across collect / clean / analyze / alert.',
        'ex1.bts': 'Proprietary system, source not public — but I can walk through the full architecture in an interview.',
        'ex2.cat': 'ML × Chemical Engineering', 'ex2.name': 'Compressor Predictive Maintenance',
        'ex2.desc': 'TensorFlow predictive models fused with chemical domain knowledge for diaphragm compressors, developed jointly with a university partner.',
        'ex2.biz': 'Equipment failure rate down 35%; unplanned downtime significantly reduced.',
        'ex2.tech': 'TensorFlow time-series forecasting + process-mechanism constraints; multi-agent iteration loops.',
        'ex2.bts': 'I was the technical lead. Domain knowledge or model — which matters more? The chemical common sense inside the feature engineering.',
        'ex3.cat': 'Open Source / This Site', 'ex3.name': 'This Site — from Matrix to Museum',
        'ex3.desc': 'This page is itself an exhibit: the Matrix edition was built by a multi-agent pipeline; the museum edition was likewise AI-drafted and human-verified. The repo proves the workflow.',
        'ex3.biz': '"AI engineering" is not a résumé line — the page you are reading is the evidence.',
        'ex3.tech': 'Pure HTML/CSS/JS, zero frameworks; GitHub Pages; bilingual + dual theme; under 500KB total.',
        'ex3.bts': 'The git log tells the evolution: game → bookshelf → Matrix → museum.',
        'ex3.link': 'Source & build log',
        'hall2.more': 'More in the collection (31 public repos) on <a href="https://github.com/steinszzh" target="_blank" rel="noopener">GitHub</a> — a multi-agent orchestration framework, A-share analysis, hardware tutorials.',
        'tag.ml': 'Predictive ML', 'tag.domain': 'Domain Knowledge',

        'hall3.title': 'Cinema · Math Visualized',
        'hall3.intro': 'I turn math into short films with manim and AI assistance. Click a cover to play (embedded from Bilibili, zero cost to this site).',
        'video.play': 'PLAY · BILIBILI',
        'v1.title': 'The Geometry of Gradient Descent: why the "steepest" step walks slowest', 'v1.dur': "10'28\"",
        'v1.note': 'First of the ML-fundamentals series: gradient descent\'s traps, told through pure geometric intuition.',
        'v2.title': 'A 2,000-year-old algorithm writes the catchiest drum beats', 'v2.dur': "10'46\"",
        'v2.note': 'From Euclid\'s division algorithm to Bjorklund, to the rhythms of Cuba, Brazil and West Africa — math wrote the drumline long ago.',
        'v3.title': 'Why does AI get dumber the longer you chat?', 'v3.dur': "7'42\"",
        'v3.note': 'KV Cache and context engineering explained with math — the theory behind my daily AI workflow.',
        'v4.title': 'The Math Inside Music Theory', 'v4.dur': "8'18\"",
        'v4.note': 'A one-morning experiment: how fast is AI-assisted math visualization? Answer: half a morning.',
        'hall3.more': 'More films on Bilibili: ', 'hall3.link': '无知的草履虫要学习 →',

        'hall4.title': 'Reading Room',
        'hall4.intro': 'A bookshelf is a more honest self-introduction than a résumé. Everything below is from my WeRead — real books, real highlights.',
        'shelf.stat_shelf': 'On shelf', 'shelf.stat_read': 'Started', 'shelf.stat_finish': 'Finished', 'shelf.stat_notes': 'Notes',
        'shelf.f_all': 'All', 'shelf.f_taleb': 'Taleb', 'shelf.f_feynman': 'Feynman', 'shelf.f_kk': 'Kevin Kelly', 'shelf.f_sys': 'Systems & AI',
        'shelf.g_taleb': 'The Incerto series · all five finished', 'shelf.g_feynman': 'A curious mind\'s science',
        'shelf.g_kk': 'Thirty years of tech prophecy', 'shelf.g_sys': 'The engineer\'s other half of the shelf',
        'shelf.finished': 'Finished', 'shelf.reading': 'Reading',
        'shelf.myhighlight': 'My highlight', 'shelf.famousquote': 'From the book', 'shelf.coreidea': 'Core thesis',
        'shelf.mynote': 'My note', 'shelf.whymatters': 'Why it shaped me',
        'shelf.src': 'Source: my WeRead · highlights and notes are genuine records',
        'book1.title': 'Antifragile', 'book1.note': 'Positive procrastination.',
        'book1.why': 'Systems that gain from stress are my working method: rolling out AI workflows with no big-bang migration — small weekly changes, rollback on failure, and the system grew capabilities on its own within a year.',
        'book2.title': 'The Black Swan', 'book2.quote': '"History does not crawl, it jumps."',
        'book2.why': 'Admitting you can\'t predict is what makes early warning possible. The H2-station IoT philosophy: don\'t bet on which anomaly is the real accident — compress response time by 80%.',
        'book3.title': 'Fooled by Randomness', 'book3.quote': '"If the cost of failure is too heavy, it hardly matters how likely the failure is."',
        'book3.why': 'Lesson one from quant backtesting in my freelancing days: ask where the losers went first. Survivorship bias became permanent — when reading equipment failure data, I first check which anomalies were never recorded at all.',
        'book4.title': 'Skin in the Game',
        'book4.why': 'No skin in the game, no say in the decision. Three years on-site delivery: I backstopped every technical plan I signed — it\'s a professional bottom line.',
        'book5.title': 'The Bed of Procrustes',
        'book5.why': 'Systems should fit people, not the reverse. Same with dashboards: if the ops team struggles, I fix the dashboard — never blame the user for "not getting data".',
        'book6.title': 'The Pleasure of Finding Things Out', 'book6.quote': '"The first principle is that you must not fool yourself — and you are the easiest person to fool."',
        'book6.why': 'The Chinese edition is 费曼讲演录, literally Feynman\'s lecture collection. My textbook on engineering honesty: AI-generated code gets merged only if I can verify it.',
        'book7.title': 'The Feynman Lectures: Introduction',
        'book7.why': 'The biggest asset from my chemistry + physics background: no matter how pretty a model\'s output, it must pass a physics-common-sense check — Feynman called this the difference between "knowing" and "understanding".',
        'book8.title': 'Out of Control', 'book8.quote': '"Machines are becoming biological, and biology is becoming engineered."',
        'book8.why': 'Written in 1994, it describes my 2026: distributed intelligence, self-organization, swarm thinking. The philosophy behind my multi-agent orchestration workflows is all in this book.',
        'book9.title': 'The Inevitable', 'book9.quote': '"When copies are free, you sell what cannot be copied."',
        'book9.why': 'Technology has its own direction and we can only surf it. Part of my confidence for going all-in on AI engineering in 2026.',
        'book10.title': 'What Technology Wants',
        'book10.why': 'Currently reading. KK asks what technology wants — I ask my own workflows the same question: what do they want to become, rather than what I want them to become.',
        'book11.title': 'The Society of Mind', 'book11.quote': '"The brain is not one single mind, but a society of countless small, specialized agents."',
        'book11.why': 'The AI founding father nailed it in 1986: intelligence emerges from large numbers of simple agents collaborating. My multi-agent orchestration workflows aren\'t trend-chasing — they\'re this book, implemented.',
        'book12.title': 'Thinking in Systems', 'book12.quote': '"A system\'s behavior depends on its structure — not on any single component inside it."',
        'book12.why': 'The textbook of industrial systems thinking. Stocks, flows, feedback loops — the H2 station failure rate wasn\'t a component problem but a structural inevitability; to cut failures, change the structure.',
        'book13.title': 'AI 3.0', 'book13.quote': '"Today\'s AI surpasses humans at narrow tasks, yet still lacks the common sense of a human toddler."',
        'book13.why': 'A complexity scientist\'s cold water on AI hype. It set my usage rule: generation is generation, verification is verification — the LLM drafts, I sign off.',
        'book14.title': 'Hackers & Painters', 'book14.quote': '"What hackers and painters have in common is that they\'re both makers."',
        'book14.why': 'Programmers are creators, not code laborers. I write code like painting: fast sketches, constant revision, keeping the hand feel — toolchain and work all on GitHub.',
        'book15.title': 'The Signal and the Noise', 'book15.quote': '"The signal is the truth. The noise is what distracts us from the truth."',
        'book15.why': 'The science of prediction in the age of data: telling signal from noise. The core problem of the H2-station warning system — ninety percent of the sensor stream is noise: treat noise as signal and you exhaust the ops team; treat signal as noise and you miss the accident.',

        'hall5.title': 'Instrument Room',
        'hall5.intro': 'Skills are not progress bars — they are instruments, displayed by the problem they solve.',
        'inst1.purpose': 'Make data speak', 'inst1.sub': 'Analysis · modeling · visualization',
        'inst2.purpose': 'Make machines predict', 'inst2.sub': 'ML · time series · failure prediction',
        'inst3.purpose': 'Keep the line online', 'inst3.sub': 'Industrial IoT · edge to cloud',
        'inst4.purpose': 'Put agents to work', 'inst4.sub': 'AI engineering · multi-agent orchestration · daily in production',
        'inst5.purpose': 'Make communication flow', 'inst5.sub': 'Cross-cultural collaboration',
        'inst6.purpose': 'Make knowledge systematic', 'inst6.sub': 'Math × ChemE × physics intuition',
        'tag.iotpipe': 'IoT pipelines', 'tag.edge': 'Edge-to-cloud', 'tag.dash': 'Real-time dashboards',
        'tag.multiagent': 'Multi-agent orchestration', 'tag.math': 'Math modeling', 'tag.chem': 'Process mechanisms', 'tag.sci': 'Science writing',
        'skillcard4.zh': 'Mandarin (native)', 'skillcard4.en': 'English (professional, 8 yrs in the US)',

        'exit.title': 'Archive · Exit',
        'exit.intro': 'Take a dossier with you, or leave a message.',
        'exit.docs': 'Résumé Archive',
        'exit.docs.desc': 'Bilingual PDFs, 2026-10 general edition. Every number mentioned in an interview traces back to these pages.',
        'exit.pdf.zh': '中文简历', 'exit.pdf.en': 'English Résumé',
        'exit.contact': 'Contact the Curator',
        'exit.contact.desc': 'Open to: Data Engineer · AI Engineer · manufacturing intelligence (semiconductor / advanced manufacturing preferred).',
        'exit.copyright': '© 2026 Zhihong Zhang · Designed & verified by a human, accelerated by AI agents · Open all day'
    }
};

// ════════════════════════════════════════════
// State & i18n engine
// ════════════════════════════════════════════
let currentLang = localStorage.getItem('museum-lang') || 'zh';

function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const dict = i18n[lang];
        if (dict && dict[key] !== undefined) el.innerHTML = dict[key];
    });
    const pdfBtn = document.getElementById('pdfBtn');
    if (pdfBtn) pdfBtn.href = lang === 'zh' ? './resume_zh.pdf' : './resume_en.pdf';
    localStorage.setItem('museum-lang', lang);
}

document.getElementById('langToggle').addEventListener('click', () => {
    applyLang(currentLang === 'zh' ? 'en' : 'zh');
});

// ════════════════════════════════════════════
// Theme: 开馆 / 闭馆
// ════════════════════════════════════════════
const themeBtn = document.getElementById('themeToggle');
let rainStarted = false;

function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const label = themeBtn.querySelector('[data-i18n]');
    const icon = themeBtn.querySelector('.icon');
    if (t === 'closed') {
        icon.textContent = '☀️';
        label.textContent = currentLang === 'zh' ? '开馆' : 'Open';
        if (!rainStarted) { initRain(); rainStarted = true; }
    } else {
        icon.textContent = '🌙';
        label.textContent = currentLang === 'zh' ? '闭馆' : 'After Dark';
    }
    localStorage.setItem('museum-theme', t);
}

themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    setTheme(cur === 'closed' ? 'open' : 'closed');
});

// ════════════════════════════════════════════
// Matrix rain (闭馆限定)
// ════════════════════════════════════════════
function initRain() {
    const canvas = document.getElementById('rainCanvas');
    const ctx = canvas.getContext('2d');
    let w, h, drops;
    const fontSize = 15;
    const chars = 'アイウエオカキクケコサシスセソ01ZHANG';

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        drops = Array(Math.floor(w / fontSize)).fill(1).map(() => Math.random() * h / fontSize);
    }
    resize();
    window.addEventListener('resize', resize);

    (function draw() {
        if (document.documentElement.getAttribute('data-theme') !== 'closed') {
            ctx.clearRect(0, 0, w, h);
            requestAnimationFrame(draw);
            return;
        }
        ctx.fillStyle = 'rgba(2, 6, 4, 0.08)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0f5';
        ctx.font = fontSize + 'px monospace';
        drops.forEach((y, i) => {
            const ch = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(ch, i * fontSize, y * fontSize);
            if (y * fontSize > h && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        });
        requestAnimationFrame(draw);
    })();
}

// ════════════════════════════════════════════
// Scroll reveal + stat bars
// ════════════════════════════════════════════
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            e.target.querySelectorAll('.stat-bar span').forEach(bar => {
                bar.style.width = bar.dataset.w || '0';
            });
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ════════════════════════════════════════════
// B站 lazy embed — 点击封面才加载 iframe
// ════════════════════════════════════════════
document.querySelectorAll('.video-box').forEach(box => {
    box.addEventListener('click', () => {
        const bvid = box.dataset.bvid;
        if (!bvid || box.dataset.loaded) return;
        box.dataset.loaded = '1';
        box.innerHTML = `<iframe src="https://player.bilibili.com/player.html?bvid=${bvid}&autoplay=1&muted=0" scrolling="no" allowfullscreen></iframe>`;
    });
});

// ════════════════════════════════════════════
// Init
// ════════════════════════════════════════════
applyLang(currentLang);
setTheme(localStorage.getItem('museum-theme') || 'open');
