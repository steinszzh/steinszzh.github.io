/**
 * 志鸿精选集 · GREATEST HITS
 * i18n · 日/夜双主题 · Cover Flow · 滚动显现 · Matrix雨（夜间限定）
 */

// ════════════════════════════════════════════
// I18N（页面静态文案）
// ════════════════════════════════════════════
const i18n = {
    zh: {
        'nav.hits': '精选集', 'nav.hall1': '经历', 'nav.hall4': '书架', 'nav.hall5': '技能', 'nav.exit': '联系',
        'nav.theme': '夜间', 'nav.pdf': '简历',

        'hero.name': '志鸿精选集',
        'hero.role': '工业数据 × AI 工程师 —— 把项目、影片和书，做成一张可以翻阅的专辑',
        'hero.who.label': 'LINER NOTES /  liner 笔记',
        'hero.who': '化工 × 数学 × AI 交叉背景。<b>八年旅美</b>，三年工业一线。白天让 IoT 数据上云、让压缩机少停机；晚上用 manim 把数学画成视频。我相信 <b>AI 放大工程判断</b>，而不是替代它。',
        'hero.status': '求职中 · OPEN TO WORK',
        'hero.loc': '中国 · 上海',
        'hero.scroll': 'SCROLL TO EXPLORE',
        'hero.impact.label': 'CHART POSITIONS / 上榜成绩',
        'impact.1': '异常响应提速 — 加氢站 IoT 预警系统',
        'impact.2': '设备故障率下降 — 预测性维护看板',
        'impact.3': '原型周期压缩 — AI 智能体工程工作流',

        'hits.title': '精选集',
        'hits.intro': '左右拖动或用 ← → 翻唱片。项目、影片、书单，都在这张架子上。',
        'cf.now': 'NOW SPINNING',
        'cf.play': '▶ 播放',
        'cf.open': '打开',
        'view.biz': '业务价值', 'view.tech': '技术细节', 'view.bts': '幕后',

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

        'hall4.title': '书架',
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

        'hall5.title': '技能陈列',
        'hall5.intro': '技能不是进度条，是设备——按「能解决什么问题」上架。',
        'inst1.purpose': '让数据说话', 'inst1.sub': '分析 · 建模 · 可视化',
        'inst2.purpose': '让机器预测', 'inst2.sub': '机器学习 · 时序 · 故障预测',
        'inst3.purpose': '让产线在线', 'inst3.sub': '工业 IoT · 边缘到云',
        'inst4.purpose': '让 Agent 干活', 'inst4.sub': 'AI 工程化 · 多智能体编排 · 生产环境日常使用',
        'inst5.purpose': '让沟通无碍', 'inst5.sub': '跨文化协作',
        'inst6.purpose': '让知识成体系', 'inst6.sub': '数学 × 化工 × 物理的底层直觉',
        'tag.iotpipe': 'IoT 数据管道', 'tag.edge': '边缘到云', 'tag.dash': '实时看板',
        'tag.multiagent': '多 Agent 编排', 'tag.math': '数学建模', 'tag.chem': '化工机理', 'tag.sci': '科学写作',
        'skillcard4.zh': '中文（母语）', 'skillcard4.en': '英文（专业级，旅美 8 年）',

        'exit.title': '隐藏音轨 · 联系',
        'exit.intro': '专辑听到这里，该留个联系方式了。',
        'exit.docs': '简历档案',
        'exit.docs.desc': '中英双语 PDF，2026-10 通用版。面试中提到的每个数字都能在这里找到出处。',
        'exit.pdf.zh': '中文简历', 'exit.pdf.en': 'English Résumé',
        'exit.contact': '联系我',
        'exit.contact.desc': '求职意向：数据工程师 · AI 工程师 · 制造业智能化（半导体 / 先进制造优先）。',
        'exit.kicker': '有一个值得解决的问题？',
        'exit.cta': '让我们聊聊。',
        'exit.copyright': '© 2026 张志鸿 · 人类设计与验证，AI 智能体加速 · 循环播放中 ↻'
    },

    en: {
        'nav.hits': 'Hits', 'nav.hall1': 'Journey', 'nav.hall4': 'Books', 'nav.hall5': 'Gear', 'nav.exit': 'Contact',
        'nav.theme': 'After Dark', 'nav.pdf': 'Résumé',

        'hero.name': 'GREATEST HITS',
        'hero.role': 'Industrial Data × AI Engineer — projects, films and books, pressed onto one browsable album',
        'hero.who.label': 'LINER NOTES',
        'hero.who': 'ChemE × Math × AI. <b>8 years in the US</b>, 3 years on the industrial frontline. By day I stream IoT data to the cloud and keep compressors running; by night I turn math into manim films. I believe <b>AI multiplies engineering judgment</b> — it never replaces it.',
        'hero.status': 'OPEN TO WORK',
        'hero.loc': 'Shanghai, China',
        'hero.scroll': 'SCROLL TO EXPLORE',
        'hero.impact.label': 'CHART POSITIONS',
        'impact.1': 'faster anomaly response — H2 station IoT warning system',
        'impact.2': 'lower equipment failure rate — predictive maintenance dashboards',
        'impact.3': 'prototyping cycle — agentic AI engineering workflows',

        'hits.title': 'The Collection',
        'hits.intro': 'Drag or use ← → to flip through. Projects, films and reading lists live on this shelf.',
        'cf.now': 'NOW SPINNING',
        'cf.play': '▶ Play',
        'cf.open': 'Open',
        'view.biz': 'Business Value', 'view.tech': 'Technical Detail', 'view.bts': 'Behind the Scenes',

        'hall1.title': 'The Journey',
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

        'hall4.title': 'Bookshelf',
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

        'hall5.title': 'The Gear Rack',
        'hall5.intro': 'Skills are not progress bars — they are gear, racked by the problem they solve.',
        'inst1.purpose': 'Make data speak', 'inst1.sub': 'Analysis · modeling · visualization',
        'inst2.purpose': 'Make machines predict', 'inst2.sub': 'ML · time series · failure prediction',
        'inst3.purpose': 'Keep the line online', 'inst3.sub': 'Industrial IoT · edge to cloud',
        'inst4.purpose': 'Put agents to work', 'inst4.sub': 'AI engineering · multi-agent orchestration · daily in production',
        'inst5.purpose': 'Make communication flow', 'inst5.sub': 'Cross-cultural collaboration',
        'inst6.purpose': 'Make knowledge systematic', 'inst6.sub': 'Math × ChemE × physics intuition',
        'tag.iotpipe': 'IoT pipelines', 'tag.edge': 'Edge-to-cloud', 'tag.dash': 'Real-time dashboards',
        'tag.multiagent': 'Multi-agent orchestration', 'tag.math': 'Math modeling', 'tag.chem': 'Process mechanisms', 'tag.sci': 'Science writing',
        'skillcard4.zh': 'Mandarin (native)', 'skillcard4.en': 'English (professional, 8 yrs in the US)',

        'exit.title': 'Hidden Track · Contact',
        'exit.intro': 'You\'ve reached the end of the album — leave a contact.',
        'exit.docs': 'Résumé Archive',
        'exit.docs.desc': 'Bilingual PDFs, 2026-10 general edition. Every number mentioned in an interview traces back to these pages.',
        'exit.pdf.zh': '中文简历', 'exit.pdf.en': 'English Résumé',
        'exit.contact': 'Contact Me',
        'exit.contact.desc': 'Open to: Data Engineer · AI Engineer · manufacturing intelligence (semiconductor / advanced manufacturing preferred).',
        'exit.kicker': 'Have a problem worth solving?',
        'exit.cta': 'Let\'s talk.',
        'exit.copyright': '© 2026 Zhihong Zhang · Designed & verified by a human, accelerated by AI agents · Now looping ↻'
    }
};

