---
title: AI 短剧工具怎么选？我体验了 GitHub 开源项目
published: 2026-12-14
description: 去年以来，AI 短剧、AI 漫剧成了内容创业的热门赛道。但很多人卡在同一个地方：工具太多，不知道怎么选。
image: /assets/images/avatar.avif
tags:
  - clippings
  - AI短剧
  - AI视频
category: AI短剧
lang: zh-CN
draft: false
pinned: false
comment: true
created: 2026-12-14
---
# AI 影视短剧 / 漫剧开源工具

按场景分类整理

> 说明：Star 数、协议标注来自公开收录数据（截至 2026 年底），会随时间变化；动手前请以仓库最新 LICENSE 与最近 commit 为准。

---

## 一、小说 / 文案，一键变短剧

**需求特征**：有文本源（小说、剧本、故事大纲），没有视频制作团队，希望从剧本到成片尽量自动化。这是需求最大的一类。

### ① Toonflow（小说转短剧标杆）
- 定位：免费开源、可本地部署的 AI 短剧 / 漫剧 / 视频创作工具。
- 亮点：剧本、角色三视图、场景、分镜、视频片段全部放在**一张无限画布**上，用连线和 @引用串联；换掉一个角色，引用它的镜头再生成时自动用新形象；内置 3D 白模预演、拉片分析、补帧高清等。
- 适合：纯新手跑通流程；也适合需要多租户、按用量计费的团队。
- GitHub: https://github.com/HBAI-Ltd/Toonflow-app ｜ 协议：MIT（可商用）

### ② waoowaoo（短剧 / 漫画视频双栖）
- 定位：文本→分镜→角色→成片，偏“短剧 + 漫画视频”双形态。
- 亮点：内置多 Provider 网关（火山豆包、Google Veo、Vidu、百炼、fal），支持 BYOK 自带 Key；Next.js 15 + Redis 队列 + MinIO/S3，Docker 一键部署。
- 适合：内容源既有小说也有漫画脚本的“小说党”。
- GitHub: https://github.com/waooAI/waoowaoo ｜ 协议：Elastic-2.0（商用前读原文）

### ③ ViMax（长篇小说 / 连续剧向）
- 定位：Agentic 视频生成，内置的 **Novel2Video** 模块专为长篇小说设计。
- 亮点：把“导演、编剧、制片、视频生成”拆成独立模块，先做故事与分镜规划，再把角色参考、关键帧带入后续镜头，减少多镜头间“换脸/换装”。
- 适合：做长篇连续剧集、愿意花时间调教的人；上手门槛相对高。
- GitHub: https://github.com/HKUDS/ViMax ｜ 协议：MIT

### ④ ArcReel（小说→资产→分镜→剪映草稿）
- 定位：小说/剧本 → 角色/场景/道具资产 → 分镜 → 视频 → **剪映草稿**。
- 亮点：支持跨镜头一致性、多供应商、费用追踪；自部署。
- 适合：想把成片直接导进剪映做二次加工的人。
- GitHub: https://github.com/ArcReel/ArcReel ｜ 协议：AGPL-3.0（有传染性，商用读条款）

### ⑤ LumenX / lumenx（阿里开源，动态漫剧向）
- 定位：小说文本 → 剧本分析 → 角色定制 → 分镜 → **动态漫剧视频**。
- 适合：想做“动态漫”（偏静态画面+运镜+配音）而非真人级短剧的人。
- GitHub: 搜索 `lumenx` 阿里开源仓库 ｜ 协议：MIT

### ⑥ FlintStudio（小说转动态漫剧，接口自由）
- 定位：小说/剧本 → 分场 → 分镜 → 图片 → 配音 → 视频合成，FFmpeg 成片。
- 亮点：接口配置自由，可接商业 API 也可接自建模型端点；适合以静态画面+配音+镜头运动为主的动态漫剧。
- 适合：追求自动化、想自由选模型服务的用户。
- GitHub: https://github.com/yuebuluo168/FlintStudio

**📌 这一类怎么选**
- 纯新手先跑通流程 → **Toonflow**
- 有漫画/双形态需求 → **waoowaoo**
- 长篇连续剧、愿意调教 → **ViMax**
- 想要剪映草稿二次编辑 → **ArcReel**
- 做“动态漫”为主 → **LumenX / FlintStudio**

---

## 二、“生产流水线”，追求量产效率

**需求特征**：没有内容源或不想准备原文，希望 AI 从选题/剧本开始全权负责，强调批量、一致性和产能。

### ⑦ huobao-drama 火宝短剧（全自动、零输入）
- 定位：短剧自动化生产平台，剧本生成→角色设计→分镜→视频合成一条龙。
- 亮点：剧本这环也由 AI 生成（可把小说粘贴进去“AI 改写”按集拆分）；资产提取自动去重；角色参考图注入提示词保一致性；FFmpeg 拼字幕导出。
- 适合：没有内容源、想让 AI 从选题开始全权负责的人。
- GitHub: https://github.com/chatfire-AI/huobao-drama ｜ 协议：CC BY-NC-SA（**含 NC 禁商用条款，商用必须读原文**）

