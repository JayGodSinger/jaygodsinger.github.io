---
title: 08｜TUI、Web UI、CLI 与 Code to Video：宣传功能逐项核验
published: 2026-12-18
description: >-
  TUI 与 Web 是同一 Agent runtime 的两种投影，不是两套视频引擎；CLI 与 MCP 则把规划、渲染包装为可确认作业。Web
  已具备项目、会话、产物、分镜图和上传等真实能力，但默认只绑定回环地址，适合…
image: /assets/images/avatar.avif
tags:
  - AI短剧
  - AI视频
  - ViMax
  - 源码审阅
category: AI短剧
lang: zh-CN
draft: false
pinned: false
comment: true
series: ViMax 源码博客系列
---
# 08｜TUI、Web UI、CLI 与 Code to Video：宣传功能逐项核验

**摘要**：TUI 与 Web 是同一 Agent runtime 的两种投影，不是两套视频引擎；CLI 与 MCP 则把规划、渲染包装为可确认作业。Web 已具备项目、会话、产物、分镜图和上传等真实能力，但默认只绑定回环地址，适合单机或 SSH 隧道而非公网多租户。所谓 Code to Video 确实存在本地渲染路径，可让代码生成画面而不调用视频模型；但它强依赖 Linux bubblewrap、prlimit 与 FFmpeg，是实验能力而非跨平台通用替代方案。

**关键词**：TUI、Web UI、CLI、MCP、Code to Video、bubblewrap、本地渲染

**目标读者**：技术决策者、开发者、AI 创作者

**前置知识**：前后端分离、本地服务、容器/沙箱基本概念。

## TUI 与 Web 共享的是会话语义，不是同一份前端代码

TUI 的 `ui/package.json` 使用 Ink、React 与 tsx，脚本 `tui` 执行 `src/cli.tsx`（`ui/package.json:6-12`）。Web 使用 React、Vite、React Flow/xyflow 与 Markdown 渲染（`web/package.json:6-26`）。两者都调用 Python Agent runtime，因此共享 `.vimax/sessions.json`、工具、配置与日志；但它们各自维护交互状态和视觉组件。

TUI 适合长时间终端会话：流式 token、工具进度、斜杠命令和会话恢复。Web 的优势在结构化审阅：项目列表、对话、artifact 浏览器、分镜节点图、上传与设置。README 要求 Node 18+，`vimax ui-install tui|web` 会安装对应界面（`readme.md:136-160`）。**部署提醒**：前端依赖与 Python wheel 版本应同步；界面安装到工作区后，升级 ViMax 仍可能需要重装界面资源。

## Web 服务端不是“静态前端”，它有明确的文件与会话 API

`web/server.mjs` 启动本地 Node 服务，默认端口 4173，可通过 `VIMAX_WEB_PORT` 更改（README 同段）。`server-lib.mjs` 读取 `.vimax/sessions.json`，解析 JSONL 历史，列出会话 artifact，校验上传文件名，并把 artifact 路径限制在 `.working_dir/<session>` 内（`web/server-lib.mjs:47-86`、`140-172`、`269-315`）。

安全措施包括：会话 ID 正则、文件名限制、路径前缀检查、上传目录禁止符号链接、文件权限 0600、临时文件后 rename。默认监听 127.0.0.1 是正确的安全感边界。**但判断必须克制**：这些防护防止路径穿越和误操作，不等于公网鉴权、限流、CSRF 防护或恶意文件上传治理。若团队要远程共享，应使用 SSH 隧道或放在认证反向代理之后，而不是直接暴露端口。

## 项目、artifact、分镜预览与上传：宣传功能有代码路径

| README/界面宣传 | 核验 | 关键实现 |
|---|---|---|
| 命名项目与持久会话 | 成立 | SessionIndex 记录 project_name、stage、working_dir |
| Artifact 浏览 | 成立 | 递归扫描工作区，分类 image/video/document |
| Storyboard 预览 | 基本成立 | 读取分镜与镜头依赖，前端用流程图组件 |
| Render checkpoint | 部分成立 | 文件存在、stage、stale 与进度事件；非完整调度数据库 |
| 文件上传 | 成立 | `uploads/`，安全文件名，0600，唯一命名 |
| Provider 设置 | 基本成立 | 前端可编辑本地配置；不应在公网暴露密钥 |
| 明暗主题 | 成立 | 纯前端能力 |
| 会话恢复 | 成立 | `vimax tui resume <id>`、Web 读取 sessions |