// ════════════════════════════════════════════
// ALBUMS — Cover Flow 数据
// ════════════════════════════════════════════
const ALBUMS = [
    { type: 'project', hue: 152, cat: { zh: '工业物联网', en: 'INDUSTRIAL IOT' },
      title: { zh: '加氢站云端预警系统', en: 'H2 Station Cloud Warning' },
      desc: { zh: '搭建从边缘传感器到云端的全链路数据管道，开发实时可视化看板。多 Agent 架构分别负责数据采集、清洗、分析和告警。',
              en: 'End-to-end pipeline from edge sensors to cloud with a real-time dashboard. Multi-agent architecture for collection, cleaning, analysis, alerting.' },
      biz: { zh: '异常检测响应时间缩短 80%，运营团队第一次有了实时决策依据。', en: 'Anomaly response cut by 80% — the ops team got real-time decision support for the first time.' },
      tech: { zh: '边缘侧数据接入 → 实时上云管道 → 可视化看板；多 Agent 分工：采集 / 清洗 / 分析 / 告警。', en: 'Edge ingestion → real-time cloud streaming → dashboards; agents split across collect / clean / analyze / alert.' },
      bts: { zh: '企业内部系统，无法公开源码——但架构图可以在面试里完整讲一遍。', en: 'Proprietary system, source not public — but I can walk through the full architecture in an interview.' },
      hl: '▲ 80% response ↓', tags: ['IoT', 'Python', 'Cloud'] },

    { type: 'project', hue: 24, cat: { zh: '机器学习 × 化工', en: 'ML × CHEM ENG' },
      title: { zh: '压缩机预测性维护', en: 'Compressor Predictive Maintenance' },
      desc: { zh: '将 TensorFlow 预测模型与化工领域知识融合，构建隔膜压缩机故障预测系统，与高校联合研发。',
              en: 'TensorFlow predictive models fused with chemical domain knowledge, developed jointly with a university partner.' },
      biz: { zh: '设备故障率下降 35%，非计划停机显著减少。', en: 'Equipment failure rate down 35%; unplanned downtime significantly reduced.' },
      tech: { zh: 'TensorFlow 时序预测 + 化工机理约束；多 Agent 协作快速迭代模型。', en: 'TensorFlow time-series forecasting + process-mechanism constraints; multi-agent iteration loops.' },
      bts: { zh: '我任技术负责人。领域知识和模型哪个更重要？答案是：特征工程里的化工常识。', en: 'I was the technical lead. Domain knowledge or model? The chemical common sense inside the feature engineering.' },
      hl: '▲ 35% failure ↓', tags: ['TensorFlow', 'ML', 'Domain'] },

    { type: 'project', hue: 262, cat: { zh: '开源 / 本站', en: 'OPEN SOURCE' },
      title: { zh: '本站 — 从 Matrix 到精选集', en: 'This Site — Matrix to Hits' },
      desc: { zh: '这个页面本身就是作品：Matrix 版由多 Agent 流水线构建；精选集版同样由 AI 起草、人类验证。仓库即工作流的证明。',
              en: 'This page is itself the work: the Matrix edition was built by a multi-agent pipeline; this edition was AI-drafted and human-verified.' },
      biz: { zh: '「AI 工程化」不是简历上的一句话——你正在看的页面就是证据。', en: '"AI engineering" is not a résumé line — the page you are reading is the evidence.' },
      tech: { zh: '纯 HTML/CSS/JS，零框架零依赖；GitHub Pages 托管；双语 + 双主题；Cover Flow 用 CSS 3D 实现。', en: 'Pure HTML/CSS/JS, zero frameworks; GitHub Pages; bilingual + dual theme; Cover Flow in pure CSS 3D.' },
      bts: { zh: 'git log 里能看到每一版演进：游戏 → 书架 → Matrix → 精选集。', en: 'The git log tells the evolution: game → bookshelf → Matrix → greatest hits.' },
      hl: '▲ Built with AI agents', tags: ['CSS 3D', 'i18n', 'Pages'],
      link: 'https://github.com/steinszzh/steinszzh.github.io' },

    { type: 'project', hue: 16, cat: { zh: '嵌入式 × 硬件', en: 'EMBEDDED × HARDWARE' },
      title: { zh: 'AI Passport 飞书终端', en: 'AI Passport Feishu Terminal' },
      desc: { zh: '把一块 ESP32-C3 小硬件做成独立的飞书消息终端：配网、扫码授权、语音转文字、图片端上预览——配网后不依赖手机和电脑。',
              en: 'Turning an ESP32-C3 gadget into a standalone Feishu messenger: provisioning, QR auth, voice-to-text, on-device image preview — no phone or PC needed after setup.' },
      biz: { zh: '它把「工业 IoT」叙事从云端管道补全到固件层：边缘设备我是真的写过 C、调过 BLE 的。', en: 'It completes my industrial-IoT story down to the firmware layer: I have written C and debugged BLE on real edge devices.' },
      tech: { zh: 'C 固件：AP/BLUFI 双配网、扫码 OAuth 授权、GATT 语音链路、端上图片解码与预览、前后台定时刷新。', en: 'C firmware: AP/BLUFI provisioning, QR-code OAuth, GATT voice link, on-device image decode & preview, periodic refresh.' },
      bts: { zh: '配套的 Linux BLE 排坑实录在 hardware-tutorials 仓库——现象 → 根因 → 诊断命令 → 解决方案，全程记录。', en: 'The companion Linux BLE troubleshooting log lives in hardware-tutorials: symptom → root cause → diagnostic commands → fix.' },
      hl: '▲ ESP32-C3 · C', tags: ['Embedded', 'BLE', 'Firmware'],
      link: 'https://github.com/steinszzh/ai-passport-feishu' },

    { type: 'project', hue: 320, cat: { zh: '创作工具', en: 'CREATIVE TOOLING' },
      title: { zh: 'pillow-film：Python 拍电影', en: 'pillow-film: Movies in Pure Python' },
      desc: { zh: '不要浏览器、不要 GPU、不要生成式模型：Pillow + numpy 逐帧把画面画出来，自写多边形软件 3D，ffmpeg 管道直接出片。',
              en: 'No browser, no GPU, no generative models: frames drawn with Pillow + numpy, a hand-written polygon software-3D backend, straight into an ffmpeg pipe.' },
      biz: { zh: 'B站数学可视化视频的同门工具链——内容产能不是靠熬夜，是靠把创作流程工程化。', en: 'The same toolchain family behind my Bilibili math videos — content output comes from engineering the creative process, not from overtime.' },
      tech: { zh: '时间轴驱动，2D + 软件 3D 双渲染后端；仓库带 30 镜 / 330 秒 / 24fps 完整参考实现和可拖视角的交互分镜页。', en: 'Timeline-driven, dual 2D + software-3D backends; ships with a 30-shot / 330s / 24fps reference film and an interactive draggable storyboard.' },
      bts: { zh: 'README 里有一张赛道对比表：和 three.js / Remotion / headless Chrome 路线正面刚，这条纯 Python 路线几乎没人走。', en: 'The README has a landscape table: versus the three.js / Remotion / headless-Chrome route, this pure-Python path is nearly empty.' },
      hl: '▲ 330s @ 24fps', tags: ['Python', 'Software 3D', 'ffmpeg'],
      link: 'https://github.com/steinszzh/pillow-film' },

    { type: 'video', hue: 210, bvid: 'BV13a1FznEFw', dur: "10'28\"",
      cat: { zh: '数学可视化', en: 'MATH VISUALIZED' },
      title: { zh: '梯度下降的几何', en: 'The Geometry of Gradient Descent' },
      desc: { zh: '为什么"最陡"反而走得最慢？机器学习基础系列第一支，用最直观的几何直觉讲梯度下降的坑。',
              en: 'Why does the "steepest" step walk slowest? First of the ML-fundamentals series — gradient descent\'s traps via pure geometry.' } },

    { type: 'video', hue: 340, bvid: 'BV16U1EzHEEM', dur: "10'46\"",
      cat: { zh: '数学 × 音乐', en: 'MATH × MUSIC' },
      title: { zh: '两千年前的算法写鼓点', en: 'A 2,000-Year-Old Drum Machine' },
      desc: { zh: '从《几何原本》的辗转相除法到 Bjorklund 算法，再到古巴、巴西、西非的节奏——数学早就写好了鼓点。',
              en: 'From Euclid\'s algorithm to Bjorklund, to the rhythms of Cuba, Brazil and West Africa — math wrote the drumline long ago.' } },

    { type: 'video', hue: 190, bvid: 'BV1mayyzNE3K', dur: "7'42\"",
      cat: { zh: 'AI 科普', en: 'AI EXPLAINED' },
      title: { zh: '为什么聊得越久，AI 越变笨？', en: 'Why AI Gets Dumber as You Chat' },
      desc: { zh: '用数学看懂 KV Cache 与上下文工程——也是我日常 AI 工作流的理论注脚。',
              en: 'KV Cache and context engineering explained with math — the theory behind my daily AI workflow.' } },

    { type: 'video', hue: 45, bvid: 'BV1jMyhz5Eph', dur: "8'18\"",
      cat: { zh: '数学 × 乐理', en: 'MATH × THEORY' },
      title: { zh: '乐理和数学的关系', en: 'The Math Inside Music Theory' },
      desc: { zh: '一个上午的实验：AI 辅助写代码做数学可视化，到底有多快？答案：半个上午。',
              en: 'A one-morning experiment: how fast is AI-assisted math visualization? Answer: half a morning.' } },

    { type: 'books', hue: 8, anchor: '#hall4', filter: 'sf-all',
      cat: { zh: '书架 · 精选', en: 'BOOKSHELF PICKS' },
      title: { zh: '书架：比简历更诚实', en: 'Bookshelf: Honest Self-Intro' },
      quote: { zh: '「历史不会爬行，只会跳跃。」——塔勒布《黑天鹅》', en: '"History does not crawl, it jumps." — Taleb, The Black Swan' },
      why: { zh: '塔勒布五部曲、费曼、凯文·凯利、Minsky、Meadows……1455 本在架，471 本读完，338 条笔记。点「打开」去书架翻真实划线。',
             en: 'Taleb\'s Incerto, Feynman, Kevin Kelly, Minsky, Meadows… 1455 on shelf, 471 finished, 338 notes. Hit Open for the real highlights.' } },

    { type: 'link', hue: 222, href: 'https://github.com/steinszzh',
      cat: { zh: 'B面 · 更多馆藏', en: 'B-SIDE · ARCHIVE' },
      title: { zh: 'GitHub：31 个公开仓库', en: 'GitHub: 31 Public Repos' },
      desc: { zh: '多 Agent 编排框架 agent-orchestra、ESP32 飞书固件、纯 Python 渲染管线 pillow-film、Hermes 技能集、A 股热力图……完整的我在仓库里。',
              en: 'A multi-agent orchestration framework, ESP32 Feishu firmware, the pure-Python pillow-film pipeline, Hermes skill collections, A-share analysis — the full me lives in repos.' } }
];

