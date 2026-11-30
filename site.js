/**
 * Zhihong Zhang — Personal Site
 * Bilingual i18n · Light/Dark theme · Project filtering · Lazy Bilibili embeds
 */

const EMAIL = 'goodzzh222@hotmail.com';

const i18n = {
    zh: {
        'brand.name': '张志鸿',
        'nav.work': '项目',
        'nav.videos': '视频',
        'nav.exp': '经历',
        'nav.stack': '技术栈',
        'nav.books': '书架',
        'nav.contact': '联系',
        'nav.pdf': '简历 PDF',

        'hero.status': '上海 · 求职中',
        'hero.focus': '数据工程 / AI 工程 / 工业智能化',
        'hero.name': '张志鸿',
        'hero.role': '工业数据与 AI 工程师',
        'hero.bio': '数学与化工背景，旅美八年，近三年在中石化氢能源一线搭建边缘 IoT 数据管道与设备预测性维护系统。业余时间常折腾 ESP32 固件、无框架小工具和纯 Python 渲染管线，也在 B 站用 Manim 做数学与工程原理视频。',
        'hero.cta.pdf': '查看简历',
        'hero.cta.email': '复制邮箱',
        'metric.1': '加氢站边缘到云端 IoT 预警上线后，异常检测响应时间缩短',
        'metric.2': '隔膜压缩机预测性维护与实时看板落地后，设备故障率下降',
        'metric.3': '引入多 Agent 协作与自动化验证流程后，原型交付周期缩短',

        'work.title': '项目与开源',
        'work.desc': '涵盖工业一线交付系统，以及近期在 GitHub 维护的开源工具、固件与排坑手册。',
        'work.f.all': '全部',
        'work.f.ind': '工业与 AI',
        'work.f.tools': '开源工具',
        'work.f.hw': '硬件与底层',
        'work.more': '更多实验性代码与历史仓库见 <a href="https://github.com/steinszzh?tab=repositories" target="_blank" rel="noopener">GitHub（31 个公开仓库）</a>。',

        'videos.title': '数学与技术视频',
        'videos.desc': '用 Manim 和自写脚本做的长视频，拆解机器学习、算法节奏与大模型上下文背后的几何直觉。',
        'videos.play': '点击加载 B 站播放器',
        'videos.watch': '在 Bilibili 观看',

        'exp.title': '工作与教育经历',
        'job1.company': '中石化氢能源（上海）',
        'job1.role': 'IT 运维工程师 & 数据分析师',
        'job1.b1': '搭建边缘传感器数据平台，实现加氢站 IoT 预警数据实时上云，异常检测响应时间缩短 80%。',
        'job1.b2': '作为技术负责人与高校联合研发隔膜压缩机预测性维护系统，结合化工机理特征与 TensorFlow 时序模型。',
        'job1.b3': '在团队内落地多 Agent 协作与 AI 辅助开发流程，将内部工具原型开发周期从 2 周压缩至 3 天。',
        'job1.b4': '构建运营实时数据看板，辅助日常巡检与故障排查，设备故障率下降 35%。',
        'jobf.company': '自由数据分析师',
        'jobf.role': '数据分析与金融建模（独立接单）',
        'jobf.b1': '为初创客户提供股票市场信号研究、回测框架搭建与金融时序分析。',
        'jobf.b2': '构建自动化数据管道与可视化看板，定期交付投资组合风险评估与市场趋势报告。',
        'job2.company': '耶希瓦大学',
        'job2.role': '数据科学项目研究员',
        'job2.b1': 'Capstone 项目：优化 CNN 语音识别模型，测试集准确率提升 10%。',
        'job2.b2': '保险风险预测：基于 scikit-learn 与 TensorFlow 构建分类模型，准确率由 73% 提升至 88%。',
        'job2.b3': '在 AWS 上分析疫情期间股市波动，并用 Tableau 完成交互式报告。',
        'job3.company': '上海财经大学海外考试中心',
        'job3.role': '监考及机房维护',
        'job3.b1': '负责考试中心 IT 设备日常维护与局域网管理，保障托福、GRE 等大型考试稳定运行。',
        'tag.pdm': '预测性维护',
        'tag.it': 'IT 运维',
        'tag.net': '网络管理',
        'edu1.school': '耶希瓦大学（Yeshiva University）',
        'edu1.degree': '理学硕士 · 数据分析与可视化',
        'edu1.time': '2019 — 2021 · 纽约',
        'edu2.school': '加尔文大学（Calvin University）',
        'edu2.degree': '理学学士 · 数学（辅修工程 / 化学）',
        'edu2.time': '2012 — 2017 · 密歇根',

        'stack.title': '常用技术栈',
        'stack.k1': '数据与机器学习',
        'stack.v1': 'Python、SQL、pandas、NumPy、scikit-learn、TensorFlow、时序预测、Tableau、MATLAB',
        'stack.k2': '工业 IoT 与嵌入式',
        'stack.v2': '边缘到云端数据管道、实时监控看板、Linux、Docker、ESP32-C3 (C)、BLE / GATT、USB 硬件调试',
        'stack.k3': 'AI 工程与工具链',
        'stack.v3': '多 Agent 编排、Claude Code、Cursor、GitHub Copilot、无依赖自动化脚本与回归验证',
        'stack.k4': '可视化与语言',
        'stack.v4': 'Manim、Pillow + ffmpeg 离线渲染、数学建模与化工机理；中文（母语）、英文（旅美 8 年，可作为工作语言）',

        'books.title': '书架与划线',
        'books.desc': '节选自我的微信读书记录，留下对工程和思考方式影响最深的 15 本书。',
        'shelf.stat_shelf': '在架',
        'shelf.stat_read': '读过',
        'shelf.stat_finish': '读完',
        'shelf.stat_notes': '笔记',
        'shelf.f_all': '全部 (15)',
        'shelf.f_taleb': '塔勒布',
        'shelf.f_feynman': '费曼',
        'shelf.f_kk': '凯文·凯利',
        'shelf.f_sys': '系统与智能',
        'shelf.a_taleb': '纳西姆·塔勒布',
        'shelf.a_feynman': '理查德·费曼',
        'shelf.a_kk': '凯文·凯利',
        'shelf.a_sys': '系统与智能',
        'shelf.g_taleb': '不确定性五部曲 · 全部读完',
        'shelf.g_feynman': '物理与诚实',
        'shelf.g_kk': '技术演进三部曲',
        'shelf.g_sys': '方法论与工程',
        'shelf.finished': '读完',
        'shelf.reading': '在读',
        'shelf.myhighlight': '我的划线',
        'shelf.famousquote': '摘录',
        'shelf.coreidea': '核心观点',
        'shelf.mynote': '我的想法',
        'shelf.note_ext': '读后记',
        'shelf.src': '数据来自我的微信读书 · 划线与想法均为真实记录',

        'book1.title': '反脆弱',
        'book1.note': '积极拖延。',
        'book1.why': '做系统迁移和流程改造时一直遵循这个思路：小步迭代、随时可回滚，比一次性推倒重来稳得多。',
        'book2.title': '黑天鹅',
        'book2.quote': '「历史不会爬行，只会跳跃。」',
        'book2.why': '极端故障很难精确预测，所以做加氢站 IoT 预警时重点放在缩短发现与响应链路，把异常暴露出来。',
        'book3.title': '随机漫步的傻瓜',
        'book3.quote': '「如果失败的代价过于沉重，那么这件事成功的概率有多高，根本无关紧要。」',
        'book3.why': '早年做量化回测踩过幸存者偏差的坑，后来分析工业设备数据时，习惯先查漏报和缺失记录，再看已有样本。',
        'book4.title': '非对称风险',
        'book4.why': '驻场交付三年最深的体会：自己拍板的技术方案，出问题自己得扛得住，尽量少引入花哨但难维护的复杂度。',
        'book5.title': '智慧与魔咒',
        'book5.why': '做运营看板时经常想起这句话：如果一线人员用起来别扭，优先改界面和指标口径，少抱怨用户看不懂。',
        'book6.title': '费曼讲演录',
        'book6.quote': '「第一原则是：你不能欺骗自己——而你恰恰是最容易被自己欺骗的人。」',
        'book6.why': '原书名 The Pleasure of Finding Things Out。写代码或用 AI 辅助生成时都一样，跑过验证才算真正搞定。',
        'book7.title': '费曼讲物理：入门',
        'book7.why': '做工业设备建模时，指标再好看也要拿物理常识和工艺机理核一遍，看看结果合不合逻辑。',
        'book8.title': '失控',
        'book8.quote': '「机器正在生物化，而生物正在工程化。」',
        'book8.why': '1994 年写的分布式控制和蜂群协作，放到今天看多智能体编排依然很有启发。',
        'book9.title': '必然',
        'book9.quote': '「当复制品免费时，你就得出售无法复制的东西。」',
        'book9.why': '代码生成越来越便宜之后，现场经验、问题拆解和把东西稳定落地的能力反而更值钱。',
        'book10.title': '科技想要什么',
        'book10.why': '正在读。把技术看成一种有自身演化惯性的系统，能帮自己更冷静地判断哪些工具值得长期投入。',
        'book11.title': '心智社会',
        'book11.quote': '「大脑不是单一智能，而是无数各司其职的小智能体的社会。」',
        'book11.why': '把复杂任务拆成职责清晰、边界明确的小模块协同工作，比指望一个大而全的提示词靠谱很多。',
        'book12.title': '系统之美',
        'book12.quote': '「系统的行为方式，取决于它的结构，而不是系统里的某个部件。」',
        'book12.why': '存量、流量和反馈回路这套框架，在排查产线和加氢站反复出现的同类故障时非常实用。',
        'book13.title': 'AI 3.0',
        'book13.quote': '「今天的 AI 在狭义任务上超越人类，却依然缺乏人类幼儿都有的常识。」',
        'book13.why': '很清醒的一本书。日常用 LLM 写草稿、查资料很快，但关键判断和上线签字必须自己把关。',
        'book14.title': '黑客与画家',
        'book14.quote': '「黑客与画家的共同之处是，他们都是创作者。」',
        'book14.why': '喜欢里面讲的原型思维：先画出能跑的草图，再在真实反馈里一遍遍打磨细节。',
        'book15.title': '信号与噪声',
        'book15.quote': '「信号是真相，噪声是让我们远离真相的东西。」',
        'book15.why': '工业传感器数据里绝大多数都是噪声。告警阈值调太松会漏报，调太紧会把运维拖垮，平衡点全靠对业务的细看。',

        'contact.title': '联系与交流',
        'contact.desc': '目前在上海，关注数据工程、AI 工程以及制造业智能化（半导体、先进制造等方向优先）。如果有合适的机会，或对上面的某个项目感兴趣，欢迎随时发邮件联系。',
        'contact.docs': '简历下载',
        'contact.docs.desc': '提供中英文 PDF 版本，包含完整工作经历、项目指标与教育背景。',
        'contact.pdf.zh': '中文简历 PDF',
        'contact.pdf.en': 'English Résumé',
        'footer.copy': '© 2026 张志鸿 · Shanghai',
        'footer.top': '回到顶部 ↑',
        'copy.ok': '已复制邮箱',
        'copy.fail': EMAIL
    },

    en: {
        'brand.name': 'Zhihong Zhang',
        'nav.work': 'Work',
        'nav.videos': 'Videos',
        'nav.exp': 'Experience',
        'nav.stack': 'Stack',
        'nav.books': 'Reading',
        'nav.contact': 'Contact',
        'nav.pdf': 'Résumé PDF',

        'hero.status': 'Shanghai · Open to work',
        'hero.focus': 'Data Engineering / AI Engineering / Industrial Intelligence',
        'hero.name': 'Zhihong Zhang',
        'hero.role': 'Industrial Data & AI Engineer',
        'hero.bio': 'Trained in mathematics and chemical engineering across eight years in the US, I spent the past three years at Sinopec Hydrogen Energy building edge-to-cloud IoT pipelines and predictive maintenance systems. Outside work, I tinker with ESP32 firmware, minimal CLI tools, pure-Python rendering pipelines, and Manim math videos on Bilibili.',
        'hero.cta.pdf': 'View Résumé',
        'hero.cta.email': 'Copy Email',
        'metric.1': 'faster anomaly detection after shipping the H2 station edge-to-cloud IoT pipeline',
        'metric.2': 'lower equipment failure rate following predictive maintenance and live ops dashboards',
        'metric.3': 'shorter prototyping cycles via multi-agent workflows and automated verification',

        'work.title': 'Projects & Open Source',
        'work.desc': 'Production industrial systems alongside recent open-source tools, firmware, and field notes on GitHub.',
        'work.f.all': 'All',
        'work.f.ind': 'Industrial & AI',
        'work.f.tools': 'Open Source',
        'work.f.hw': 'Hardware & Systems',
        'work.more': 'More experiments and older repositories live on <a href="https://github.com/steinszzh?tab=repositories" target="_blank" rel="noopener">GitHub (31 public repos)</a>.',

        'videos.title': 'Math & Tech Videos',
        'videos.desc': 'Long-form explainers built with Manim and custom scripts, unpacking the geometry behind ML, rhythms, and LLM context.',
        'videos.play': 'Load Bilibili player',
        'videos.watch': 'Watch on Bilibili',

        'exp.title': 'Experience & Education',
        'job1.company': 'Sinopec Hydrogen Energy (Shanghai)',
        'job1.role': 'IT Operations Engineer & Data Analyst',
        'job1.b1': 'Built an edge-to-cloud sensor data platform for hydrogen refueling stations, cutting anomaly response time by 80%.',
        'job1.b2': 'Led a joint university project on diaphragm compressor predictive maintenance, combining process-engineering features with TensorFlow time-series models.',
        'job1.b3': 'Adopted multi-agent development workflows in daily engineering, compressing internal tool prototyping from 2 weeks to 3 days.',
        'job1.b4': 'Built real-time operations dashboards for routine inspection and fault diagnosis, reducing equipment failure rates by 35%.',
        'jobf.company': 'Independent Data Analyst',
        'jobf.role': 'Data Analysis & Financial Modeling',
        'jobf.b1': 'Delivered market signal research, backtesting frameworks, and financial time-series analysis for startup clients.',
        'jobf.b2': 'Built automated data pipelines and dashboards for portfolio risk evaluation and market trend reporting.',
        'job2.company': 'Yeshiva University',
        'job2.role': 'Data Science Researcher',
        'job2.b1': 'Capstone: optimized a CNN speaker recognition model, improving test-set accuracy by 10%.',
        'job2.b2': 'Insurance risk modeling: built scikit-learn and TensorFlow classifiers, lifting accuracy from 73% to 88%.',
        'job2.b3': 'Analyzed COVID-19 equity market dynamics on AWS and presented interactive Tableau dashboards.',
        'job3.company': 'SUFE Overseas Exam Center',
        'job3.role': 'Proctor & IT Maintenance',
        'job3.b1': 'Maintained lab hardware and local networks to support stable large-scale TOEFL and GRE testing sessions.',
        'tag.pdm': 'Predictive Maintenance',
        'tag.it': 'IT Operations',
        'tag.net': 'Networking',
        'edu1.school': 'Yeshiva University',
        'edu1.degree': 'M.S. in Data Analytics and Visualization',
        'edu1.time': '2019 — 2021 · New York',
        'edu2.school': 'Calvin University',
        'edu2.degree': 'B.S. in Mathematics (Minors: Engineering, Chemistry)',
        'edu2.time': '2012 — 2017 · Michigan',

        'stack.title': 'Technical Stack',
        'stack.k1': 'Data & Machine Learning',
        'stack.v1': 'Python, SQL, pandas, NumPy, scikit-learn, TensorFlow, time-series forecasting, Tableau, MATLAB',
        'stack.k2': 'Industrial IoT & Embedded',
        'stack.v2': 'Edge-to-cloud pipelines, real-time dashboards, Linux, Docker, ESP32-C3 (C), BLE / GATT, USB debugging',
        'stack.k3': 'AI Engineering & Tooling',
        'stack.v3': 'Multi-agent orchestration, Claude Code, Cursor, GitHub Copilot, dependency-free automation & verification',
        'stack.k4': 'Visualization & Languages',
        'stack.v4': 'Manim, Pillow + ffmpeg offline rendering, mathematical modeling, chemical processes; Mandarin (native), English (professional, 8 years in the US)',

        'books.title': 'Reading Notes',
        'books.desc': 'Selected from my WeRead history — 15 books that shaped how I approach engineering and uncertainty.',
        'shelf.stat_shelf': 'On shelf',
        'shelf.stat_read': 'Started',
        'shelf.stat_finish': 'Finished',
        'shelf.stat_notes': 'Notes',
        'shelf.f_all': 'All (15)',
        'shelf.f_taleb': 'Taleb',
        'shelf.f_feynman': 'Feynman',
        'shelf.f_kk': 'Kevin Kelly',
        'shelf.f_sys': 'Systems & AI',
        'shelf.a_taleb': 'Nassim N. Taleb',
        'shelf.a_feynman': 'Richard P. Feynman',
        'shelf.a_kk': 'Kevin Kelly',
        'shelf.a_sys': 'Systems & AI',
        'shelf.g_taleb': 'The Incerto · all five finished',
        'shelf.g_feynman': 'Physics & honesty',
        'shelf.g_kk': 'Technology & evolution',
        'shelf.g_sys': 'Systems & engineering',
        'shelf.finished': 'Finished',
        'shelf.reading': 'Reading',
        'shelf.myhighlight': 'Highlight',
        'shelf.famousquote': 'Excerpt',
        'shelf.coreidea': 'Core idea',
        'shelf.mynote': 'Note',
        'shelf.note_ext': 'Reflection',
        'shelf.src': 'Source: WeRead · highlights and notes are genuine records',

        'book1.title': 'Antifragile',
        'book1.note': 'Positive procrastination.',
        'book1.why': 'A useful habit for system migrations: small weekly changes with easy rollbacks beat big-bang rewrites almost every time.',
        'book2.title': 'The Black Swan',
        'book2.quote': '"History does not crawl, it jumps."',
        'book2.why': 'Rare failures are hard to forecast precisely, so the priority in H2 station monitoring is shortening detection and response paths.',
        'book3.title': 'Fooled by Randomness',
        'book3.quote': '"If the cost of failure is too heavy, it hardly matters how likely the failure is."',
        'book3.why': 'Quant backtesting taught me survivorship bias the hard way. With industrial logs, I now check what went unrecorded before modeling.',
        'book4.title': 'Skin in the Game',
        'book4.why': 'Three years of on-site delivery reinforced a simple rule: own the operational cost of every design choice, and avoid unnecessary complexity.',
        'book5.title': 'The Bed of Procrustes',
        'book5.why': 'When an operations team struggles with a dashboard, fixing the layout and metric definitions works better than expecting people to adapt.',
        'book6.title': 'The Pleasure of Finding Things Out',
        'book6.quote': '"The first principle is that you must not fool yourself — and you are the easiest person to fool."',
        'book6.why': 'Whether code is handwritten or AI-assisted, it only counts once the tests and edge cases actually pass.',
        'book7.title': 'The Feynman Lectures: Introduction',
        'book7.why': 'In industrial modeling, clean validation metrics still need a sanity check against basic physics and process constraints.',
        'book8.title': 'Out of Control',
        'book8.quote': '"Machines are becoming biological, and biology is becoming engineered."',
        'book8.why': 'Written in 1994, its ideas on decentralized control and swarm coordination still map closely to multi-agent systems today.',
        'book9.title': 'The Inevitable',
        'book9.quote': '"When copies are free, you sell what cannot be copied."',
        'book9.why': 'As code generation gets cheaper, field context, problem framing, and reliable delivery become the parts that actually matter.',
        'book10.title': 'What Technology Wants',
        'book10.why': 'Currently reading. Looking at technology as an evolving system helps separate passing hype from durable tools.',
        'book11.title': 'The Society of Mind',
        'book11.quote': '"The brain is not one single mind, but a society of countless small, specialized agents."',
        'book11.why': 'Breaking a hard workflow into small, well-scoped agents is far more reliable than relying on one monolithic prompt.',
        'book12.title': 'Thinking in Systems',
        'book12.quote': '"A system\'s behavior depends on its structure — not on any single component inside it."',
        'book12.why': 'Stocks, flows, and feedback loops are surprisingly practical when diagnosing recurring equipment issues on site.',
        'book13.title': 'AI 3.0',
        'book13.quote': '"Today\'s AI surpasses humans at narrow tasks, yet still lacks the common sense of a human toddler."',
        'book13.why': 'A grounded reminder: LLMs are great for drafting and exploration, while judgment and sign-off stay with the engineer.',
        'book14.title': 'Hackers & Painters',
        'book14.quote': '"What hackers and painters have in common is that they\'re both makers."',
        'book14.why': 'I like its prototyping mindset: sketch something runnable quickly, then refine it through real usage.',
        'book15.title': 'The Signal and the Noise',
        'book15.quote': '"The signal is the truth. The noise is what distracts us from the truth."',
        'book15.why': 'Most industrial sensor streams are noise. Thresholds too loose miss incidents; thresholds too tight burn out the ops team.',

        'contact.title': 'Get in Touch',
        'contact.desc': 'Based in Shanghai and open to roles in data engineering, AI engineering, and smart manufacturing (semiconductor or advanced manufacturing preferred). Feel free to reach out by email.',
        'contact.docs': 'Résumé Archive',
        'contact.docs.desc': 'Bilingual PDF versions with full work history, project metrics, and education.',
        'contact.pdf.zh': '中文简历 PDF',
        'contact.pdf.en': 'English Résumé',
        'footer.copy': '© 2026 Zhihong Zhang · Shanghai',
        'footer.top': 'Back to top ↑',
        'copy.ok': 'Email copied',
        'copy.fail': EMAIL
    }
};

