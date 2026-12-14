/**
 * 志鸿精选集 · ZHANG ZHIHONG
 * Editorial Vinyl Archive · WebGL GLSL Turntable · Web Audio Synth · Spring Cover Flow · Clothbound Bookshelf
 */

import { SonicEngine } from './audio-synth.js';
import { VinylTurntable } from './vinyl-turntable.js';
import { drawGenerativeCover } from './sleeve-art.js';
import { hasMicroLab, mountMicroLab } from './micro-labs.js';

const EMAIL = 'goodzzh222@hotmail.com';

const i18n = {
    zh: {
        'nav.brand': '志鸿精选集',
        'nav.hits': '精选集',
        'nav.hall1': '经历',
        'nav.hall4': '书架',
        'nav.hall5': '技术栈',
        'nav.exit': '联系',
        'nav.pdf': '简历 PDF ↗',

        'hero.name': '志鸿精选集',
        'hero.role': '工业数据与 AI 工程师 —— 把做过的工业系统、开源工具、固件和数学影片，排成一张可以翻阅的唱片架。',
        'hero.status': '求职中 · OPEN TO WORK',
        'hero.vinyl_hint': '拖放唱臂落针或点击黑胶',
        'hero.who.label': 'LINER NOTES · 简介',
        'hero.who': '数学与化工背景，<b>旅美八年</b>，近三年在中石化氢能源一线搭建边缘 IoT 数据管道与设备预测性维护系统。业余时间折腾 ESP32 固件、纯 Python 渲染管线与无框架工具，也在 B 站用 Manim 做数学与工程原理视频。',
        'hero.impact.label': 'KEY METRICS · 交付结果',
        'impact.1': '加氢站 IoT 预警上线后，异常检测响应时间缩短',
        'impact.2': '预测性维护与实时看板落地后，设备故障率下降',
        'impact.3': '引入多 Agent 协作与验证流程后，原型交付周期缩短',
        'hero.scroll': 'FLIP THROUGH THE CRATE',

        'hits.title': '精选集',
        'hits.intro': '左右拖动、滚轮、键盘 ← → 或直接点下方编号切唱片。包含工业系统、近期开源仓库与 B 站数学影片。',
        'cf.now': 'NOW PLAYING',
        'cf.play': '点击加载 B 站播放器',
        'cf.watch': '在 Bilibili 观看',
        'view.biz': '结果与价值',
        'view.tech': '技术实现',
        'view.bts': '补充说明',

        'hall1.title': '经历',
        'hall1.intro': '从密歇根与纽约的数学和数据科学训练，到上海氢能源一线的工业工程交付。',
        'job1.company': '中石化氢能源（上海）',
        'job1.role': 'IT 运维工程师 & 数据分析师',
        'job1.bullet1': '搭建边缘传感器数据平台，实现加氢站 IoT 预警数据实时上云，异常检测响应时间缩短 80%。',
        'job1.bullet2': '作为技术负责人与高校联合研发隔膜压缩机预测性维护系统，结合化工机理特征与 TensorFlow 时序模型。',
        'job1.bullet3': '在团队内落地多 Agent 协作与 AI 辅助开发流程，将内部工具原型开发周期从 2 周压缩至 3 天。',
        'job1.bullet4': '构建运营实时数据看板，辅助日常巡检与故障排查，设备故障率下降 35%。',
        'jobf.company': '自由数据分析师',
        'jobf.role': '数据分析与金融建模（独立接单）',
        'jobf.bullet1': '为初创客户提供股票市场信号研究、回测框架搭建与金融时序分析。',
        'jobf.bullet2': '构建自动化数据管道与可视化看板，定期交付投资组合风险评估与市场趋势报告。',
        'job2.company': '耶希瓦大学',
        'job2.role': '数据科学项目研究员',
        'job2.bullet1': 'Capstone 项目：优化 CNN 语音识别模型，测试集准确率提升 10%。',
        'job2.bullet2': '保险风险预测：基于 scikit-learn 与 TensorFlow 构建分类模型，准确率由 73% 提升至 88%。',
        'job2.bullet3': '在 AWS 上分析疫情期间股市波动，并用 Tableau 完成交互式报告。',
        'job3.company': '上海财经大学海外考试中心',
        'job3.role': '监考及机房维护',
        'job3.bullet1': '负责考试中心 IT 设备日常维护与局域网管理，保障托福、GRE 等大型考试稳定运行。',
        'tag.pdm': '预测性维护',
        'tag.it': 'IT 运维',
        'tag.net': '网络管理',
        'edu1.school': '耶希瓦大学（Yeshiva University）',
        'edu1.degree': '理学硕士 · 数据分析与可视化',
        'edu1.time': '2019 — 2021 · 纽约',
        'edu2.school': '加尔文大学（Calvin University）',
        'edu2.degree': '理学学士 · 数学（辅修工程 / 化学）',
        'edu2.time': '2012 — 2017 · 密歇根',

        'hall4.title': '书架',
        'hall4.intro': '节选自我的微信读书记录，留下对工程和思考方式影响最深的 15 本书。',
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

        'hall5.title': '技术栈',
        'hall5.intro': '日常在生产环境和个人项目里反复使用的工具、语言与底层方法。',
        'inst1.purpose': '数据与机器学习',
        'inst1.sub': 'DATA ANALYSIS · TIME SERIES · PREDICTIVE ML',
        'inst2.purpose': '工业 IoT 与嵌入式',
        'inst2.sub': 'EDGE TO CLOUD · FIRMWARE · LINUX',
        'inst3.purpose': 'AI 工程与编排',
        'inst3.sub': 'AGENTIC WORKFLOWS · AUTOMATION',
        'inst4.purpose': '可视化、机理与跨文化协作',
        'inst4.sub': 'VISUALIZATION · PROCESS INTUITION · BILINGUAL',
        'tag.iotpipe': 'IoT 数据管道',
        'tag.multiagent': '多 Agent 编排',
        'tag.math': '数学建模',
        'tag.chem': '化工机理',
        'skillcard4.zh': '中文（母语）',
        'skillcard4.en': '英文（旅美 8 年）',

        'exit.title': '联系与简历',
        'exit.intro': '关注数据工程、AI 工程与先进制造 / 半导体智能化方向，欢迎邮件联系。',
        'exit.kicker': 'CLICK TO COPY EMAIL · 点击复制邮箱',
        'exit.docs': '简历档案',
        'exit.docs.desc': '提供中英文 PDF 版本，包含完整工作经历、项目指标与教育背景。',
        'exit.pdf.zh': '中文简历 PDF ↗',
        'exit.pdf.en': 'English Résumé ↗',
        'exit.contact': '站外链接',
        'exit.contact.desc': '开源项目、排坑手册与数学可视化长视频均持续更新于以下平台。',
        'exit.copyright': '© 2026 张志鸿 · Shanghai / New York',
        'exit.top': 'BACK TO TOP ↑',
        'copy.ok': `✓ 邮箱已复制：${EMAIL}`
    },

    en: {
        'nav.brand': 'ZHANG ZHIHONG',
        'nav.hits': 'Archive',
        'nav.hall1': 'Experience',
        'nav.hall4': 'Reading',
        'nav.hall5': 'Stack',
        'nav.exit': 'Contact',
        'nav.pdf': 'Résumé ↗',

        'hero.name': 'ZHANG ZHIHONG',
        'hero.role': 'Industrial data & AI engineer — production systems, open-source tools, firmware, and math films pressed onto one browsable crate.',
        'hero.status': 'OPEN TO WORK',
        'hero.vinyl_hint': 'Drag tonearm onto wax or click platter',
        'hero.who.label': 'LINER NOTES',
        'hero.who': 'Trained in mathematics and chemical engineering across <b>eight years in the US</b>, I spent the past three years at Sinopec Hydrogen Energy building edge-to-cloud IoT pipelines and predictive maintenance systems. Outside work I build ESP32 firmware, pure-Python rendering pipelines, and Manim math videos.',
        'hero.impact.label': 'KEY METRICS',
        'impact.1': 'faster anomaly detection after shipping the H2 station IoT pipeline',
        'impact.2': 'lower equipment failure rate following predictive maintenance dashboards',
        'impact.3': 'shorter prototyping cycles via multi-agent workflows and verification',
        'hero.scroll': 'FLIP THROUGH THE CRATE',

        'hits.title': 'The Archive',
        'hits.intro': 'Drag, scroll, use ← → keys, or jump by catalog number below. Industrial systems, open-source repos, and math films.',
        'cf.now': 'NOW PLAYING',
        'cf.play': 'Load Bilibili player',
        'cf.watch': 'Watch on Bilibili',
        'view.biz': 'Outcome',
        'view.tech': 'Implementation',
        'view.bts': 'Notes',

        'hall1.title': 'Experience',
        'hall1.intro': 'From mathematics and data science in Michigan and New York to industrial engineering in Shanghai.',
        'job1.company': 'Sinopec Hydrogen Energy (Shanghai)',
        'job1.role': 'IT Operations Engineer & Data Analyst',
        'job1.bullet1': 'Built an edge-to-cloud sensor data platform for hydrogen refueling stations, cutting anomaly response time by 80%.',
        'job1.bullet2': 'Led a joint university project on diaphragm compressor predictive maintenance, combining process-engineering features with TensorFlow time-series models.',
        'job1.bullet3': 'Adopted multi-agent development workflows in daily engineering, compressing internal tool prototyping from 2 weeks to 3 days.',
        'job1.bullet4': 'Built real-time operations dashboards for routine inspection and fault diagnosis, reducing equipment failure rates by 35%.',
        'jobf.company': 'Independent Data Analyst',
        'jobf.role': 'Data Analysis & Financial Modeling',
        'jobf.bullet1': 'Delivered market signal research, backtesting frameworks, and financial time-series analysis for startup clients.',
        'jobf.bullet2': 'Built automated data pipelines and dashboards for portfolio risk evaluation and market trend reporting.',
        'job2.company': 'Yeshiva University',
        'job2.role': 'Data Science Researcher',
        'job2.bullet1': 'Capstone: optimized a CNN speaker recognition model, improving test-set accuracy by 10%.',
        'job2.bullet2': 'Insurance risk modeling: built scikit-learn and TensorFlow classifiers, lifting accuracy from 73% to 88%.',
        'job2.bullet3': 'Analyzed COVID-19 equity market dynamics on AWS and presented interactive Tableau dashboards.',
        'job3.company': 'SUFE Overseas Exam Center',
        'job3.role': 'Proctor & IT Maintenance',
        'job3.bullet1': 'Maintained lab hardware and local networks to support stable large-scale TOEFL and GRE testing sessions.',
        'tag.pdm': 'Predictive Maintenance',
        'tag.it': 'IT Operations',
        'tag.net': 'Networking',
        'edu1.school': 'Yeshiva University',
        'edu1.degree': 'M.S. in Data Analytics and Visualization',
        'edu1.time': '2019 — 2021 · New York',
        'edu2.school': 'Calvin University',
        'edu2.degree': 'B.S. in Mathematics (Minors: Engineering, Chemistry)',
        'edu2.time': '2012 — 2017 · Michigan',

        'hall4.title': 'Bookshelf',
        'hall4.intro': 'Selected from my WeRead history — 15 books that shaped how I approach engineering and uncertainty.',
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

        'hall5.title': 'Technical Stack',
        'hall5.intro': 'Tools, languages, and foundations used regularly across production systems and side projects.',
        'inst1.purpose': 'Data & Machine Learning',
        'inst1.sub': 'DATA ANALYSIS · TIME SERIES · PREDICTIVE ML',
        'inst2.purpose': 'Industrial IoT & Embedded',
        'inst2.sub': 'EDGE TO CLOUD · FIRMWARE · LINUX',
        'inst3.purpose': 'AI Engineering & Agents',
        'inst3.sub': 'AGENTIC WORKFLOWS · AUTOMATION',
        'inst4.purpose': 'Visualization, Process & Languages',
        'inst4.sub': 'VISUALIZATION · PROCESS INTUITION · BILINGUAL',
        'tag.iotpipe': 'IoT Pipelines',
        'tag.multiagent': 'Multi-Agent',
        'tag.math': 'Math Modeling',
        'tag.chem': 'Process ChemE',
        'skillcard4.zh': 'Mandarin (native)',
        'skillcard4.en': 'English (8 yrs in US)',

        'exit.title': 'Contact & Résumé',
        'exit.intro': 'Open to roles in data engineering, AI engineering, and advanced manufacturing / semiconductor intelligence.',
        'exit.kicker': 'CLICK TO COPY EMAIL',
        'exit.docs': 'Résumé Archive',
        'exit.docs.desc': 'Bilingual PDF versions with full work history, project metrics, and education.',
        'exit.pdf.zh': '中文简历 PDF ↗',
        'exit.pdf.en': 'English Résumé ↗',
        'exit.contact': 'Elsewhere',
        'exit.contact.desc': 'Open-source repositories, field notes, and math visualization videos live here.',
        'exit.copyright': '© 2026 Zhihong Zhang · Shanghai / New York',
        'exit.top': 'BACK TO TOP ↑',
        'copy.ok': `✓ Email copied: ${EMAIL}`
    }
};

