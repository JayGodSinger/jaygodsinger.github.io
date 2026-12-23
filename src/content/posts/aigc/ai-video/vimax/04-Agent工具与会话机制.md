---
title: 04｜Agent、工具与会话：一个会自我限制的工具循环
published: 2026-12-18
description: >-
  ViMax 的 Agent 不是无限自治循环，而是一个最多 50
  轮工具传递、支持中途转向、上下文压缩和会话持久化的本地控制循环。工具注册包含权限标签、参数校验与并发安全标记，但当前 Loop 实际顺序执行一轮中的工具…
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
# 04｜Agent、工具与会话：一个会自我限制的工具循环

**摘要**：ViMax 的 Agent 不是无限自治循环，而是一个最多 50 轮工具传递、支持中途转向、上下文压缩和会话持久化的本地控制循环。工具注册包含权限标签、参数校验与并发安全标记，但当前 Loop 实际顺序执行一轮中的工具，未利用批处理标记并行。会话状态由 `.vimax/sessions.json`、JSONL 日志与 `.working_dir/<id>` 共同组成；POSIX 文件锁保护索引，而媒体产物本身不进入事务。理解这些边界，才能判断它适合交互创作还是无人值守生产。

**关键词**：Agent Loop、工具协议、steering、上下文压缩、SessionIndex、文件锁

**目标读者**：开发者、Agent 工程师、技术决策者

**前置知识**：asyncio、函数调用协议、会话与上下文窗口概念。

## Loop 的核心不是自主性，而是可中断、可观察的有限状态机

`AgentLoop.stream_events` 先发 `turn`，建立取消控制；随后构造系统提示与工具 schema，在 token 压力下进行预压缩；主循环请求模型，若没有工具调用则输出最终文本，若有调用则逐个执行并回灌结果（`agent_runtime/loop.py:43-175`）。它发出的事件包括 `status`、`tool_start`、`tool_progress`、`tool_result`、`error`、`done` 与 `session`，这正是 TUI/Web 能显示活动状态的基础。

```python
MAX_TOOL_PASSES = 50
...
if tool_round >= MAX_TOOL_PASSES:
    status = "halted"
    final_text = "Tool loop halted after max tool passes."
```

50 是防止失控的硬上限，不是智能判断。LLM 异常会让本轮失败；工具异常被转为失败结果而非整个进程崩溃（`agent_runtime/loop.py:85-92`、`120-146`）。**推断**：这适合交互式任务，但不足以做严格 SLA 的后台作业，因为循环没有跨进程队列、全局重试预算或幂等事务。

## “中途转向”实现得比多数玩具 Agent 完整，但仍不是硬取消

调用方传入可变的 `steering` 列表。新模型决策前若出现 steering，旧计划的工具不再启动；已在本轮请求的工具会返回“Skipped: user updated the instruction”，以完成协议而不执行陈旧工作（`agent_runtime/loop.py:76-80`、`93-95`、`120-126`）。这是一种务实的取消语义：它阻止新副作用，却不能回滚已开始或已完成的媒体生成。

**合理推断**：对耗时数分钟的视频调用，真正的取消还依赖提供商 API 与任务 ID；源码主要控制本地执行流，不应宣传为“可随时安全停止云端账单”。产品层面应把 steering 显示为“后续步骤已改道”，而非“已撤销全部消耗”。

## 工具有权限元数据，但权限模型仍是工作区信任模型

`ToolSpec` 包含名称、处理器、权限模式、schema 与 `concurrency_safe`（`agent_runtime/tools.py:23-39`）。内置工具覆盖文件读写、JSON、搜索、图像查看、记忆、todo、sleep 与 Shell。文件工具通过 `safe_path` 防止越出工作区（`agent_runtime/tools.py:197-201`）；Shell/Bash 默认禁用，启用后仍有命令黑名单、超时与输出上限（`agent_runtime/tools.py:366-452`）。

