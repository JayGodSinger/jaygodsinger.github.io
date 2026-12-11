---
title: "第 3 课｜Dashboard 是怎么算出来的"
published: 2026-12-10
order: 163
draft: true
description: "管理后台课第 3 课：DashboardPage 背后的数据组装与展示分工。"
tags: [课程, AI编程, React, 第3课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/admin/" }]
---

## 本课目标

理解 Dashboard 页「前端只做拼装，计算发生在后端」的分工。

## 真实分工

后端（Java 课里的 `AdminDashboardController`）已经把仪表盘拆好了：Overview、Trends、Learning、Content、AiSystem、Alerts 六块响应各自独立。前端 `DashboardPage.tsx` 的职责只剩三件：

1. 并发请求各块数据
2. 把数字和趋势交给图表组件
3. 空态和加载态兜底

**凡是想在 Dashboard 里写业务计算的，都先停一下**——算术放后端，前端拿来的数直接展示。这样数字对不上时，你知道该去哪一层查。

## 交互细节里的真功夫

Dashboard 最容易烂尾的是加载体验：六个请求快慢不一时，页面闪三下。真实项目的做法是按块独立 loading 骨架，先到先显示，而不是等全部请求齐了再渲染。

## 交付物

- 把一个 Dashboard 拆成「请求清单 + 展示清单 + 兜底清单」三张表

## 下一课

第 4 课：工作流画布与 PPT 编辑器两个特殊页。
