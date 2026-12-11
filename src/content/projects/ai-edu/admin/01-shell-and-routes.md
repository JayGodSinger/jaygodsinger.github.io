---
title: "第 1 课｜后台的骨架：布局、路由与权限分区"
published: 2026-12-10
order: 161
draft: true
description: "管理后台课第 1 课：admin 页面区怎么和用户端隔离，入口在哪里。"
tags: [课程, AI编程, React, 第1课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/admin/" }]
---

## 本课目标

搞清楚 28 个管理页和 30 个用户页住在同一个项目里，为什么互不打架。

## 真实结构

```
src/pages/          ← 用户端 30+ 页（社区、阅读器、课程）
src/pages/admin/    ← 管理端 28+ 页（CRUD、编排、Dashboard）
src/pages/admin/workflow/  ← 工作流编排的子页面
src/pages/index.ts  ← 路由出口，谁是分界线
```

关键观察：**目录即分区**。`admin/` 目录是天然的权限边界，路由层校验角色后放行，页面内部不用到处写 `if (isAdmin)`。

## 分区的好处清单

1. 打包分析时能看清管理端占了多少体积，未来要拆是「整目录搬走」
2. 新同事改管理页，commit diff 自然集中在 `admin/` 下
3. AI 修改时说清「只动 admin 下的文件」，不会误伤用户端

## 交付物

- 画出你自己项目的目录分区图，标注每区的登录角色

## 下一课

第 2 课：解剖一个标准 CRUD 管理页。
