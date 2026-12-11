---
title: "第 1 课｜feature-first：23 个模块的目录哲学"
published: 2026-12-10
order: 171
draft: true
description: "AI 平板端课第 1 课：lib/features 下 23 个业务模块的组织方式。"
tags: [课程, AI编程, Flutter, 第1课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/pad/" }]
---

## 本课目标

理解「按功能切目录」和「按类型切目录」的差别——App 一大，前者是唯一的活路。

## 真实模块清单

`lib/features/` 下实际存在的 23 个模块：

```
auth    chat    circle     course     data        grading
home    membership  ppt    profile    question_analysis
ranking science_study  self_promote  sign_in  store
study_plan  study_record  study_report  task
tools   tutor   wellness
```

一个 feature = 一个业务宇宙。加新功能？新建一个 feature 目录，不动别的 22 个。这就是 feature-first 的核心承诺：**模块间可以并行开发、独立理解、安全删除**。

## 对照实验

如果按类型切（`pages/`、`widgets/`、`controllers/` 各一堆），23 个业务混在一起，改「批改」要在五个目录间跳。真实项目选了前者，`pages/` 里只有壳。

## 交付物

- 把你自己 App 的页面归到 feature 桶里，画出第一版模块地图

## 下一课

第 2 课：feature 们共享的 core 层。
