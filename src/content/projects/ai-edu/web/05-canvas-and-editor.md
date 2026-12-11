---
title: "第 5 课｜复杂交互：工作流画布与富文本"
published: 2026-12-10
order: 155
draft: true
description: "AI Web 前端课第 5 课：xyflow 工作流编排与 Tiptap 富文本的真实落地，课程收官。"
tags: [课程, AI编程, React, 第5课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/web/" }]
---

## 本课目标

啃下前端最硬的两块骨头，并把整门课的读码方法串起来。

## 工作流画布：@xyflow/react + dagre

真实需求：管理后台有「工作流编排」页（`pages/admin/WorkflowManagementPage.tsx`），把后端的 AI 工作流画成节点图，可拖拽编辑。

技术选型就两个词：

- `@xyflow/react`：画布、节点、连线全部现成
- `dagre`：自动布局——节点多了不重叠，算法替你摆位置

## 富文本：Tiptap 全家桶

`@tiptap/starter-kit` + `extension-image` + `extension-link` + KaTeX——社区帖子编辑（`PostEditPage`）用的就是这套。富文本的坑不在编辑器，在**渲染端的安全**：文章 HTML 回显必须过 `dompurify`（依赖列表里就有），否则存个 XSS 在社区里等着炸。

## 课程收官：方法比知识值钱

回看五课的读码路径：

```
package.json（是什么）→ api/（怎么通信）→ pages/（有什么功能）
→ 实时层（怎么动起来）→ 复杂交互（怎么做好）
```

以后遇到任何陌生项目，都是这条路径。配上 AI，你不再是「看不懂别人的代码」，而是「用 AI 当放大镜，把别人的代码当教材」。

## 交付物

- 用这套方法读完一个新开源项目，输出你自己的五张表

---

**课程回顾**：[课程主页](/projects/ai-edu/web/) · [Java 后端课](/projects/ai-coding/server/java/) · [留言板](/guestbook/)