const PROJECTS = [
    {
        group: 'industrial',
        cat: { zh: '工业 IoT · 企业项目', en: 'Industrial IoT · Production' },
        badge: { zh: '响应提速 80%', en: '80% faster response' },
        title: { zh: '加氢站云端预警系统', en: 'H2 Station Cloud Warning System' },
        desc: {
            zh: '搭建从边缘传感器到云端的全链路数据采集、清洗与实时告警管道，配套运营监控看板。',
            en: 'End-to-end edge sensor ingestion, cleaning, and real-time alerting pipeline with live operations dashboards.'
        },
        note: {
            zh: '企业内部系统，未公开源码，面试可完整展开架构与排障细节。',
            en: 'Internal production system; architecture and operational trade-offs available to walk through.'
        },
        tags: ['IoT', 'Python', 'Cloud', 'Alerting']
    },
    {
        group: 'industrial',
        cat: { zh: '机器学习 × 化工 · 校企合作', en: 'ML × ChemE · Joint R&D' },
        badge: { zh: '故障率降 35%', en: '35% fewer failures' },
        title: { zh: '隔膜压缩机预测性维护', en: 'Compressor Predictive Maintenance' },
        desc: {
            zh: '担任技术负责人与高校联合研发，将化工工艺机理约束融入 TensorFlow 时序预测模型，减少非计划停机。',
            en: 'Technical lead on a university collaboration combining chemical process constraints with TensorFlow time-series forecasting.'
        },
        note: {
            zh: '核心收益来自结合现场工况做的特征工程与异常口径对齐。',
            en: 'Most gains came from domain-grounded feature engineering and aligning fault definitions with field ops.'
        },
        tags: ['TensorFlow', 'Time Series', 'Domain ML']
    },
    {
        group: 'tools',
        cat: { zh: '开源工具 · 渲染管线', en: 'Open Source · Rendering' },
        badge: { zh: '330s @ 24fps', en: '330s @ 24fps' },
        title: { zh: 'pillow-film', en: 'pillow-film' },
        desc: {
            zh: '无浏览器、无 GPU 的纯 Python 离线成片引擎：Pillow + NumPy 逐帧绘制，内置 2D 与手写多边形软件 3D 双后端，直接经 ffmpeg 管道出片。',
            en: 'Browser-free, GPU-free offline film renderer in pure Python: Pillow + NumPy with 2D and custom software-3D backends piped straight to ffmpeg.'
        },
        note: {
            zh: '附带 30 镜 / 330 秒完整参考成片及可拖拽视角的交互分镜页。',
            en: 'Includes a 30-shot, 330-second reference film and an interactive draggable storyboard.'
        },
        tags: ['Python', 'NumPy', 'Software 3D', 'ffmpeg'],
        url: 'https://github.com/steinszzh/pillow-film'
    },
    {
        group: 'hardware',
        cat: { zh: '嵌入式固件 · ESP32-C3', en: 'Embedded Firmware · ESP32-C3' },
        badge: { zh: 'C · BLE', en: 'C · BLE' },
        title: { zh: 'ai-passport-feishu', en: 'ai-passport-feishu' },
        desc: {
            zh: '为 FoloToy AI Passport 开发的独立飞书消息终端固件，支持 AP/BLUFI 双配网、扫码 OAuth 授权、GATT 语音链路与端上图片预览。',
            en: 'Standalone Feishu messenger firmware for FoloToy AI Passport with AP/BLUFI provisioning, QR OAuth, GATT voice, and on-device image preview.'
        },
        note: {
            zh: '配网后可脱离手机和电脑独立运行。',
            en: 'Runs standalone after initial setup without relying on a phone or PC.'
        },
        tags: ['C', 'ESP32-C3', 'BLE', 'Firmware'],
        url: 'https://github.com/steinszzh/ai-passport-feishu'
    },
    {
        group: 'hardware',
        cat: { zh: '构建手册 · Android / Linux', en: 'Cookbook · Android / Linux' },
        badge: { zh: 'No-Gradle', en: 'No-Gradle' },
        title: { zh: 'no-gradle-apk-cookbook', en: 'no-gradle-apk-cookbook' },
        desc: {
            zh: '受限 Linux 环境下不依赖 Gradle 的可复现 APK 构建手册，完整走通 aapt2 + javac + d8 + zipalign + apksigner 命令行链路。',
            en: 'Reproducible no-Gradle APK build cookbook for constrained Linux environments using aapt2, javac, d8, zipalign, and apksigner.'
        },
        tags: ['Shell', 'Android', 'aapt2', 'd8'],
        url: 'https://github.com/steinszzh/no-gradle-apk-cookbook'
    },
    {
        group: 'hardware',
        cat: { zh: '硬件排坑 · 文档仓库', en: 'Hardware Notes · Linux' },
        badge: { zh: 'BLE / USB', en: 'BLE / USB' },
        title: { zh: 'hardware-tutorials', en: 'hardware-tutorials' },
        desc: {
            zh: 'Linux 蓝牙（BLE）与 USB 硬件集成的实战教程与排坑记录，按「现象 → 根因 → 诊断命令 → 解决方案」整理。',
            en: 'Field notes and tutorials on Linux BLE/USB hardware integration, structured as symptom, root cause, diagnostics, and fix.'
        },
        tags: ['Python', 'Linux', 'BLE', 'USB'],
        url: 'https://github.com/steinszzh/hardware-tutorials'
    },
    {
        group: 'industrial',
        cat: { zh: 'AI 工程 · 开源框架', en: 'AI Engineering · Framework' },
        badge: { zh: 'Zero-Dep', en: 'Zero-Dep' },
        title: { zh: 'agent-orchestra', en: 'agent-orchestra' },
        desc: {
            zh: '轻量、零外部依赖的 Python 多智能体编排框架，用于把复杂工程任务拆成边界清晰的子步骤协同执行。',
            en: 'Lightweight, dependency-free multi-agent orchestration framework in Python for decomposing engineering workflows.'
        },
        tags: ['Python', 'Multi-Agent', 'Orchestration'],
        url: 'https://github.com/steinszzh/agent-orchestra'
    },
    {
        group: 'tools',
        cat: { zh: 'Agent 技能集 · 开源', en: 'Agent Skills · Open Source' },
        badge: { zh: 'Hermes', en: 'Hermes' },
        title: { zh: 'hermes-skills', en: 'hermes-skills' },
        desc: {
            zh: '日常沉淀的 Hermes Agent 技能集，包含 A 股筛选器、Fast-DetectGPT 本地文本检测、会话分析与技能迁移工具。',
            en: 'Curated Hermes Agent skills: A-share stock screener, local Fast-DetectGPT detection, session analytics, and skill portability.'
        },
        tags: ['Python', 'Agent Skills', 'Analytics'],
        url: 'https://github.com/steinszzh/hermes-skills'
    }
];

