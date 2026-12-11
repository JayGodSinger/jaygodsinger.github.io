---
title: "第 4 课｜特殊页：工作流编排与 PPT 编辑器"
published: 2026-12-10
order: 164
draft: true
description: "管理后台课第 4 课：复杂页面的读法——xyflow 工作流编排与 PPT 生成编辑链路，课程收官。"
tags: [课程, AI编程, React, 第4课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/admin/" }]
---

## 本课目标

管理后台里 80% 是 CRUD，但 20% 的「特殊页」才是技术含量的所在。学会读它们，课程收官。

## 特殊页一：工作流编排

`WorkflowManagementPage.tsx` + `workflow/` 子目录，用 `@xyflow/react` 画节点、`dagre` 自动布局。读这类页面的顺序：先看数据模型（节点和边怎么存），再看交互（拖拽触发什么 action），最后看保存（整个图序列化成什么结构提交给后端）。

## 特殊页二：PPT 生成与编辑

三件套：`PptGeneratorPage`（输入生成）→ `PptEditorPage`（在线编辑）→ `PptTemplateManagementPage`（模板管理）。生成发生在后端 Python-PPTX 微服务，前端只负责「提交参数 → 展示进度 → 拉取成品 → 进入编辑」。这条链路正好复习了 Web 前端课的 API 分层。

## 课程收官

四课读完，你获得的是一种「后台直觉」：

```
看目录 → 知道有哪些业务
看五件套 → 会写标准页
看 Dashboard → 懂前后端分工
看特殊页 → 明白复杂度都藏在数据模型里
```

---

**课程回顾**：[课程主页](/projects/ai-edu/admin/) · [Web 前端实战课](/projects/ai-edu/web/) · [留言板](/guestbook/)