// ════════════════════════════════════════════
// 12 BESPOKE RECORD SLEEVES (Blue Note / ECM archival palettes + custom SVG art)
// ════════════════════════════════════════════
const ALBUMS = [
    {
        type: 'project', tagType: 'WORK',
        bg: '#1c2b26', fg: '#f0ede4', stroke: '#8bc2a4',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <line x1="20" y1="142" x2="264" y2="142" stroke="#8bc2a4" stroke-opacity="0.22"/>
            <polyline points="20,142 68,142 86,98 106,184 128,116 148,142 186,142 204,76 222,196 240,142 264,142" stroke="#e86548" stroke-width="1.8"/>
            <circle cx="204" cy="76" r="5" fill="#e86548"/>
        </svg>`,
        cat: { zh: '工业物联网', en: 'INDUSTRIAL IOT' },
        title: { zh: '加氢站云端预警系统', en: 'H2 Station Cloud Warning' },
        desc: {
            zh: '搭建从边缘传感器到云端的全链路数据采集、清洗与实时告警管道，配套运营监控看板。',
            en: 'End-to-end edge sensor ingestion, cleaning, and real-time alerting pipeline with live operations dashboards.'
        },
        biz: { zh: '异常检测响应时间缩短 80%，运营团队可实时追踪站点状态。', en: 'Anomaly detection response cut by 80% with live station visibility.' },
        tech: { zh: '边缘侧数据接入 → 实时上云管道 → 监控告警与可视化看板。', en: 'Edge ingestion → real-time cloud streaming → alerting & live dashboards.' },
        bts: { zh: '企业内部生产系统，未公开源码，面试可完整展开架构与排障细节。', en: 'Internal production system; full architecture available to walk through.' },
        hl: '▲ 80% response ↓', tags: ['IoT', 'Python', 'Cloud']
    },
    {
        type: 'project', tagType: 'WORK',
        bg: '#2b241d', fg: '#f3efe6', stroke: '#d9a45b',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <rect x="34" y="68" width="216" height="148" stroke="#d9a45b" stroke-opacity="0.2"/>
            <path d="M34 196 C90 192, 148 164, 206 94 L250 76" stroke="#d9a45b" stroke-width="1.8"/>
            <line x1="206" y1="68" x2="206" y2="216" stroke="#e86548" stroke-dasharray="4 4"/>
        </svg>`,
        cat: { zh: '机器学习 × 化工', en: 'ML × CHEM ENG' },
        title: { zh: '压缩机预测性维护', en: 'Compressor Predictive Maintenance' },
        desc: {
            zh: '担任技术负责人与高校联合研发，将化工工艺机理约束融入 TensorFlow 时序预测模型。',
            en: 'Technical lead on a university collaboration fusing chemical process constraints with TensorFlow time-series forecasting.'
        },
        biz: { zh: '设备故障率下降 35%，显著减少非计划停机。', en: 'Equipment failure rate reduced by 35%, cutting unplanned downtime.' },
        tech: { zh: 'TensorFlow 时序预测 + 化工机理特征工程 + 现场工况校准。', en: 'TensorFlow time-series models + domain feature engineering + field calibration.' },
        bts: { zh: '核心收益来自结合现场工艺做的特征工程与异常口径对齐。', en: 'Most gains came from domain-grounded features and clean fault definitions.' },
        hl: '▲ 35% failure ↓', tags: ['TensorFlow', 'Time Series', 'ChemE']
    },
    {
        type: 'project', tagType: 'REPO',
        bg: '#231b26', fg: '#f2eee7', stroke: '#c7a4d6',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <polygon points="142,68 208,104 208,176 142,212 76,176 76,104" stroke="#c7a4d6" stroke-width="1.4" stroke-opacity="0.75"/>
            <line x1="142" y1="68" x2="142" y2="140" stroke="#c7a4d6" stroke-opacity="0.45"/>
            <line x1="142" y1="140" x2="208" y2="176" stroke="#c7a4d6" stroke-opacity="0.45"/>
            <line x1="142" y1="140" x2="76" y2="176" stroke="#c7a4d6" stroke-opacity="0.45"/>
            <line x1="142" y1="140" x2="142" y2="212" stroke="#e86548" stroke-width="1.4"/>
        </svg>`,
        cat: { zh: '开源 · 渲染管线', en: 'OPEN SOURCE · RENDER' },
        title: { zh: 'pillow-film', en: 'pillow-film' },
        desc: {
            zh: '无浏览器、无 GPU 的纯 Python 离线成片引擎：Pillow + NumPy 逐帧绘制，含 2D 与手写多边形软件 3D 后端，直通 ffmpeg 管道出片。',
            en: 'Browser-free, GPU-free offline film renderer in pure Python: Pillow + NumPy with 2D and custom software-3D backends piped to ffmpeg.'
        },
        biz: { zh: '把长视频动画制作彻底脚本化与可复现，适合纯 CPU Linux 环境。', en: 'Scriptable, reproducible video animation pipeline for CPU-only Linux.' },
        tech: { zh: '时间轴驱动，双渲染后端；仓库内置 30 镜 / 330 秒 / 24fps 参考实现与交互分镜页。', en: 'Timeline-driven dual backends with a 30-shot, 330s @ 24fps reference film.' },
        bts: { zh: 'README 附有与 Remotion / headless Chrome 路线的详细对比。', en: 'Includes a direct comparison against Remotion and headless Chrome routes.' },
        hl: '▲ 330s @ 24fps', tags: ['Python', 'Software 3D', 'ffmpeg'],
        link: 'https://github.com/steinszzh/pillow-film'
    },
    {
        type: 'project', tagType: 'REPO',
        bg: '#38211b', fg: '#f5efe6', stroke: '#e86548',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <rect x="96" y="96" width="92" height="92" stroke="#e86548" stroke-width="1.5"/>
            <rect x="118" y="118" width="48" height="48" stroke="#f5efe6" stroke-opacity="0.35"/>
            <path d="M114 96V76 M142 96V76 M170 96V76 M114 188V208 M142 188V208 M170 188V208 M96 114H76 M96 142H76 M96 170H76 M188 114H208 M188 142H208 M188 170H208" stroke="#f5efe6" stroke-opacity="0.45" stroke-width="1.3"/>
        </svg>`,
        cat: { zh: '嵌入式 · ESP32-C3', en: 'EMBEDDED · ESP32-C3' },
        title: { zh: 'AI Passport 飞书固件', en: 'AI Passport Feishu Firmware' },
        desc: {
            zh: '为 FoloToy AI Passport 开发的独立飞书消息终端 C 固件：AP/BLUFI 配网、扫码授权、GATT 语音链路与端上图片预览。',
            en: 'Standalone Feishu messenger C firmware for FoloToy AI Passport: AP/BLUFI provisioning, QR OAuth, GATT voice, and on-device image preview.'
        },
        biz: { zh: '配网完成后可完全脱离手机和电脑独立运行。', en: 'Operates standalone after setup without requiring a phone or PC.' },
        tech: { zh: 'ESP-IDF / C 固件，实现双配网、扫码 OAuth、蓝牙语音与端上图像解码。', en: 'ESP-IDF C firmware handling dual provisioning, QR OAuth, BLE audio, and decoding.' },
        bts: { zh: '配套 Linux BLE 排坑记录整理在 hardware-tutorials 仓库。', en: 'Companion Linux BLE debugging logs live in hardware-tutorials.' },
        hl: '▲ ESP32-C3 · C', tags: ['C', 'ESP32-C3', 'BLE'],
        link: 'https://github.com/steinszzh/ai-passport-feishu'
    },
    {
        type: 'project', tagType: 'REPO',
        bg: '#1c2620', fg: '#f1eee6', stroke: '#8bc2a4',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <rect x="34" y="122" width="38" height="38" stroke="#8bc2a4" stroke-opacity="0.65"/>
            <rect x="92" y="122" width="38" height="38" stroke="#8bc2a4" stroke-opacity="0.65"/>
            <rect x="150" y="122" width="38" height="38" stroke="#8bc2a4" stroke-opacity="0.65"/>
            <rect x="208" y="122" width="38" height="38" stroke="#e86548" stroke-width="1.6"/>
            <path d="M72 141H92 M130 141H150 M188 141H208" stroke="#f1eee6" stroke-opacity="0.5"/>
        </svg>`,
        cat: { zh: '构建手册 · ANDROID', en: 'COOKBOOK · ANDROID' },
        title: { zh: 'no-gradle-apk-cookbook', en: 'no-gradle-apk-cookbook' },
        desc: {
            zh: '受限 Linux 环境下不依赖 Gradle 的可复现 APK 构建手册，完整走通 aapt2 + javac + d8 + zipalign + apksigner 链路。',
            en: 'Reproducible no-Gradle APK build cookbook for constrained Linux using aapt2, javac, d8, zipalign, and apksigner.'
        },
        biz: { zh: '在低配或受限终端环境里，不装重型 IDE 也能稳定编译签名 APK。', en: 'Build and sign Android APKs reliably on constrained Linux without heavy IDEs.' },
        tech: { zh: '纯 Shell 脚本 + Android SDK Build-Tools 命令行流水线。', en: 'Pure Shell scripts driving Android SDK Build-Tools CLI steps.' },
        bts: { zh: '完整中文实操步骤与常见报错排查，直接可照跑。', en: 'Step-by-step Chinese cookbook with troubleshooting notes.' },
        hl: '▲ No-Gradle CLI', tags: ['Shell', 'Android', 'aapt2', 'd8'],
        link: 'https://github.com/steinszzh/no-gradle-apk-cookbook'
    },
    {
        type: 'project', tagType: 'REPO',
        bg: '#1c2530', fg: '#f0ede4', stroke: '#87b2d4',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <path d="M36 96 H120 L142 118 H248" stroke="#87b2d4" stroke-opacity="0.55" stroke-width="1.4"/>
            <path d="M36 142 H248" stroke="#87b2d4" stroke-opacity="0.3"/>
            <path d="M36 188 H140 L162 166 H248" stroke="#e86548" stroke-width="1.5"/>
            <circle cx="120" cy="96" r="4" fill="#87b2d4"/>
            <circle cx="162" cy="166" r="4" fill="#e86548"/>
        </svg>`,
        cat: { zh: '硬件排坑 · LINUX', en: 'HARDWARE · LINUX' },
        title: { zh: 'hardware-tutorials', en: 'hardware-tutorials' },
        desc: {
            zh: 'Linux 蓝牙（BLE）与 USB 硬件集成的实战教程与排坑记录，按「现象 → 根因 → 诊断命令 → 解决方案」整理。',
            en: 'Linux BLE and USB hardware integration tutorials structured as symptom, root cause, diagnostic commands, and fix.'
        },
        biz: { zh: '把零散的串口、蓝牙与驱动踩坑沉淀成可检索的工程手册。', en: 'Turns scattered serial, BLE, and driver debugging into a searchable reference.' },
        tech: { zh: 'BlueZ / GATT、USB 权限与 udev 规则、Python 硬件通信脚本。', en: 'BlueZ / GATT, USB udev rules, and Python hardware integration scripts.' },
        bts: { zh: '全部来自真实硬件联调现场记录。', en: 'Written directly from hands-on hardware bring-up sessions.' },
        hl: '▲ BLE & USB Logs', tags: ['Python', 'Linux', 'BLE', 'USB'],
        link: 'https://github.com/steinszzh/hardware-tutorials'
    },
    {
        type: 'project', tagType: 'REPO',
        bg: '#1f201c', fg: '#f0ede4', stroke: '#d4b46a',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <circle cx="142" cy="142" r="64" stroke="#d4b46a" stroke-opacity="0.35"/>
            <circle cx="142" cy="78" r="8" stroke="#d4b46a" stroke-width="1.5"/>
            <circle cx="206" cy="142" r="8" stroke="#d4b46a" stroke-width="1.5"/>
            <circle cx="142" cy="206" r="8" stroke="#d4b46a" stroke-width="1.5"/>
            <circle cx="78" cy="142" r="8" stroke="#e86548" stroke-width="1.6"/>
        </svg>`,
        cat: { zh: 'AI 工程 · 框架', en: 'AI ENG · FRAMEWORK' },
        title: { zh: 'agent-orchestra', en: 'agent-orchestra' },
        desc: {
            zh: '轻量、零外部依赖的 Python 多智能体编排框架，用于把复杂工程任务拆成边界清晰的子步骤协同执行。',
            en: 'Lightweight, dependency-free multi-agent orchestration framework in Python for structured engineering workflows.'
        },
        biz: { zh: '避免重型框架绑架，用极简 Python 原语编排多步任务与验证。', en: 'Orchestrate multi-step tasks and verification without heavy framework lock-in.' },
        tech: { zh: '纯标准库 Python 实现，结构清晰、易于扩展与单元测试。', en: 'Pure standard-library Python, clean abstractions, easy to test.' },
        bts: { zh: '从日常多 Agent 开发实践里抽象出的最小内核。', en: 'Distilled from daily multi-agent engineering workflows.' },
        hl: '▲ Zero Dependencies', tags: ['Python', 'Multi-Agent'],
        link: 'https://github.com/steinszzh/agent-orchestra'
    },
    {
        type: 'project', tagType: 'REPO',
        bg: '#1d2133', fg: '#f0ede4', stroke: '#a0a8d8',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <rect x="64" y="76" width="66" height="58" stroke="#a0a8d8" stroke-opacity="0.5"/>
            <rect x="154" y="76" width="66" height="58" stroke="#e86548" stroke-width="1.5"/>
            <rect x="64" y="152" width="66" height="58" stroke="#a0a8d8" stroke-opacity="0.35"/>
            <rect x="154" y="152" width="66" height="58" stroke="#a0a8d8" stroke-opacity="0.5"/>
        </svg>`,
        cat: { zh: '开源 · 技能集', en: 'OPEN SOURCE · SKILLS' },
        title: { zh: 'hermes-skills', en: 'hermes-skills' },
        desc: {
            zh: '日常沉淀的 Hermes Agent 技能集：A 股筛选器、Fast-DetectGPT 本地文本检测、会话分析与技能迁移工具。',
            en: 'Curated Hermes Agent skills: A-share stock screener, local Fast-DetectGPT detection, session analytics, and skill portability.'
        },
        biz: { zh: '把高频数据分析与本地检测脚本封装成可直接复用的 Agent 技能。', en: 'Packages recurring analysis and local detection scripts into reusable agent skills.' },
        tech: { zh: 'Python 模块化技能结构，支持本地离线检测与跨环境迁移。', en: 'Modular Python skill layout with local inference and portability utilities.' },
        bts: { zh: '配合个人工作流持续更新。', en: 'Continuously maintained alongside daily workflows.' },
        hl: '▲ Curated Skills', tags: ['Python', 'Agent Skills', 'Analytics'],
        link: 'https://github.com/steinszzh/hermes-skills'
    },
    {
        type: 'video', tagType: 'FILM', bvid: 'BV13a1FznEFw', dur: "10'28\"",
        bg: '#172230', fg: '#f0ede4', stroke: '#87b2d4',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <ellipse cx="142" cy="142" rx="108" ry="48" stroke="#87b2d4" stroke-opacity="0.3"/>
            <ellipse cx="142" cy="142" rx="72" ry="30" stroke="#87b2d4" stroke-opacity="0.45"/>
            <ellipse cx="142" cy="142" rx="36" ry="15" stroke="#87b2d4" stroke-opacity="0.65"/>
            <polyline points="54,114 114,164 130,126 142,142" stroke="#e86548" stroke-width="1.8"/>
        </svg>`,
        cat: { zh: '数学可视化', en: 'MATH VISUALIZED' },
        title: { zh: '梯度下降的几何', en: 'The Geometry of Gradient Descent' },
        desc: {
            zh: '为什么沿着“最陡”的方向走反而最慢？从等高线与曲率直觉拆解梯度下降的常见陷阱。',
            en: 'Why does the steepest step often converge slowest? Unpacking gradient descent through contours and curvature.'
        }
    },
    {
        type: 'video', tagType: 'FILM', bvid: 'BV16U1EzHEEM', dur: "10'46\"",
        bg: '#311b20', fg: '#f2eee7', stroke: '#e86548',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <circle cx="142" cy="142" r="68" stroke="#f2eee7" stroke-opacity="0.25"/>
            <polygon points="142,74 207,121 182,197 102,197 77,121" stroke="#e86548" stroke-width="1.5"/>
            <circle cx="142" cy="74" r="3.5" fill="#e86548"/>
            <circle cx="207" cy="121" r="3.5" fill="#e86548"/>
            <circle cx="182" cy="197" r="3.5" fill="#e86548"/>
            <circle cx="102" cy="197" r="3.5" fill="#e86548"/>
            <circle cx="77" cy="121" r="3.5" fill="#e86548"/>
        </svg>`,
        cat: { zh: '数学 × 音乐节奏', en: 'MATH × RHYTHM' },
        title: { zh: '两千年前的算法写鼓点', en: 'A 2,000-Year-Old Drum Machine' },
        desc: {
            zh: '从《几何原本》的辗转相除法到 Bjorklund 算法，再到古巴、巴西与西非的经典鼓点结构。',
            en: 'From Euclid’s algorithm to Bjorklund and the traditional rhythms of Cuba, Brazil, and West Africa.'
        }
    },
    {
        type: 'video', tagType: 'FILM', bvid: 'BV1mayyzNE3K', dur: "07'42\"",
        bg: '#162728', fg: '#f0ede4', stroke: '#8bc2a4',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <line x1="42" y1="192" x2="242" y2="192" stroke="#f0ede4" stroke-opacity="0.25"/>
            <path d="M42 96 C96 98, 148 128, 242 180" stroke="#e86548" stroke-width="1.8"/>
            <rect x="64" y="160" width="14" height="32" stroke="#8bc2a4" stroke-opacity="0.45"/>
            <rect x="90" y="144" width="14" height="48" stroke="#8bc2a4" stroke-opacity="0.45"/>
            <rect x="116" y="128" width="14" height="64" stroke="#8bc2a4" stroke-opacity="0.45"/>
        </svg>`,
        cat: { zh: 'AI 原理', en: 'LLM · CONTEXT' },
        title: { zh: '为什么聊得越久，AI 越变笨？', en: 'Why AI Gets Dumber as You Chat' },
        desc: {
            zh: '用简单的数学直觉看懂注意力稀释、KV Cache 与长对话里的上下文退化问题。',
            en: 'A mathematical look at attention dilution, KV Cache, and why long conversations degrade model performance.'
        }
    },
    {
        type: 'video', tagType: 'FILM', bvid: 'BV1jMyhz5Eph', dur: "08'18\"",
        bg: '#2b2518', fg: '#f2eee7', stroke: '#d9b462',
        svg: `<svg class="cf-svg" viewBox="0 0 284 284" fill="none">
            <line x1="28" y1="142" x2="256" y2="142" stroke="#f2eee7" stroke-opacity="0.2"/>
            <path d="M28 142 Q85 84, 142 142 T256 142" stroke="#d9b462" stroke-opacity="0.6" stroke-width="1.4"/>
            <path d="M28 142 Q56 102, 85 142 T142 142 T199 142 T256 142" stroke="#e86548" stroke-width="1.5"/>
        </svg>`,
        cat: { zh: '数学 × 乐理', en: 'MATH × THEORY' },
        title: { zh: '乐理和数学的关系', en: 'The Math Inside Music Theory' },
        desc: {
            zh: '从泛音列、纯律到十二平均律，用可视化动画看清音程背后的整数比与对数关系。',
            en: 'Harmonic series, just intonation, and 12-tone equal temperament visualized through ratios and logarithms.'
        }
    }
];

// ════════════════════════════════════════════
// 15 CLOTHBOUND BOOKS DATA (Preserving genuine WeRead highlights & notes)
// ════════════════════════════════════════════
const BOOKS = [
    { id: 1, group: 'taleb', author: 'Nassim N. Taleb', thickness: 56, bg: '#2c221e', status: 'finished', quoteType: 'myhighlight', quoteZh: '「我的诀窍是，你可以厌倦读一本特定的书，但不要厌倦阅读的行为。这样，你所阅读并消化的知识才能快速增长，随后你就会毫不费力地发现，书中自有黄金屋……」', quoteEn: '"My trick is that you can get bored with a specific book, never with the act of reading. That way what you read and digest grows fast."', noteKey: 'book1.note' },
    { id: 2, group: 'taleb', author: 'Nassim N. Taleb', thickness: 48, bg: '#1e2024', status: 'finished', quoteType: 'famousquote', quoteKey: 'book2.quote' },
    { id: 3, group: 'taleb', author: 'Nassim N. Taleb', thickness: 44, bg: '#262b26', status: 'finished', quoteType: 'famousquote', quoteKey: 'book3.quote' },
    { id: 4, group: 'taleb', author: 'Nassim N. Taleb', thickness: 42, bg: '#35221b', status: 'finished', quoteType: 'myhighlight', quoteZh: '「小偷不会光顾穷人，毒酒总是放在金杯而不是普通杯子里——因为放在金杯里更容易让人喝下去。把事情搞复杂，就能轻易地骗到富人的钱。」', quoteEn: '"Thieves never visit the poor, and poison is served in a golden cup rather than an ordinary one — complexity makes it easier to fool the rich."' },
    { id: 5, group: 'taleb', author: 'Nassim N. Taleb', thickness: 36, bg: '#241d29', status: 'finished', quoteType: 'myhighlight', quoteZh: '「很少有人会意识到，我们宁可用药物改变孩子的大脑，好让他们跟上学校课程，也不愿调整课程安排来配合孩子的天性。」', quoteEn: '"Few realize we would rather medicate children to fit a school curriculum than adjust the curriculum to fit the child."' },
    { id: 6, group: 'feynman', author: 'Richard P. Feynman', thickness: 44, bg: '#1f2b36', status: 'finished', quoteType: 'famousquote', quoteKey: 'book6.quote' },
    { id: 7, group: 'feynman', author: 'Richard P. Feynman', thickness: 40, bg: '#29333d', status: 'finished', quoteType: null },
    { id: 8, group: 'kk', author: 'Kevin Kelly', thickness: 64, bg: '#1f2b22', status: 'finished', quoteType: 'famousquote', quoteKey: 'book8.quote' },
    { id: 9, group: 'kk', author: 'Kevin Kelly', thickness: 46, bg: '#2c291f', status: 'finished', quoteType: 'famousquote', quoteKey: 'book9.quote' },
    { id: 10, group: 'kk', author: 'Kevin Kelly', thickness: 50, bg: '#2b241d', status: 'reading', quoteType: null },
    { id: 11, group: 'sys', author: 'Marvin Minsky', thickness: 52, bg: '#201e2b', status: 'finished', quoteType: 'coreidea', quoteKey: 'book11.quote' },
    { id: 12, group: 'sys', author: 'Donella H. Meadows', thickness: 42, bg: '#1d2d2a', status: 'finished', quoteType: 'coreidea', quoteKey: 'book12.quote' },
    { id: 13, group: 'sys', author: 'Melanie Mitchell', thickness: 46, bg: '#242934', status: 'finished', quoteType: 'coreidea', quoteKey: 'book13.quote' },
    { id: 14, group: 'sys', author: 'Paul Graham', thickness: 40, bg: '#302220', status: 'finished', quoteType: 'famousquote', quoteKey: 'book14.quote' },
    { id: 15, group: 'sys', author: 'Nate Silver', thickness: 58, bg: '#1e262c', status: 'finished', quoteType: 'famousquote', quoteKey: 'book15.quote' }
];

let activeBookId = 1;
let activeShelfFilter = 'all';

// ════════════════════════════════════════════
// State, Audio & Turntable Setup
// ════════════════════════════════════════════
let currentLang = localStorage.getItem('site-lang') || localStorage.getItem('gh-lang') || 'zh';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let beatState = { step: 0, hit: false };

const sonic = new SonicEngine((step, hit) => {
    beatState = { step, hit };
});

function t(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || key;
}

function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = currentLang;
    document.title = currentLang === 'zh' ? '志鸿精选集 · ZHANG ZHIHONG' : 'ZHANG ZHIHONG · Selected Works';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = i18n[currentLang][key];
        if (val !== undefined && el.innerHTML !== val) {
            el.innerHTML = val;
        }
    });

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
        langBtn.setAttribute('aria-label', currentLang === 'zh' ? 'EN — Switch to English' : '中文 — 切换为中文');
    }

    const pdfBtn = document.getElementById('pdfBtn');
    if (pdfBtn) pdfBtn.href = currentLang === 'zh' ? './resume_zh.pdf' : './resume_en.pdf';

    localStorage.setItem('site-lang', currentLang);
    renderCoverflow();
    renderIndex();
    renderDetail();
    renderBookshelf();
    renderBookSpread();
}

document.getElementById('langToggle').addEventListener('click', () => {
    applyLang(currentLang === 'zh' ? 'en' : 'zh');
});

// ════════════════════════════════════════════
// Theme (Light / Dark Listening Room)
// ════════════════════════════════════════════
const SUN_PATH = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
const MOON_PATH = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';

function setTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.innerHTML = resolved === 'dark' ? SUN_PATH : MOON_PATH;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = resolved === 'dark' ? '#0d0d0b' : '#f3efe6';
    localStorage.setItem('site-theme', resolved);
    if (typeof ensureGlobalLoop === 'function') ensureGlobalLoop();
}

document.getElementById('themeToggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    setTheme(cur === 'dark' ? 'light' : 'dark');
});

// ════════════════════════════════════════════
// WebGL Turntable + Tonearm + Top-Nav Oscilloscope
// ════════════════════════════════════════════
const navScopeBtn = document.getElementById('navScopeBtn');
const navScopeCanvas = document.getElementById('navScope');

const turntable = new VinylTurntable({
    wrap: document.getElementById('heroVinyl'),
    canvas: document.getElementById('vinylCanvas'),
    tonearm: document.getElementById('tonearm'),
    headshell: document.getElementById('tonearmHeadshell'),
    labelEl: document.getElementById('vinylLabel'),
    catEl: document.getElementById('vinylCat'),
    spinStateEl: document.getElementById('spinState'),
    strobeEl: document.getElementById('strobeDot'),
    totalTracks: ALBUMS.length,
    onNeedleDrop: (idx) => {
        sonic.dropNeedle(idx);
        navScopeBtn?.classList.add('playing');
        ensureGlobalLoop();
    },
    onNeedleLift: () => {
        sonic.liftNeedle();
        navScopeBtn?.classList.remove('playing');
    },
    onScrubTrack: (idx) => {
        if (idx !== cfIndex) setIndex(idx);
        sonic.setTrack(idx);
    }
});

document.getElementById('vinylPlatter')?.addEventListener('click', () => turntable.toggle());
document.getElementById('cueBtn')?.addEventListener('click', () => turntable.toggle());
navScopeBtn?.addEventListener('click', () => turntable.toggle());
document.getElementById('tonearm')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        turntable.toggle();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setIndex(cfIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setIndex(cfIndex - 1);
    }
});

// ════════════════════════════════════════════
// 3D COVER FLOW 2.0 (Spring ODE + Sleeve-to-Platter + Live Generative Covers)
// ════════════════════════════════════════════
const stage = document.getElementById('cfStage');
const detail = document.getElementById('cfDetail');
const indexBar = document.getElementById('cfIndex');
let cfIndex = 0;
let cfPos = 0;
let cfVel = 0;
let cfTarget = 0;
let cfDragOffset = 0;
let cfSpringRaf = null;
let cfLabCleanup = null;
let coverPointer = { x: 0, y: 0 };
let hitsVisible = false;
let coversReady = false;
let heroVisible = true;
let cachedSpacing = window.innerWidth < 900 ? 132 : 188;
const SPACING = () => cachedSpacing;
window.addEventListener('resize', () => {
    cachedSpacing = window.innerWidth < 900 ? 132 : 188;
}, { passive: true });

function ensureCoverflowArt() {
    if (!stage) return;
    coversReady = true;
    const items = stage.children;
    for (let i = 0; i < items.length; i++) {
        const canvas = items[i].querySelector('.cf-canvas');
        if (canvas && !canvas.dataset.drawn) {
            drawGenerativeCover(canvas, i, i * 0.9, coverPointer, beatState);
            canvas.dataset.drawn = '1';
        }
    }
    const labHost = detail?.querySelector('#cfLab');
    if (labHost && !cfLabCleanup) {
        cfLabCleanup = mountMicroLab(labHost, cfIndex, currentLang, sonic);
    }
}

function renderCoverflow() {
    stage.innerHTML = '';
    ALBUMS.forEach((a, i) => {
        const el = document.createElement('div');
        el.className = 'cf-item';
        el.dataset.idx = i;
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', a.title[currentLang]);
        const num = String(i + 1).padStart(2, '0');
        el.innerHTML = `
            <div class="cf-platter" aria-hidden="true">
                <div class="cf-platter-inner">
                    <div class="cf-platter-label" style="background:${a.stroke}">
                        <span>ZH-${num}</span>
                    </div>
                </div>
            </div>
            <div class="cf-cover" style="background:${a.bg};color:${a.fg}">
                <canvas class="cf-canvas" width="420" height="420"></canvas>
                <div class="cf-head-row">
                    <span class="cf-cat">${a.cat[currentLang]}</span>
                    <span class="cf-num-sm">${num}</span>
                </div>
                <span class="cf-title">${a.title[currentLang]}</span>
                <span class="cf-foot"><span>ZH-${num}</span><span class="cf-type">${a.tagType}</span></span>
            </div>`;
        if (coversReady) {
            const canvas = el.querySelector('.cf-canvas');
            drawGenerativeCover(canvas, i, i * 0.9, coverPointer, beatState);
            if (canvas) canvas.dataset.drawn = '1';
        }

        el.addEventListener('click', () => {
            if (suppressClick) return;
            if (i !== cfIndex) setIndex(i);
        });
        el.addEventListener('keydown', e => {
            if ((e.key === 'Enter' || e.key === ' ') && i !== cfIndex) {
                e.preventDefault();
                setIndex(i);
            }
        });
        stage.appendChild(el);
    });
    layoutAt(cfPos);
}

function renderIndex() {
    if (!indexBar) return;
    indexBar.innerHTML = ALBUMS.map((a, i) => {
        const num = String(i + 1).padStart(2, '0');
        const active = i === cfIndex ? ' active' : '';
        return `<button class="cf-dot${active}" type="button" data-idx="${i}" title="${a.title[currentLang]}">${num}</button>`;
    }).join('');
    indexBar.querySelectorAll('.cf-dot').forEach(btn => {
        btn.addEventListener('click', () => setIndex(Number(btn.dataset.idx)));
    });
}

function layoutAt(pos) {
    const items = stage.children;
    const spacing = SPACING();
    for (let i = 0; i < items.length; i++) {
        const off = i - pos;
        const abs = Math.abs(off);
        const el = items[i];
        if (abs > 3.1) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            continue;
        }
        el.style.pointerEvents = 'auto';
        el.style.opacity = String(Math.max(0, 1 - abs * 0.24));
        el.style.zIndex = String(Math.round(20 - abs * 2));
        el.classList.toggle('center', abs < 0.18 && dragStartX === null);
        const rot = -56 * Math.max(-1, Math.min(1, off));
        const x = off * spacing;
        const z = abs <= 1 ? 60 - 170 * abs : -110 * abs;
        const scale = Math.max(0.86, 1.05 - 0.15 * Math.min(abs, 1));
        el.style.transform = `translateX(${x.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateY(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    }
}

function syncHud() {
    document.getElementById('cfNowTitle').textContent = ALBUMS[cfIndex].title[currentLang];
    document.getElementById('cfCurrent').textContent = String(cfIndex + 1).padStart(2, '0');
    document.getElementById('cfTotal').textContent = String(ALBUMS.length).padStart(2, '0');
    document.getElementById('cfProgress').style.transform = `scaleX(${(cfIndex + 1) / ALBUMS.length})`;
    document.getElementById('cfPrev').disabled = cfIndex === 0;
    document.getElementById('cfNext').disabled = cfIndex === ALBUMS.length - 1;

    if (indexBar) {
        indexBar.querySelectorAll('.cf-dot').forEach((btn, i) => {
            btn.classList.toggle('active', i === cfIndex);
        });
    }
}

function startSpringLoop() {
    if (cfSpringRaf) return;
    let last = performance.now();
    const step = (now) => {
        const dt = Math.min(0.04, Math.max(0.001, (now - last) / 1000));
        last = now;
        if (dragStartX === null) {
            if (reducedMotion) {
                cfPos = cfTarget;
                cfVel = 0;
            } else {
                const force = (cfTarget - cfPos) * 145 - cfVel * 19;
                cfVel += force * dt;
                cfPos += cfVel * dt;
            }
            layoutAt(cfPos);
            if (Math.abs(cfTarget - cfPos) < 0.002 && Math.abs(cfVel) < 0.005) {
                cfPos = cfTarget;
                cfVel = 0;
                layoutAt(cfPos);
                cfSpringRaf = null;
                return;
            }
        } else {
            layoutAt(cfTarget - cfDragOffset);
        }
        cfSpringRaf = requestAnimationFrame(step);
    };
    cfSpringRaf = requestAnimationFrame(step);
}

function setIndex(i) {
    ensureCoverflowArt();
    cfIndex = Math.max(0, Math.min(ALBUMS.length - 1, i));
    cfTarget = cfIndex;
    syncHud();
    renderDetail();
    turntable.setTrack(cfIndex);
    sonic.setTrack(cfIndex);
    startSpringLoop();
}

function renderDetail() {
    if (cfLabCleanup) {
        cfLabCleanup();
        cfLabCleanup = null;
    }
    const a = ALBUMS[cfIndex];
    const L = currentLang;
    const num = String(cfIndex + 1).padStart(2, '0');
    const head = `<div class="cf-panel-head"><span class="cf-panel-id">CAT. ZH-${num} · ${a.cat[L]}</span></div><h3>${a.title[L]}</h3>`;
    let inner = '';

    if (a.type === 'project') {
        inner = `${head}<p class="cf-desc">${a.desc[L]}</p>
        <div class="cf-views">
            <div><b>${t('view.biz')}</b><p>${a.biz[L]}</p></div>
            <div><b>${t('view.tech')}</b><p>${a.tech[L]}</p></div>
            <div><b>${t('view.bts')}</b><p>${a.bts[L]}</p></div>
        </div>
        ${hasMicroLab(cfIndex) ? '<div class="cf-lab" id="cfLab"></div>' : ''}
        <div class="cf-meta">
            <span class="cf-hl">${a.hl}</span>
            ${a.tags.map(x => `<span class="tag">${x}</span>`).join('')}
            ${a.link ? `<a class="cf-btn" href="${a.link}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        </div>`;
    } else if (a.type === 'video') {
        inner = `${head}<p class="cf-desc">${a.desc[L]}</p>
        <div class="cf-video-box" data-bvid="${a.bvid}">
            <button class="video-cover" type="button" aria-label="${a.title[L]}">
                <span class="video-play-circle">▶</span>
                <span class="video-meta-label">${t('cf.play')} · ${a.dur} · BILIBILI</span>
            </button>
        </div>
        ${hasMicroLab(cfIndex) ? '<div class="cf-lab" id="cfLab"></div>' : ''}
        <div class="cf-actions">
            <a class="cf-btn" href="https://www.bilibili.com/video/${a.bvid}" target="_blank" rel="noopener">${t('cf.watch')} ↗</a>
        </div>`;
    }

    detail.innerHTML = `<div class="cf-panel">${inner}</div>`;

    const labHost = detail.querySelector('#cfLab');
    if (labHost && coversReady) {
        cfLabCleanup = mountMicroLab(labHost, cfIndex, currentLang, sonic);
    }

    const vbox = detail.querySelector('.cf-video-box');
    if (vbox) {
        vbox.addEventListener('click', () => {
            if (vbox.dataset.loaded) return;
            vbox.dataset.loaded = '1';
            vbox.innerHTML = `<iframe src="https://player.bilibili.com/player.html?bvid=${vbox.dataset.bvid}&autoplay=1" scrolling="no" allowfullscreen></iframe>`;
        });
    }
}

// Cover Flow Controls: arrows, keyboard, wheel, pointer drag with inertia
document.getElementById('cfPrev').addEventListener('click', () => setIndex(cfIndex - 1));
document.getElementById('cfNext').addEventListener('click', () => setIndex(cfIndex + 1));

document.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const rect = document.getElementById('hits').getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.65 || rect.bottom < window.innerHeight * 0.35) return;
    e.preventDefault();
    setIndex(cfIndex + (e.key === 'ArrowRight' ? 1 : -1));
});