const VIDEOS = [
    {
        bvid: 'BV13a1FznEFw',
        dur: '10:28',
        cat: { zh: '机器学习 · 几何直觉', en: 'ML · Geometry' },
        title: { zh: '梯度下降的几何', en: 'The Geometry of Gradient Descent' },
        desc: {
            zh: '为什么沿着“最陡”的方向走反而最慢？从等高线与曲率直觉拆解梯度下降的常见陷阱。',
            en: 'Why does the steepest direction often converge slowest? Unpacking gradient descent through contours and curvature.'
        },
        svg: `<svg class="video-poster-svg" viewBox="0 0 400 225" fill="none" stroke="#efede6" stroke-width="1">
            <ellipse cx="200" cy="112" rx="140" ry="62" opacity="0.28"/>
            <ellipse cx="200" cy="112" rx="95" ry="40" opacity="0.4"/>
            <ellipse cx="200" cy="112" rx="50" ry="20" opacity="0.55"/>
            <polyline points="82,76 156,138 182,92 200,112" stroke="#e06c50" stroke-width="1.6"/>
        </svg>`
    },
    {
        bvid: 'BV16U1EzHEEM',
        dur: '10:46',
        cat: { zh: '数学 × 音乐节奏', en: 'Math × Rhythm' },
        title: { zh: '两千年前的算法写鼓点', en: 'A 2,000-Year-Old Drum Machine' },
        desc: {
            zh: '从《几何原本》的辗转相除法到 Bjorklund 算法，再到古巴、巴西与西非的经典鼓点结构。',
            en: 'From Euclid’s algorithm to Bjorklund and the traditional rhythms of Cuba, Brazil, and West Africa.'
        },
        svg: `<svg class="video-poster-svg" viewBox="0 0 400 225" fill="none" stroke="#efede6" stroke-width="1">
            <circle cx="200" cy="112" r="74" opacity="0.3"/>
            <polygon points="200,38 270,89 243,172 157,172 130,89" stroke="#e06c50" stroke-width="1.4" opacity="0.75"/>
            <circle cx="200" cy="38" r="3.5" fill="#e06c50"/>
            <circle cx="270" cy="89" r="3.5" fill="#e06c50"/>
            <circle cx="243" cy="172" r="3.5" fill="#e06c50"/>
            <circle cx="157" cy="172" r="3.5" fill="#e06c50"/>
            <circle cx="130" cy="89" r="3.5" fill="#e06c50"/>
        </svg>`
    },
    {
        bvid: 'BV1mayyzNE3K',
        dur: '07:42',
        cat: { zh: 'AI 原理 · 上下文工程', en: 'LLM · Context' },
        title: { zh: '为什么聊得越久，AI 越变笨？', en: 'Why AI Gets Dumber as You Chat' },
        desc: {
            zh: '用简单的数学直觉看懂注意力稀释、KV Cache 与长对话里的上下文退化问题。',
            en: 'A mathematical look at attention dilution, KV Cache, and why long conversations degrade model performance.'
        },
        svg: `<svg class="video-poster-svg" viewBox="0 0 400 225" fill="none" stroke="#efede6" stroke-width="1">
            <line x1="60" y1="168" x2="340" y2="168" opacity="0.3"/>
            <line x1="60" y1="56" x2="60" y2="168" opacity="0.3"/>
            <path d="M60 72 C130 74, 195 104, 340 156" stroke="#e06c50" stroke-width="1.6"/>
            <rect x="86" y="138" width="16" height="30" opacity="0.25"/>
            <rect x="114" y="122" width="16" height="46" opacity="0.25"/>
            <rect x="142" y="106" width="16" height="62" opacity="0.25"/>
        </svg>`
    },
    {
        bvid: 'BV1jMyhz5Eph',
        dur: '08:18',
        cat: { zh: '数学 × 乐理', en: 'Math × Music Theory' },
        title: { zh: '乐理和数学的关系', en: 'The Math Inside Music Theory' },
        desc: {
            zh: '从泛音列、纯律到十二平均律，用可视化动画看清音程背后的整数比与对数关系。',
            en: 'Harmonic series, just intonation, and 12-tone equal temperament visualized through ratios and logarithms.'
        },
        svg: `<svg class="video-poster-svg" viewBox="0 0 400 225" fill="none" stroke="#efede6" stroke-width="1">
            <path d="M40 112 Q120 48, 200 112 T360 112" opacity="0.45"/>
            <path d="M40 112 Q80 68, 120 112 T200 112 T280 112 T360 112" stroke="#e06c50" stroke-width="1.5" opacity="0.8"/>
            <line x1="40" y1="112" x2="360" y2="112" opacity="0.2"/>
        </svg>`
    }
];