// ════════════════════════════════════════════
// State & i18n engine
// ════════════════════════════════════════════
let currentLang = localStorage.getItem('gh-lang') || 'zh';

function t(key) { return (i18n[currentLang] && i18n[currentLang][key]) || key; }

function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang] && i18n[lang][key] !== undefined) el.innerHTML = i18n[lang][key];
    });
    const pdfBtn = document.getElementById('pdfBtn');
    if (pdfBtn) pdfBtn.href = lang === 'zh' ? './resume_zh.pdf' : './resume_en.pdf';
    localStorage.setItem('gh-lang', lang);
    renderCoverflow();
    renderDetail();
}

document.getElementById('langToggle').addEventListener('click', () => {
    applyLang(currentLang === 'zh' ? 'en' : 'zh');
});

// ════════════════════════════════════════════
// Theme
// ════════════════════════════════════════════
const themeBtn = document.getElementById('themeToggle');
let rainStarted = false;

function setTheme(th) {
    document.documentElement.setAttribute('data-theme', th);
    const label = themeBtn.querySelector('[data-i18n]');
    const icon = themeBtn.querySelector('.icon');
    if (th === 'closed') {
        icon.textContent = '☀';
        label.textContent = currentLang === 'zh' ? '日间' : 'Daylight';
        if (!rainStarted) { initRain(); rainStarted = true; }
    } else {
        icon.textContent = '☾';
        label.textContent = currentLang === 'zh' ? '夜间' : 'After Dark';
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = th === 'closed' ? '#11120f' : '#f2efe7';
    localStorage.setItem('gh-theme', th);
}
themeBtn.addEventListener('click', () => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'closed' ? 'open' : 'closed');
});

