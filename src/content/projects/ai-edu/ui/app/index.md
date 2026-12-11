---
title: "学习宝 App UI 设计：一台平板上的十五堂课"
published: 2026-12-11
order: 180
description: "智慧校园学生平板端（AiPad）的 UI 设计课：按真实使用流程——登录、首页、课程中心、考试中心、辅导中心、个人中心——每个环节拆成基础课与进阶课，由浅入深。每个页面给布局线框、组件清单与交互规范。"
tags: [课程, UI设计, 平板端, 智慧校园]
status: "developing"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [
  { label: "平板端架构课", value: "/projects/ai-edu/pad/" },
  { label: "课程总览", value: "/projects/courses/" }
]
---

# 学习宝 App UI 设计课

**课程定位**：`d:/AiEdu/web/apps/AiPad` 是智慧校园的学生端主力应用——平板竖版，tdesign 视觉体系。这门课不讲 Flutter 代码（那是[架构课](/projects/ai-edu/pad/)的事），只讲一件事：**一个初高中生每天要用的学习平板，长什么样、为什么长这样**。

课程按真实使用流程组织成 7 个模块 15 课：每个模块先上**基础课**（布局长什么样），再上**进阶课**（状态、异常与工程衔接怎么收口）。

## 设计前提

| 维度 | 决策 | 理由 |
|---|---|---|
| 设备 | 安卓平板，竖屏持握 | 学生单手托、单手点，竖版是硬约束 |
| 视觉体系 | tdesign_flutter，主色教育蓝 | 全 App 统一，和教师端/管理端同族不同色 |
| 字号 | 正文 ≥16sp，标题 ≥22sp | 课堂投屏 + 青少年视力保护 |
| 底部导航 | 4 个 Tab：首页 / 课程 / 考试 / 我的 | 辅导中心从首页卡片进入，不占常驻位 |
| 家长可见性 | 个人中心内嵌「家长模式」 | 家长查看健康数据、成绩通知、家校沟通 |

## 按真实流程走一遍

一台学生平板的典型一天：

```
开机 → 登录（校方统一身份，往往已记住）
  → 首页（今天有什么）
  → 课程中心（上课 / 看电子课本）
  → 考试中心（练习、周考、月考）
  → 辅导中心（课后拔高：名师讲堂、知识系统整理）
  → 个人中心（签到、家长模式、设置）
```

## 课程大纲

### 模块 0 · 设计地基

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 1 课 | [设计原则与视觉规范](/projects/ai-edu/ui/app/01-design-tokens/) | 设计 token 表 |

### 模块 1 · 登录

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 2 课 | [登录页基础：布局与状态](/projects/ai-edu/ui/app/02-login-basic/) | 登录页线框 |
| 第 3 课 | [登录进阶：统一身份与异常流](/projects/ai-edu/ui/app/03-login-advanced/) | 异常流清单 |

### 模块 2 · 首页

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 4 课 | [首页基础：信息架构与待办卡](/projects/ai-edu/ui/app/04-home-basic/) | 首页线框 |
| 第 5 课 | [首页进阶：个性化与加载体验](/projects/ai-edu/ui/app/05-home-advanced/) | 骨架屏方案 |

### 模块 3 · 课程中心

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 6 课 | [课程中心基础：三层导航](/projects/ai-edu/ui/app/06-course-basic/) | 学科筛选线框 |
| 第 7 课 | [章节树与进度设计](/projects/ai-edu/ui/app/07-course-chapter-tree/) | 章节树规范 |
| 第 8 课 | [电子课本阅读页](/projects/ai-edu/ui/app/08-course-reader/) | 阅读器线框 |

### 模块 4 · 考试中心

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 9 课 | [考试中心基础：五状态机](/projects/ai-edu/ui/app/09-exam-basic/) | 状态机图 |
| 第 10 课 | [答题页设计](/projects/ai-edu/ui/app/10-exam-answering/) | 答题页线框 |
| 第 11 课 | [成绩报告与错题回顾](/projects/ai-edu/ui/app/11-exam-report/) | 报告页线框 |

### 模块 5 · 辅导中心

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 12 课 | [辅导中心基础：货架与路径](/projects/ai-edu/ui/app/12-tutor-basic/) | 货架线框 |
| 第 13 课 | [名师讲堂：视频课与学习路径](/projects/ai-edu/ui/app/13-tutor-video/) | 播放页规范 |

### 模块 6 · 个人中心

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 14 课 | [个人中心基础：设置分组](/projects/ai-edu/ui/app/14-profile-basic/) | 设置页线框 |
| 第 15 课 | [家长模式与未成年人保护](/projects/ai-edu/ui/app/15-profile-family/) | 家长视图规范 |

## 适合谁 / 不适合谁

适合：要给教育产品画 UI 的设计师、想看「页面为什么这样摆」的平板端开发者。

不适合：通用后台 UI（看[管理后台课](/projects/ai-edu/admin/)）；只想要高保真源文件——这里给的是设计决策与线框，不是 Figma 交付件。

---

**相邻内容**：[Flutter 平板端架构课](/projects/ai-edu/pad/) · [管理后台实战课](/projects/ai-edu/admin/)