let currentLang = localStorage.getItem('site-lang') || localStorage.getItem('gh-lang') || 'zh';
let currentFilter = 'all';

function t(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || key;
}

function renderProjects() {
    const grid = document.getElementById('projectGrid');
    if (!grid) return;
    const L = currentLang;

    grid.innerHTML = PROJECTS.map(p => {
        const hidden = currentFilter !== 'all' && p.group !== currentFilter ? ' hidden' : '';
        const titleHtml = p.url
            ? `<a href="${p.url}" target="_blank" rel="noopener">${p.title[L]}<svg class="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></a>`
            : p.title[L];
        const noteHtml = p.note ? `<p class="project-note">${p.note[L]}</p>` : '';
        const repoHtml = p.url
            ? `<a class="repo-link" href="${p.url}" target="_blank" rel="noopener">GitHub →</a>`
            : '';

        return `<article class="project-card" data-group="${p.group}"${hidden}>
            <div>
                <div class="project-top">
                    <span class="project-cat">${p.cat[L]}</span>
                    <span class="project-badge">${p.badge[L]}</span>
                </div>
                <h3 class="project-title">${titleHtml}</h3>
                <p class="project-desc">${p.desc[L]}</p>
                ${noteHtml}
            </div>
            <div class="project-foot">
                <div class="tag-list">${p.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
                ${repoHtml}
            </div>
        </article>`;
    }).join('');
}

