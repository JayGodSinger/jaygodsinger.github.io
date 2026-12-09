---
title: "🧱 BabylonJS 实验集（规划中）"
published: 2026-12-10 10:20:00
description: "用 BabylonJS 做可互动的 3D 展示：内置调试器对新手友好，也更适合 TypeScript 项目。"
category: AI编程
tags: [BabylonJS, WebGL, 3D, 规划中]
image: ""
status: "planning"
comment: true
difficulty: 进阶
techstack: [BabylonJS, TypeScript]
link: [{ "label": "AI 3D 免费工具箱", "value": "/projects/ai-3d/toolkit/" }, { "label": "ThreeJS 视觉实验集", "value": "/projects/ai-website/threejs/toolkit/" }]
---

## 这是什么

和 ThreeJS 并列的另一条 3D 路线。我的判断：

- **ThreeJS**：更轻量、社区更大，适合做**背景特效**这类单场景
- **BabylonJS**：自带 Inspector 可视化调试、TypeScript 原生友好，适合做**可交互的复杂展示**

> 🚧 这条线还在实验阶段，跑通一个可交互展示后会把完整代码放上来。

## 为什么新手会喜欢它

写代码时按 `Ctrl+Alt+Shift+I` 就能调出**可视化调试面板**：场景里的节点、材质、灯光全都能点开看、实时改。
对「不确定的效果只能靠猜」的新手来说，这个面板价值巨大。

## 下一步

- 一个可拖转、可点击的 3D 作品卡片
- 模型加载进度条与降级方案
- 和 Astro 静态站的结合方式

进展会持续更新在这里。

---

**相邻内容**：[ThreeJS 视觉实验集](/projects/ai-website/threejs/toolkit/) · [AI 3D 免费工具箱](/projects/ai-3d/toolkit/)