“Render checkpoint”容易被误解为可恢复云端任务。源码能根据本地文件跳过已完成步骤，并保存阶段状态；但如第 7 篇所述，视频提供商 task ID 没有统一恢复协议。因此它是“产物检查点”，不是完整的远端作业检查点。

## CLI 与 MCP 把自由 Agent 改成“计划—确认—执行”接口

`vimax_cli.py` 的 plan 与 render 在未加 `--confirm` 时返回 `confirmation_required`；plan 限制源文本 1–200,000 字符，agent prompt 限制 32,000 字符（`cli_entrypoints/vimax_cli.py:22-42`）。任务委托给同一 `MCPJobs` 工作器，因此 CLI 与 MCP 不是重复实现，而是同一任务模型的两个入口。

这比让外部 Agent 直接调用渲染函数安全：规划与收费渲染分离，输入有长度边界，错误以 JSON 输出。**改进空间**：确认目前是开关，不携带预算、镜头数、候选数和预计时长；状态查询也应提供结构化成本累计。若 MCP 被接入第三方 Agent，需额外限制可访问工作区、禁止 Shell，并把密钥从工具返回中脱敏。

## Code to Video 确实存在，但“无需视频模型”有严格条件

`agent_runtime/experimental_render.py` 的模块说明明确写“不暴露宿主 shell、网络或凭据”。它支持 Python、Shell、C++ 与 SVG 入口：代码在本地生成 PNG/MP4，再校验输出。渲染使用 `prlimit` 与 `bwrap` 沙箱，限制内存、文件、CPU、进程数，清空环境变量，只读绑定系统路径，只把单个输出文件写入挂载点（`agent_runtime/experimental_render.py:22-47`）。

视频会经 ffprobe 验证为可播放 MP4，时长不超过 600 秒，并生成预览缩略图（`agent_runtime/experimental_render.py:100-139`）。这说明“Code to Video”不是单纯宣传词；它可用于程序化图形、数学动画、Shader/OpenCV 生成内容，避免视频模型调用。

但限制非常强：源码直接要求 Linux、bubblewrap、util-linux 与 `/usr/bin/ffmpeg`；缺少依赖即返回本地渲染不可用（`agent_runtime/experimental_render.py:12-20`、`22-25`）。Windows 与无沙箱环境没有自动回退。**结论**：它是面向可控本地执行的实验功能，不应被理解为普通用户的一键跨页视频方案。

## 不同用户应如何选择界面

- **技术决策者**：评估部署时，把 Web 视为单机创作台；公网团队使用需另加身份、审计和资源配额。
- **开发者**：脚本和批处理用直接管线；交互式调参用 TUI；可视化审阅用 Web；外部 Agent 集成用 MCP/CLI。
- **AI 创作者**：先 TUI 或 Web 完成文本与关键帧审阅，只锁定后渲染；程序化短片可尝试 Code to Video。
- **运维**：前端、Python、FFmpeg 与沙箱依赖应版本固定；密钥不能放入可被前端编辑后提交的文件。

## 宣传与实现的总核验结论

仓库的“Web 工作区、Agent Loop、TUI、直接管线”均有真实实现；“Code to Video”也有沙箱与本地执行代码，但属于实验性 Linux 能力。“音视频完美绑定”“专业质量”“任意小说自动成片”等表述超出静态代码可证明范围。最准确的产品定位是：**一个可交互、可缓存、可扩展的外部模型视频编排与资产工作台**。

## 下一篇

继续阅读 [09｜数据流、错误处理、并发与成本：为什么缓存既省钱又危险](./09-数据流错误并发与成本.md)。

## 引用来源

[1] /data/workspace/dr:vimax-source-blog/source/ViMax-main/ui/package.json
> "\"tui\": \"tsx src/cli.tsx\""

[2] /data/workspace/dr:vimax-source-blog/source/ViMax-main/web/server-lib.mjs
> "if (!candidate.startsWith(`${sessionRoot}${path.sep}`)) throw new Error('Artifact path escapes the active session');"

[3] /data/workspace/dr:vimax-source-blog/source/ViMax-main/cli_entrypoints/vimax_cli.py
> "return {\"status\": \"confirmation_required\""

[4] /data/workspace/dr:vimax-source-blog/source/ViMax-main/agent_runtime/experimental_render.py
> "Local rendering requires Linux, bubblewrap and util-linux. No host fallback."