// ════════════════════════════════════════════
// Matrix rain (夜间限定)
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
        ctx.fillStyle = 'rgba(17, 18, 15, 0.1)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ff6947';
        ctx.font = fontSize + 'px monospace';
        drops.forEach((y, i) => {
            ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, y * fontSize);
            if (y * fontSize > h && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        });
        requestAnimationFrame(draw);
    })();
}

// ════════════════════════════════════════════
// COVER FLOW
// ════════════════════════════════════════════
const stage = document.getElementById('cfStage');
const detail = document.getElementById('cfDetail');
let cfIndex = 0;
const SPACING = () => window.innerWidth < 900 ? 130 : 185;

function coverGradient(hue) {
    return `linear-gradient(145deg, hsl(${hue},42%,23%) 0%, hsl(${hue + 18},48%,35%) 58%, hsl(${hue + 32},54%,44%) 100%)`;
}

function renderCoverflow() {
    stage.innerHTML = '';
    ALBUMS.forEach((a, i) => {
        const el = document.createElement('div');
        el.className = 'cf-item';
        el.dataset.idx = i;
        el.dataset.type = a.type;
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', a.title[currentLang]);
        el.innerHTML = `<div class="cf-cover" style="background:${coverGradient(a.hue)}">
            <span class="cf-number" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="cf-art" aria-hidden="true"></span>
            <span class="cf-cat">${a.cat[currentLang]}</span>
            <span class="cf-title">${a.title[currentLang]}</span>
            <span class="cf-foot"><span>ZH-${String(i + 1).padStart(2, '0')}</span><span class="cf-type">${a.type.toUpperCase()}</span></span>
        </div>`;
        el.addEventListener('click', () => { if (suppressClick) return; if (i !== cfIndex) setIndex(i); });
        el.addEventListener('keydown', e => {
            if ((e.key === 'Enter' || e.key === ' ') && i !== cfIndex) {
                e.preventDefault();
                setIndex(i);
            }
        });
        stage.appendChild(el);
    });
    layout();
}

