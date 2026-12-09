---
title: "✨ ThreeJS 视觉实验集"
published: 2026-12-10 10:10:00
description: "博客背景与互动效果的实现记录：怎么在不拖慢页面的前提下，加上会动的空间感。"
category: AI编程
tags: [ThreeJS, 视觉效果, 性能优化]
image: ""
comment: true
difficulty: 进阶
techstack: [ThreeJS, Astro, TypeScript]
link: [{ "label": "AI 3D 免费工具箱", "value": "/projects/ai-3d/toolkit/" }, { "label": "AI 建站免费工具箱", "value": "/projects/ai-website/toolkit/" }]
---

## 这是什么

你在这个博客上看到的**会动的空间背景**，就出自这里。
不是炫技——目的是让页面有呼吸感，同时**一个像素都不挡内容、一毫秒都不拖加载**。

## 实现要点

| 目标 | 做法 |
|---|---|
| 不挡文字点击 | 画布 `pointer-events: none`，固定在最底层 |
| 不拖慢首屏 | 脚本延迟加载，主内容先出来 |
| 手机不卡 | 按屏幕宽度自动降低粒子数量 |
| 省电 | 页面切到后台时暂停渲染循环 |
| 跟随系统 | 亮色 / 暗色模式切换时同步换配色 |

## 踩过的坑

- **一开始粒子开到 3000**，桌面好看，手机直接掉帧 → 降到 800 以内
- **没做 `resize` 节流**，拖窗口时疯狂重算 → 加防抖
- **暗色模式切换后看不清** → 颜色要跟着主题变量走，不能写死

## 想自己加一个

从 [AI 3D 免费工具箱](/projects/ai-3d/toolkit/) 里的起步提示词开始，
让 AI 生成场景，再按上面五条逐项检查，基本不会翻车。

---

**相邻内容**：[BabylonJS 实验](/projects/ai-website/babylon/toolkit/) · [AI 建站免费工具箱](/projects/ai-website/toolkit/)