let wheelAccum = 0, wheelLastT = 0;
stage.addEventListener('wheel', e => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 6) return;
    e.preventDefault();
    const now = performance.now();
    if (now - wheelLastT > 160) wheelAccum = 0;
    wheelLastT = now;
    wheelAccum += delta;
    if (Math.abs(wheelAccum) > 48) {
        setIndex(cfIndex + (wheelAccum > 0 ? 1 : -1));
        wheelAccum = 0;
    }
}, { passive: false });

let dragStartX = null, dragDX = 0, vel = 0, lastX = 0, lastT = 0, suppressClick = false;
stage.addEventListener('pointerdown', e => {
    dragStartX = e.clientX;
    dragDX = 0;
    cfDragOffset = 0;
    vel = 0;
    lastX = e.clientX;
    lastT = performance.now();
    try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    stage.classList.add('dragging');
});
stage.addEventListener('pointermove', e => {
    const rect = stage.getBoundingClientRect();
    coverPointer = {
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1
    };
    if (dragStartX === null) return;
    dragDX = e.clientX - dragStartX;
    const now = performance.now();
    vel = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX;
    lastT = now;
    cfDragOffset = dragDX / SPACING();
    cfPos = cfTarget - cfDragOffset;
    layoutAt(cfPos);
});
function endDrag() {
    if (dragStartX === null) return;
    stage.classList.remove('dragging');
    let target = cfIndex - Math.round(dragDX / SPACING());
    const v = (performance.now() - lastT > 100) ? 0 : vel;
    if (target === cfIndex && Math.abs(v) > 0.3) target = cfIndex + (v < 0 ? 1 : -1);
    if (Math.abs(dragDX) > 8) {
        suppressClick = true;
        setTimeout(() => { suppressClick = false; }, 80);
    }
    dragStartX = null;
    cfDragOffset = 0;
    setIndex(target);
}
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

