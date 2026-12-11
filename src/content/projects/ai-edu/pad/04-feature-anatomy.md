---
title: "第 4 课｜解剖一个 feature 的内部结构"
published: 2026-12-10
order: 174
draft: true
description: "AI 平板端课第 4 课：以 grading 为例拆一个 feature 的页面、数据、服务分层。"
tags: [课程, AI编程, Flutter, 第4课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/pad/" }]
---

## 本课目标

会读一个 feature，就会读 23 个——它们长得一样。

## 解剖grading：一个"作业批改"宇宙

打开 `lib/features/grading/`，问四个问题：

1. **入口页面在哪**——批改提交（对应 Web 侧的 GradingSubmitPage 平板版）到结果展示
2. **数据从哪来**——`api/generated` 的批改接口，经 nova_api 出口
3. **本地要不要存**——断网场景下草稿先进本地（core/database），联网再同步
4. **AI 在哪一环**——批改结果由后端 AI 链路产出，App 端只负责提交与展示，**端上不做 AI**

## 解剖产出可复制

每个 feature 都用同样四问过一遍，你会在 20 分钟内建立全 App 的业务心智图。这也是 AI 结对的最佳喂料：「这是 grading 模块的结构……我要加 XX，应该落在哪个文件？」

## 交付物

- 选一个 feature 输出四问答案，作为下一课的素材

## 下一课

第 5 课：AI 对话页的 SSE 流式渲染。