注册表能提供 `partition_calls` 分批逻辑（`agent_runtime/tools.py:146-153`），但 Loop 对 `assistant.tool_calls` 仍用 `for` 顺序创建任务（`agent_runtime/loop.py:120-141`）。因此“标记并发安全”目前更像预留能力。**风险判断**：黑名单不是安全沙箱；字符串匹配易受 shell 语法与别名绕过。任何多租户或公网部署都不应开启宿主 Shell，Code to Video 的 bubblewrap 路径才是更接近隔离的实现，但它也有 Linux 依赖。

## ViMax 专属工具把管线包装成 Agent 可调用的受控动作

`build_vimax_adapter_specs` 提供的适配器包括规划、渲染、镜头动作等。Agent 与直接管线的连接方式因此是“工具调用 Python 管线”，不是让 LLM 直接输出 API 请求。CLI 又将 plan/render 分拆，并要求 `--confirm`（`cli_entrypoints/vimax_cli.py:22-38`）。这种双层闸门很重要：规划主要消耗文本 token，渲染才会触发高额图像与视频费用。

**设计建议**：生产部署应进一步把“预算估算”作为渲染确认的必填返回字段。当前确认能防止误触，但不告诉用户本次将调用多少图、多少视频、预计多少分钟。若把镜头数、候选数、模型单价与缓存命中率纳入确认卡片，才能形成真正的成本治理。

## 会话状态由三类文件拼成，而不是单一数据库

`SessionIndex` 在初始化时建立 `.vimax`、`.vimax/logs`、`.working_dir`（`agent_runtime/session_index.py:39-50`）。`.vimax/sessions.json` 保存活动会话、阶段、stale 标记、压缩摘要与近期轮次；`.working_dir/<session>` 保存实际媒体与中间 JSON；JSONL 记录完整 loop history、工具调用与修订。Web 的 `readSessionHistory` 会解析这些日志并只回显最近 120 条消息（`web/server-lib.mjs:88-135`）。

对会话索引的修改使用 `_synchronized` 与 POSIX `fcntl.flock`（`agent_runtime/session_index.py:54-65`）。写入采用临时文件加 `os.replace`，损坏的 JSON 会备份而非立即覆盖（`agent_runtime/session_index.py:67-87`）。这些细节显示项目认真处理过并发写和崩溃恢复。

但锁只在遵循同一协议的 Python 写入路径有效。直接编辑 JSON、Windows 无 `fcntl` 时、或外部进程删除文件，仍可能破坏一致性。**部署判断**：单机单用户足够；多副本共享文件系统不应把 `sessions.json` 当数据库。若扩展成团队服务，应迁移到 SQLite 的事务模式或独立任务数据库，并把大文件留在对象存储。

## 上下文压缩保留“近期证据”，但会丢失不可见细节

`ContextCompactor` 在 token 压力前运行，结果写入摘要、保留消息与快照；最多保留八次快照（`agent_runtime/session_index.py:200-227`）。工具返回图像时，Loop 会额外插入一条用户消息，要求模型把像素作为当前任务证据而不是新指令（`agent_runtime/loop.py:147-161`）。这使多模态观察进入后续推理。

**合理推断**：压缩适合长对话，却不保证记住某个镜头的精确像素、文件版本或审美决定。创作工作流应把“已批准的角色描述、镜头提示词、锁定资产”写入结构化产物，而非只存在于聊天摘要。源码的 artifact checklist 正朝这个方向走，但工具层与管线层尚未形成强一致的状态机。

## 下一篇

继续阅读 [05｜剧本、分镜与摄像机树：文本如何变成可拍摄的依赖图](./05-剧本分镜与摄像机树.md)。

## 引用来源

[1] /data/workspace/dr:vimax-source-blog/source/ViMax-main/agent_runtime/loop.py
> "Skipped: user updated the instruction."

[2] /data/workspace/dr:vimax-source-blog/source/ViMax-main/agent_runtime/tools.py
> "bash is disabled by default"

[3] /data/workspace/dr:vimax-source-blog/source/ViMax-main/agent_runtime/session_index.py
> "Hold the index file lock across a read-modify-write cycle."

[4] /data/workspace/dr:vimax-source-blog/source/ViMax-main/web/server-lib.mjs
> "return messages.slice(-120);"
