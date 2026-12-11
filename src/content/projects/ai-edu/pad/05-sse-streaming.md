---
title: "第 5 课｜AI 对话页：SSE 流式渲染"
published: 2026-12-10
order: 175
draft: true
description: "AI 平板端课第 5 课：chat/tutor 模块的 SSE 逐字流与课程收官。"
tags: [课程, AI编程, Flutter, 第5课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/pad/" }]
---

## 本课目标

看懂学生最爱的功能——AI 答疑逐字出字——背后是一条什么链路，然后毕业。

## 流式链路

```
chat / tutor 模块
  → flutter_client_sse 订阅流式响应
  → 每收到一个增量片段，setState 追加到气泡
  → Markdown 实时渲染（数学公式还要过 KaTeX）
```

三个工程要点：

1. **UI 节流**：SSE 片段很密，别一个片段一次全量重绘，攒帧再刷
2. **会话状态归属模块内**：chat 的历史记录不外泄给 tutor——模块隔离又救了一次
3. **取消即断流**：用户点停止，要真的取消订阅并通知后端，不是只藏起气泡

## 课程收官

五课一路：模块地图 → core 横切 → 契约生成 → feature 解剖 → 流式交互。
这套「纵模块、横服务、契约连端」的组织法，正是学习宝从 1 个模块长到 23 个还没散架的原因。

---

**课程回顾**：[课程主页](/projects/ai-edu/pad/) · [Web 前端实战课](/projects/ai-edu/web/) · [留言板](/guestbook/)
