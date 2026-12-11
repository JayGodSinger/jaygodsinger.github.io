---
title: "Flutter 平板端实战课：学习宝 App 是怎么长出 23 个功能模块的"
published: 2026-12-10
order: 170
description: "以 d:/AiEdu/web/apps/AiPad 这个真实 Flutter 平板端为案例：tdesign + dio + nova_api，23 个 feature 模块分层。看一个大 App 怎么保持秩序。"
tags: [课程, AI编程, Flutter, 移动端]
status: "developing"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [
  { label: "Web 前端课", value: "/projects/ai-edu/web/" },
  { label: "课程总览", value: "/projects/courses/" }
]
---

# Flutter 平板端实战课：学习宝 App

**课程定位**：`d:/AiEdu/web/apps/AiPad` 是学生平板端主力应用，`lib/features/` 下有 **23 个业务模块**——course、grading、study_plan、wellness、tutor……这门课讲的是：功能多了十倍，代码怎么还认得路。

## 技术栈（来自 pubspec.json 真实声明）

| 技术 | 干什么 |
|---|---|
| tdesign_flutter | 组件库，全 App 视觉统一 |
| dio + nova_api | 网络层，nova_api 是内部封装的统一请求库 |
| flutter_webrtc | 实时音视频 |
| flutter_client_sse | SSE 流式（AI 对话逐字出） |
| flutter_secure_storage | Token 等敏感信息存储 |
| flutter_pdfview / flutter_html | 电子书与内容渲染 |

## 课程大纲

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 1 课 | feature-first：23 个模块的目录哲学 | 模块地图 |
| 第 2 课 | core 层：网络、存储、主题三件套 | 分层图 |
| 第 3 课 | API 生成层：和后端课会师 | 契约链路 |
| 第 4 课 | 一个 feature 的内部结构解剖 | 模块解剖报告 |
| 第 5 课 | AI 对话页：SSE 流式渲染 | 流式页面读法 |

> 章节页编写中，发布后补逐课链接。

## 适合谁 / 不适合谁

适合：写过一点 Dart/Flutter，想看真实大 App 组织方式的人；学过 Web 前端课想跨端对照的人。

不适合：Flutter 从零安装教程请先自修；只想抄 UI 不看结构的人。

---

**相邻内容**：[Web 前端实战课](/projects/ai-edu/web/) · [管理后台实战课](/projects/ai-edu/admin/) · [Java 后端课](/projects/ai-coding/server/java/)