function renderVideos() {
    const grid = document.getElementById('videoGrid');
    if (!grid) return;
    const L = currentLang;

    grid.innerHTML = VIDEOS.map(v => `
        <article class="video-card">
            <div class="video-stage" data-bvid="${v.bvid}">
                <button class="video-poster" type="button" aria-label="${v.title[L]}">
                    ${v.svg}
                    <div class="video-poster-top">
                        <span>${v.cat[L]}</span>
                        <span>${v.dur}</span>
                    </div>
                    <span class="video-play-btn" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><polygon points="6,4 20,12 6,20"/></svg>
                    </span>
                    <span class="video-poster-foot">${t('videos.play')} · BILIBILI</span>
                </button>
            </div>
            <div class="video-body">
                <h3 class="video-title">${v.title[L]}</h3>
                <p class="video-desc">${v.desc[L]}</p>
                <a class="video-link" href="https://www.bilibili.com/video/${v.bvid}" target="_blank" rel="noopener">${t('videos.watch')} →</a>
            </div>
        </article>
    `).join('');

    grid.querySelectorAll('.video-stage').forEach(stage => {
        const poster = stage.querySelector('.video-poster');
        if (!poster) return;
        poster.addEventListener('click', () => {
            if (stage.dataset.loaded) return;
            stage.dataset.loaded = '1';
            stage.innerHTML = `<iframe src="https://player.bilibili.com/player.html?bvid=${stage.dataset.bvid}&autoplay=1" scrolling="no" allowfullscreen></iframe>`;
        });
    });
}