// ════════════════════════════════════════════
// Proportional Clothbound Bookshelf + Open-Spread Marginalia
// ════════════════════════════════════════════
const shelfPlank = document.getElementById('shelfPlank');
const bookSpread = document.getElementById('bookSpread');
const shelfFilters = document.getElementById('shelfFilters');

function renderBookshelf() {
    if (!shelfPlank) return;
    shelfPlank.innerHTML = BOOKS.map(b => {
        const num = String(b.id).padStart(2, '0');
        const dimmed = activeShelfFilter !== 'all' && b.group !== activeShelfFilter ? ' dimmed' : '';
        const active = b.id === activeBookId ? ' active' : '';
        const title = t(`book${b.id}.title`);
        const readingCls = b.status === 'reading' ? ' reading' : '';
        return `<button class="book-spine${active}${dimmed}" type="button" data-book-id="${b.id}" style="width:${b.thickness}px;background-color:${b.bg}" role="tab" aria-selected="${b.id === activeBookId}">
            <span class="spine-idx">${num}</span>
            <span class="spine-title">${title}</span>
            <span class="spine-dot${readingCls}" aria-hidden="true"></span>
        </button>`;
    }).join('');

    shelfPlank.querySelectorAll('.book-spine').forEach(btn => {
        btn.addEventListener('click', () => {
            activeBookId = Number(btn.dataset.bookId);
            renderBookshelf();
            renderBookSpread();
        });
    });
}

