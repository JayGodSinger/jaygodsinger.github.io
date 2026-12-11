---
title: "第 3 课｜30+ 页面的路由地图与状态管理"
published: 2026-12-10
order: 153
draft: true
description: "AI Web 前端课第 3 课：按页面文件反推业务模块，分清 Zustand 与 Context 的分工。"
tags: [课程, AI编程, React, 第3课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/web/" }]
---

## 本课目标

拿到陌生项目先看 `pages/` 目录——文件名就是产品功能清单。

## 真实页面地图（节选自 src/pages/）

| 页面文件 | 说明的业务 |
|---|---|
| `CourseListPage` / `CourseLessonPage` | 课程学习 |
| `EbookReaderPage` / `BookshelfPage` | 电子书阅读 |
| `GradingSubmitPage` / `GradingResultPage` | 作业提交与批改结果 |
| `DailyWordPage` / `DailyArticlePage` | 每日打卡类内容 |
| `CirclePage` / `PostEditPage` | 学习社区 |
| `LoginPage` / `ProfilePage` / `MembershipPage` | 账号与商业化 |

注意到没有？**没有单独的「组件清单」，页面名≈用户故事**。这是反推需求的最好入口。

## 状态管理的两条河

项目里 Zustand 和 React Context 并存：

- `stores/useReaderSettingsStore.ts`：阅读器设置（字号、主题）——**高频读写、跨页面共享** → Zustand
- `context/`：用户信息、主题上下文——**低频、天然全局** → Context 够用

判断口诀：状态一变就重渲染大片页面的，进 Zustand；安静的全局配置，Context 就行。

## 交付物

- 给自己项目画一张「页面 ↔ 业务 ↔ 状态归属」三列表

## 下一课

第 4 课：WebSocket 与 RTC 实时通信。