function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = currentLang;
    document.title = currentLang === 'zh' ? '张志鸿 · Zhihong Zhang' : 'Zhihong Zhang · Industrial Data & AI';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[currentLang][key] !== undefined) {
            el.innerHTML = i18n[currentLang][key];
        }
    });

    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';

    const pdfHref = currentLang === 'zh' ? './resume_zh.pdf' : './resume_en.pdf';
    const pdfBtn = document.getElementById('pdfBtn');
    const heroPdfBtn = document.getElementById('heroPdfBtn');
    if (pdfBtn) pdfBtn.href = pdfHref;
    if (heroPdfBtn) heroPdfBtn.href = pdfHref;

    localStorage.setItem('site-lang', currentLang);
    renderProjects();
    renderVideos();
}

// ── Theme toggle ───────────────────────────────────────────
const SUN_PATH = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
const MOON_PATH = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';

function setTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.innerHTML = resolved === 'dark' ? SUN_PATH : MOON_PATH;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = resolved === 'dark' ? '#111110' : '#f7f6f2';
    localStorage.setItem('site-theme', resolved);
}

const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        setTheme(cur === 'dark' ? 'light' : 'dark');
    });
}

const langToggle = document.getElementById('langToggle');
if (langToggle) {
    langToggle.addEventListener('click', () => {
        applyLang(currentLang === 'zh' ? 'en' : 'zh');
    });
}