### ⑧ 魔因漫创 moyin-creator（生产级、Seedance 2.0）
- 定位：主打“生产级”，明确支持 **Seedance 2.0**，剧本到成片全流程批量化。
- 亮点：更强调角色一致性管理等量产环节；适合多集连续产出。
- 适合：在意模型新、画质与产能、愿为顶级视频模型付 API 费的硬核创作者。建议先小成本试一集再上量。
- GitHub: https://github.com/MemeCalculate/moyin-creator ｜ 协议：AGPL-3.0

### ⑨ BigBanana-AI-Director（一站式、易用）
- 定位：一站式短剧/漫剧平台，定妆→搭景→分镜→成片全程可控。
- 亮点：界面和交互对创作者友好。
- 适合：想快速出片、不想折腾太多配置的人。
- GitHub: https://github.com/shuyu-labs/BigBanana-AI-Director ｜ 协议：自定义（读原文）

### ⑩ OpenMontage / OpenMontage Drama Studio（自部署工作台）
- 定位：自部署 AI 竖屏短剧工作台，剧本→角色→场景→道具→分镜/镜头→配音→剪辑 7 步。
- 亮点：**资产先行**（角色/场景/道具是带版本参考图，镜头只引用资产）；出片前做一致性规则检查；单镜头失败可单独重试；Docker Compose 一键起。
- 适合：想要自部署、可编辑、可控成本的人。
- GitHub: https://github.com/charliewwdev/OpenMontage ｜ 协议：AGPL-3.0

### ⑪ aid-studio（自托管多模型工作室）
- 定位：自托管 AI 短剧/动态漫画工作室，Docker/systemd 部署，多模型多供应商。
- 亮点：灵活性高，覆盖分集剧本、角色场景、分镜、图文视频生成、配音、成片预览。
- 适合：想搭自己的平台或有二开需求（需一定技术能力）。
- GitHub: https://github.com/gzxx-2025/aid-studio ｜ 协议：MIT

### ⑫ VideoClaw（一个想法→完整短剧/漫剧）
- 定位：AI 全自动化视频生成“员工”，一个想法→完整短剧/漫剧。
- 适合：想尽量少干预、一句话出片的人。
- GitHub: 搜索 `VideoClaw` ｜ 协议：MIT

**📌 这一类怎么选**
- 全自动零输入 → **huobao-drama**（注意 NC 协议）
- 在意模型新+一致性 → **魔因漫创**
- 求快求易用 → **BigBanana**
- 要自部署+可编辑+成本可控 → **OpenMontage / aid-studio**
- 一句话出片 → **VideoClaw**

---

## 三、信息流短视频

**需求特征**：不看剧情连贯，要的是单条抓眼球、批量产出。和短剧工具逻辑完全不同，别选错。

### ⑬ Pixelle-Video（一句话短视频引擎）
- 定位：输入主题，自动产出文案、画面、TTS 配音、配乐，直接出片。
- 亮点：深度绑定 ComfyUI 生态，生图工作流可魔改；Star 数高、社区活跃。
- 适合：做种草号、解说号、账号矩阵的批量视频玩家。
- GitHub: https://github.com/ATH-MaaS/Pixelle-Video ｜ 协议：Apache-2.0

> ⚠️ 提醒：短剧讲究**剧情连贯**，信息流讲究**单条抓眼球**，两者工具逻辑不同，别把 Pixelle-Video 当短剧工具用。

---

## 四、技术玩家：要更高掌控度

**需求特征**：不满足“AI 给什么用什么”，有剪辑/开发基础，想要一致性管理、后期剪辑、本地运行等显式控制。

### ⑭ Jellyfish 水母（一致性+后期剪辑）
- 定位：一站式里技术含量偏高，剧本到分镜之外强调**一致性管理**和后期剪辑。
- 亮点：把“角色前后长得不一样”做成显式功能。
- 适合：有视频剪辑基础、追求可控的进阶玩家。
- GitHub: https://github.com/Forget-C/Jellyfish ｜ 协议：Apache-2.0

### ⑮ LocalMiniDrama（纯本地、数据零上传）
- 定位：纯 JavaScript 本地运行，数据零上传，支持 AI 真人剧 + 漫剧。
- 适合：对数据隐私敏感、想完全本地跑的人。
- GitHub: 搜索 `LocalMiniDrama` ｜ 协议：MIT

### ⑯ ai-fusion-video 融光（Agent 全流程）
- 定位：基于 Agent 的全流程 AI 短剧/漫剧/视频创作平台。
- 适合：喜欢 Agent 编排、想要全流程又保留控制权的玩家。
- GitHub: 搜索 `ai-fusion-video` ｜ 协议：MIT

### ⑰ TapCanvas（Agent 原生无限画布）
- 定位：面向 AI 影视、漫剧与多模态内容生产的 Agent 原生无限画布，主推一键成片 agent，编排可控。
- 适合：想用画布+Agent 方式精细编排镜头与资产的人。
- GitHub: 搜索 `TapCanvas` ｜ 协议：MIT（以仓库为准）

