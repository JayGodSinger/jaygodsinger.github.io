---
title: "第 1 课｜管理后台的设计基线"
published: 2026-12-11
order: 261
draft: true
description: "管理后台 UI 设计第 1 课：28 页规模的后台设计基线——token 复用策略、AI 工具页的额外常量、页面命名即信息架构。"
tags: [课程, UI设计, 管理后台, 设计Token]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ label: "返回课程主页", value: "/projects/ai-edu/ui/admin/" }]
---

## 本课目标

28 个管理页的规模下，设计基线的关键不是「发明样式」，而是**复用与克制**：五组页面共用一套 token，只有 AI 工具页需要额外常量。

## 复用基线

色彩、字号、圆角、表格行高全部继承[学校后台 token 表](/projects/ai-edu/ui/school/01-design-tokens/)。管理后台只加一行：

| Token | 值 | 用途 |
|---|---|---|
| ai-gradient | 品牌色 → #7B5CFF 渐变 | AI 功能页的标识底/图标——用户一眼认出「这是 AI 在干活」 |

## 三条规模基线（本课要点）

1. **页面命名即信息架构**：真实项目页面名 `CourseManagement`、`GradingDashboard`、`ScraperConfig`——「对象 + 动作域」命名。UI 上对应「左侧导航二级项」，命名风格统一，导航就不用再设计一遍。
2. **五组页面五种密度**：

| 页组 | 密度 | 代表 |
|---|---|---|
| 内容运营 | 表格密 | CourseManagement / Announcement |
| 教学闭环 | 流程密 | GradingDashboard / ExamPaper |
| 商业化 | 数字密 | OrderManagement / MembershipManagement |
| AI 工具 | 状态密 | WorkflowManagement / McpServerManagement |
| 系统运维 | 日志密 | ScraperTask / FeedbackManagement |

3. **「AI 渐变」是功能分区的视觉路标**：AI 组页面共用渐变标识 + 卡片布局，与传统表格页形成明暗节奏——28 页的后台不能每页都长一样，也不能页页都花。

## 页面三态纪律

每个管理页固定三态（空态 / 加载骨架 / 错误重试），模板化到组件层——28 页×3 态，没有模板就是 84 次重复设计。

## 下一课

第 2 课：双区框架——用户端与管理端同仓。
