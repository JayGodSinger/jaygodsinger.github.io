---
title: "第 3 课｜API 生成层：和后端课会师"
published: 2026-12-10
order: 173
draft: true
description: "AI 平板端课第 3 课：lib/api/generated 与 OpenAPI 契约在 Flutter 侧的落地。"
tags: [课程, AI编程, Flutter, 第3课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/pad/" }]
---

## 本课目标

发现一件神奇的事：Web 前端课第 2 课的 OpenAPI 链路，在这里换了个客户端再演一遍。

## 同一契约，两种客户端

`AiPad-web`（React）和 `AiPad`（Flutter）的 `api/generated/` 都是**同一个后端文档生成出来的**：

- Web 侧：typescript-axios
- Flutter 侧：OpenAPI Generator 的 dart 客户端

```
NovaCloudEdu（8080，SpringDoc 文档）
        ↓ 同一份 /v3/api-docs
 ┌──────┴──────┐
 typescript-axios   dart client
 AiPad-web          AiPad
```

**这就是契约-first 的复利**：后端改接口，两个客户端各自重新生成，编译器替你找出所有要改的地方。跨端项目不做这个，等于给自己埋地雷。

## 手写层补位

和 Web 课一样，无契约的通道（WebRTC 信令、SSE 流式）手写并集中——Flutter 侧用 `flutter_client_sse` 做 AI 对话的逐字流。

## 交付物

- 画出你项目「一份契约 → N 个客户端」的生成链路图

## 下一课

第 4 课：解剖一个完整 feature 的内部结构。