### ⑱ motion-previs-studio（桌面端预演）
- 定位：开源桌面应用，做 AI 影视的运动、深度、姿势、相机预演（motion / depth / pose / previs）。
- 适合：影视前期、需要精确机位与运镜预演的技术型创作者。
- GitHub: 搜索 `motion-previs-studio` ｜ 协议：Apache-2.0

---

## 五、编剧与 Agent Skills
漫剧圈新物种，这类不是“平台”，而是给 Claude Code / Codex 等 Agent 用的**技能包**，不装平台、直接在终端里排生产。
适合已经用 AI 编程工具的人。

| 技能包 | 作用 |
| --- | --- |
| short-drama | 短剧剧本创作：选题立项→分集撰写→质量自检→合规审核→出海 |
| ai-manju-skills | 21 个题材的 AI 漫剧全流程 Skill，一句点子→企划→资产→分集→分镜→视频提示词 |
| manju-laoli-skill | 漫剧全流程套装：总控技能调度多子技能（画风/剧本/资产/分镜/提示词/质检） |
| Seedance2-Storyboard-Generator | 小说/故事→多集视频剧本+分镜，针对 Seedance 2.0 |
| story-shot-agent | 剧本分镜智能体：拆镜头片段+跨片段一致的视频提示词 |
| Micro-Drama-Skills | 用 Claude Skills 串起剧本→角色→分镜→视频提交的短剧自动化 |
| OnlyShot | 一句话→剧本→分镜→分镜图→视频→剪辑五步出短剧（集成即梦/Seedance） |
| short-drama-factory | 面向抖音/红果的工业化编剧系统，一句创意/网文→60~100 集分集剧本 |
| oh-story-dsh | DeepSeek 创作插件，短剧漫剧工作台（剧本/视觉/分镜/提示词，无限画布） |

> 这些 Skills 多在 GitHub 以 `xxx-skill` / `xxx-Skills` 命名，搜索对应名字即可。

---

## 六、横向对比

| 项目 | 分类 | 类型 | 自备剧本 | 上手门槛 | 协议 | 适合人群 |
| --- | --- | --- | --- | --- | --- | --- |
| Toonflow | 一 | 小说转短剧 | 需要 | 低 | MIT | 新手验证/团队级 |
| waoowaoo | 一 | 短剧/漫剧 | 需要 | 低 | Elastic-2.0 | 小说+漫画双需求 |
| ViMax | 一 | 长篇改编 | 需要(长篇) | 高 | MIT | 连续剧集 |
| ArcReel | 一 | 小说→剪映草稿 | 需要 | 中 | AGPL-3.0 | 要剪映二编 |
| LumenX | 一 | 动态漫剧 | 需要 | 中 | MIT | 动态漫为主 |
| huobao-drama | 二 | 全自动平台 | 不需要 | 低 | CC BY-NC-SA⚠️ | 无内容源求量产 |
| 魔因漫创 | 二 | 生产级平台 | 不需要 | 中 | AGPL-3.0 | 在意模型+一致性 |
| BigBanana | 二 | 一站式平台 | 可选 | 低 | 自定义 | 求快求易用 |
| OpenMontage | 二 | 自部署工作台 | 可选 | 中 | AGPL-3.0 | 自部署+成本可控 |
| aid-studio | 二 | 自托管工作室 | 可选 | 中高 | MIT | 二开/自建平台 |
| Pixelle-Video | 三 | 短视频引擎 | 不需要 | 低 | Apache-2.0 | 信息流批量 |
| Jellyfish | 四 | 一站式工具 | 需要 | 中高 | Apache-2.0 | 有剪辑基础玩家 |
| LocalMiniDrama | 四 | 纯本地运行 | 需要 | 中 | MIT | 数据隐私敏感 |
| ai-fusion-video | 四 | Agent 全流程 | 可选 | 中 | MIT | Agent 编排控场 |

> ⚠️ 协议提示：CC BY-NC-SA、Elastic-2.0、AGPL、自定义协议在商用前**务必读原仓库 LICENSE**；MIT / Apache-2.0 相对宽松。

---

## 七、总结
几点务实的提醒

1. **先想清楚变现路径，再选工具。** 付费短剧投流要产量和一致性；账号涨粉接广告要单集质量；做工具教程引流又是另一套逻辑。
2. **角色一致性是所有工具的软肋。** 无论宣传多好，先低成本跑一集完整成片，重点看：同一角色在第 1 镜和第 20 镜是不是同一张脸。这一步能筛掉大半项目。
3. **“全流程自动化”≠“零人工”。** 剧本要审、分镜要挑、成片要剪；AI 省掉的是拍摄和基础制作，不是创作判断。指望完全挂机量产大概率失望。
4. **关注项目活跃度与协议。** 这类项目迭代极快，动手前看一眼最近 commit、issue 处理情况和 LICENSE 条款，比看任何盘点文章都靠谱。
5. **算清 API 成本。** 很多“开源”只是代码开源，视频生成调用商业模型（Seedance/Veo/即梦等）仍按量计费；聚合接口不等于免费，先核算单集成本。
6. **善用 Agent Skills 降门槛。** 如果不想被平台绑架，用 Claude Code/Codex + 技能包在终端排生产，往往更灵活、更省。

---