function renderBookSpread() {
    if (!bookSpread) return;
    const b = BOOKS.find(x => x.id === activeBookId) || BOOKS[0];
    const num = String(b.id).padStart(2, '0');
    const title = t(`book${b.id}.title`);
    const statusLabel = t(b.status === 'reading' ? 'shelf.reading' : 'shelf.finished');
    const badgeCls = b.status === 'reading' ? 'book-badge book-badge-reading' : 'book-badge';

    let quoteText = '';
    if (b.quoteKey) quoteText = t(b.quoteKey);
    else if (b.quoteZh) quoteText = currentLang === 'en' ? b.quoteEn : b.quoteZh;

    const quoteSection = b.quoteType && quoteText
        ? `<p class="book-label">${t(`shelf.${b.quoteType}`)}</p><blockquote class="book-quote">${quoteText}</blockquote>`
        : '';

    const noteSection = b.noteKey
        ? `<p class="book-label">${t('shelf.mynote')}</p><div class="book-note-wrap"><span class="cinnabar-seal">${currentLang === 'zh' ? '读批' : 'NOTE'}</span><p class="book-note">${t(b.noteKey)}</p></div>`
        : '';

    const whyText = t(`book${b.id}.why`);
    const groupTitle = `${t(`shelf.a_${b.group}`)} · ${t(`shelf.g_${b.group}`)}`;

    bookSpread.innerHTML = `
        <div class="spread-page spread-left">
            <div class="spread-meta">
                <span class="book-idx">${num} · ${groupTitle}</span>
                <span class="${badgeCls}">${statusLabel}</span>
            </div>
            <h3 class="spread-title">${title}</h3>
            <p class="spread-author">${b.author}</p>
            ${quoteSection}
        </div>
        <div class="spread-page spread-right">
            ${noteSection}
            <p class="book-label">${t('shelf.note_ext')}</p>
            <p class="book-why">${whyText}</p>
        </div>
    `;
}