// ── Project filter tabs ────────────────────────────────────
document.querySelectorAll('#projectFilters .filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter || 'all';
        document.querySelectorAll('#projectFilters .filter-tab').forEach(b => {
            b.classList.toggle('active', b === btn);
        });
        document.querySelectorAll('#projectGrid .project-card').forEach(card => {
            card.hidden = currentFilter !== 'all' && card.dataset.group !== currentFilter;
        });
    });
});

// ── Email copy helpers ─────────────────────────────────────
async function copyEmailTo(msgEl) {
    let ok = false;
    try {
        await navigator.clipboard.writeText(EMAIL);
        ok = true;
    } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = EMAIL;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (_) {}
        ta.remove();
    }
    if (!msgEl) return;
    msgEl.textContent = ok ? `✓ ${t('copy.ok')}` : t('copy.fail');
    msgEl.classList.add('show');
    clearTimeout(msgEl._timer);
    msgEl._timer = setTimeout(() => msgEl.classList.remove('show'), 2400);
}

const heroCopyBtn = document.getElementById('heroCopyEmail');
if (heroCopyBtn) {
    heroCopyBtn.addEventListener('click', () => copyEmailTo(document.getElementById('heroCopyMsg')));
}
const footerCopyBtn = document.getElementById('footerCopyEmail');
if (footerCopyBtn) {
    footerCopyBtn.addEventListener('click', () => copyEmailTo(document.getElementById('footerCopyMsg')));
}

// ── Scroll reveal ──────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Nav scroll spy ─────────────────────────────────────────
const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-20% 0px -65% 0px' });

document.querySelectorAll('main section[id], footer[id]').forEach(sec => navObserver.observe(sec));

// ── Init ───────────────────────────────────────────────────
const savedTheme = localStorage.getItem('site-theme')
    || (localStorage.getItem('gh-theme') === 'closed' ? 'dark' : 'light');
setTheme(savedTheme);
applyLang(currentLang);