function layout(frac = 0) {
    const items = stage.children;
    for (let i = 0; i < items.length; i++) {
        const off = i - cfIndex + frac;
        const abs = Math.abs(off);
        const el = items[i];
        if (abs > 3) { el.style.opacity = '0'; el.style.pointerEvents = 'none'; continue; }
        el.style.pointerEvents = 'auto';
        el.style.opacity = String(Math.max(0, 1 - abs * 0.22));
        el.style.zIndex = String(Math.round(20 - abs));
        el.classList.toggle('center', abs < 0.5);
        const rot = -58 * Math.max(-1, Math.min(1, off));
        const x = off * SPACING();
        const z = abs <= 1 ? 60 - 170 * abs : -110 * abs;
        const scale = Math.max(0.86, 1.06 - 0.16 * Math.min(abs, 1));
        el.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${rot}deg) scale(${scale})`;
    }
    document.getElementById('cfNowTitle').textContent = ALBUMS[cfIndex].title[currentLang];
    document.getElementById('cfCurrent').textContent = String(cfIndex + 1).padStart(2, '0');
    document.getElementById('cfTotal').textContent = String(ALBUMS.length).padStart(2, '0');
    document.getElementById('cfProgress').style.transform = `scaleX(${(cfIndex + 1) / ALBUMS.length})`;
    document.getElementById('cfPrev').disabled = cfIndex === 0;
    document.getElementById('cfNext').disabled = cfIndex === ALBUMS.length - 1;
}

function setIndex(i) {
    cfIndex = Math.max(0, Math.min(ALBUMS.length - 1, i));
    layout();
    renderDetail();
}

function renderDetail() {
    const a = ALBUMS[cfIndex];
    const L = currentLang;
    let inner = '';
    const head = `<div class="cf-panel-head"><span class="cf-panel-id">ZH-${String(cfIndex + 1).padStart(2, '0')} · ${a.cat[L]}</span></div><h3>${a.title[L]}</h3>`;

    if (a.type === 'project') {
        inner = `${head}<p class="cf-desc">${a.desc[L]}</p>
        <div class="cf-views">
            <div><b>${t('view.biz')}</b><p>${a.biz[L]}</p></div>
            <div><b>${t('view.tech')}</b><p>${a.tech[L]}</p></div>
            <div><b>${t('view.bts')}</b><p>${a.bts[L]}</p></div>
        </div>
        <div class="cf-meta"><span class="cf-hl">${a.hl}</span>${a.tags.map(x => `<span class="tag">${x}</span>`).join('')}
        ${a.link ? `<a class="cf-btn" href="${a.link}" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>` : ''}</div>`;
    } else if (a.type === 'video') {
        inner = `${head}<p class="cf-desc">${a.desc[L]}</p>
        <div class="cf-video-box" data-bvid="${a.bvid}">
            <div class="video-cover" style="cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:10px;color:#e8e2d2;background:radial-gradient(ellipse at center,#1c1a15 0%,#0a0a0a 80%)">
                <span style="width:60px;height:60px;border-radius:50%;border:2px solid var(--accent);display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--accent)">▶</span>
                <span style="font-family:var(--font-mono);font-size:11px;letter-spacing:2px;opacity:.7">${t('cf.play')} · ${a.dur} · BILIBILI</span>
            </div>
        </div>`;
    } else if (a.type === 'books') {
        inner = `${head}<div class="cf-quote">${a.quote[L]}</div><p class="cf-desc">${a.why[L]}</p>
        <div class="cf-actions"><button class="cf-btn" id="cfGoShelf">📚 ${t('cf.open')} →</button></div>`;
    } else if (a.type === 'link') {
        inner = `${head}<p class="cf-desc">${a.desc[L]}</p>
        <div class="cf-actions"><a class="cf-btn" href="${a.href}" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub →</a></div>`;
    }

    detail.innerHTML = `<div class="cf-panel">${inner}</div>`;

    const vbox = detail.querySelector('.cf-video-box');
    if (vbox) vbox.addEventListener('click', () => {
        if (vbox.dataset.loaded) return;
        vbox.dataset.loaded = '1';
        vbox.innerHTML = `<iframe src="https://player.bilibili.com/player.html?bvid=${vbox.dataset.bvid}&autoplay=1" scrolling="no" allowfullscreen></iframe>`;
    });
    const go = detail.querySelector('#cfGoShelf');
    if (go) go.addEventListener('click', () => {
        const radio = document.getElementById(a.filter);
        if (radio) radio.checked = true;
        document.querySelector(a.anchor).scrollIntoView({ behavior: 'smooth' });
    });
}

// 控制：按钮 / 键盘 / 滚轮 / 触摸拖动（跟手 + 惯性甩动）
document.getElementById('cfPrev').addEventListener('click', () => setIndex(cfIndex - 1));
document.getElementById('cfNext').addEventListener('click', () => setIndex(cfIndex + 1));
document.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const rect = document.getElementById('hits').getBoundingClientRect();
    if (rect.top > window.innerHeight * .65 || rect.bottom < window.innerHeight * .35) return;
    e.preventDefault();
    setIndex(cfIndex + (e.key === 'ArrowRight' ? 1 : -1));
});
let wheelLock = false;
stage.addEventListener('wheel', e => {
    e.preventDefault();
    if (wheelLock) return;
    wheelLock = true;
    setTimeout(() => wheelLock = false, 220);
    setIndex(cfIndex + (e.deltaY + e.deltaX > 0 ? 1 : -1));
}, { passive: false });

let dragStartX = null, dragDX = 0, vel = 0, lastX = 0, lastT = 0, suppressClick = false;
stage.addEventListener('pointerdown', e => {
    dragStartX = e.clientX;
    dragDX = 0; vel = 0;
    lastX = e.clientX; lastT = performance.now();
    try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    stage.classList.add('dragging');
});
stage.addEventListener('pointermove', e => {
    if (dragStartX === null) return;
    dragDX = e.clientX - dragStartX;
    const now = performance.now();
    vel = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
    layout(dragDX / SPACING());
});
function endDrag() {
    if (dragStartX === null) return;
    stage.classList.remove('dragging');
    let target = cfIndex - Math.round(dragDX / SPACING());
    const v = (performance.now() - lastT > 100) ? 0 : vel; // 松手前停顿则不算甩动
    if (target === cfIndex && Math.abs(v) > 0.3) target = cfIndex + (v < 0 ? 1 : -1);
    if (Math.abs(dragDX) > 8) { suppressClick = true; setTimeout(() => suppressClick = false, 80); }
    dragStartX = null;
    setIndex(target);
}
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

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
// Active navigation state
// ════════════════════════════════════════════
const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-18% 0px -68% 0px' });
document.querySelectorAll('main section[id], footer[id]').forEach(section => navObserver.observe(section));

// ════════════════════════════════════════════
// CTA：点击复制邮箱（不依赖手机 mailto 处理器）
// ════════════════════════════════════════════
const EMAIL = 'goodzzh222@hotmail.com';
const ctaBtn = document.getElementById('ctaCopy');
const ctaToast = document.getElementById('ctaToast');
let toastTimer = null;
ctaBtn.addEventListener('click', async () => {
    let ok = false;
    try {
        await navigator.clipboard.writeText(EMAIL);
        ok = true;
    } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = EMAIL;
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (_) {}
        ta.remove();
    }
    ctaToast.textContent = ok
        ? (currentLang === 'zh' ? `✓ 邮箱已复制：${EMAIL}` : `✓ Email copied: ${EMAIL}`)
        : EMAIL;
    ctaToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ctaToast.classList.remove('show'), 2600);
});

// ════════════════════════════════════════════
// Init
// ════════════════════════════════════════════
applyLang(currentLang);
setTheme(localStorage.getItem('gh-theme') || 'open');