shelfFilters?.querySelectorAll('.shelf-filter').forEach(btn => {
    btn.addEventListener('click', () => {
        activeShelfFilter = btn.dataset.filter || 'all';
        shelfFilters.querySelectorAll('.shelf-filter').forEach(x => x.classList.toggle('active', x === btn));
        if (activeShelfFilter !== 'all') {
            const cur = BOOKS.find(b => b.id === activeBookId);
            if (!cur || cur.group !== activeShelfFilter) {
                const firstMatch = BOOKS.find(b => b.group === activeShelfFilter);
                if (firstMatch) activeBookId = firstMatch.id;
            }
        }
        renderBookshelf();
        renderBookSpread();
    });
});

// ════════════════════════════════════════════
// Global Viewport-Aware Render Loop (0% Idle GPU)
// ════════════════════════════════════════════
const topSec = document.getElementById('top');
const hitsSec = document.getElementById('hits');

const visObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.target === topSec) {
            heroVisible = entry.isIntersecting;
            turntable.setVisible(heroVisible && document.visibilityState === 'visible');
        } else if (entry.target === hitsSec) {
            hitsVisible = entry.isIntersecting;
            if (hitsVisible) {
                ensureCoverflowArt();
                ensureGlobalLoop();
            }
        }
    });
}, { threshold: 0.05 });

if (topSec) visObserver.observe(topSec);
if (hitsSec) {
    visObserver.observe(hitsSec);
    const hitsNearObserver = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) {
            ensureCoverflowArt();
            hitsNearObserver.disconnect();
        }
    }, { rootMargin: '450px 0px' });
    hitsNearObserver.observe(hitsSec);
}

document.addEventListener('visibilitychange', () => {
    const visible = document.visibilityState === 'visible';
    turntable.setVisible(visible && heroVisible);
    if (!visible && sonic.isPlaying) {
        turntable.liftNeedle();
    } else if (visible) {
        ensureGlobalLoop();
    }
});

let scopeTheme = null, scopeAccent = '#d4472a', scopeIdleDrawn = false;
let globalLoopRaf = null;
function ensureGlobalLoop() {
    if (!globalLoopRaf && document.visibilityState === 'visible') {
        globalLoopRaf = requestAnimationFrame(globalLoop);
    }
}
function globalLoop(now) {
    globalLoopRaf = null;
    if (document.visibilityState !== 'visible') return;

    const live = sonic.isPlaying || sonic.ctx?.state === 'running';
    const themeNow = document.documentElement.getAttribute('data-theme');
    if (themeNow !== scopeTheme) {
        scopeTheme = themeNow;
        scopeAccent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#d4472a';
        scopeIdleDrawn = false;
    }
    if (live || !scopeIdleDrawn) {
        sonic.drawScope(navScopeCanvas, scopeAccent);
        scopeIdleDrawn = !live;
    }

    // Animate centered Cover Flow generative cover only when #hits is in viewport
    if (hitsVisible && !reducedMotion) {
        const centerEl = stage.children[cfIndex];
        const canvas = centerEl?.querySelector('.cf-canvas');
        if (canvas) {
            drawGenerativeCover(canvas, cfIndex, now / 1000, coverPointer, beatState);
            canvas.dataset.drawn = '1';
        }
    }

    if (live || (hitsVisible && !reducedMotion)) {
        globalLoopRaf = requestAnimationFrame(globalLoop);
    }
}

// ════════════════════════════════════════════
// Scroll Reveal & Active Nav Spy
// ════════════════════════════════════════════
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-18% 0px -68% 0px' });
document.querySelectorAll('main section[id], footer[id]').forEach(sec => navObserver.observe(sec));

// ════════════════════════════════════════════
// CTA Copy Email
// ════════════════════════════════════════════
const ctaBtn = document.getElementById('ctaCopy');
const ctaToast = document.getElementById('ctaToast');
let toastTimer = null;
if (ctaBtn && ctaToast) {
    ctaBtn.addEventListener('click', async () => {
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
        ctaToast.textContent = ok ? t('copy.ok') : EMAIL;
        ctaToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => ctaToast.classList.remove('show'), 2600);
    });
}

// ════════════════════════════════════════════
// Init
// ════════════════════════════════════════════
const savedTheme = localStorage.getItem('site-theme')
    || (localStorage.getItem('gh-theme') === 'closed' ? 'dark' : 'light');
setTheme(savedTheme);
applyLang(currentLang);
syncHud();
turntable.start();
ensureGlobalLoop();
