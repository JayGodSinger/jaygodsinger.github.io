---
title: "第 3 课｜让数据落地：数据库表 + MyBatis Plus"
published: 2026-12-10
order: 133
draft: true
description: "AI 后端实战课第 3 课：设计表结构，用 MyBatis Plus 完成一个完整增删改查模块。"
tags: [课程, AI编程, Java, 第3课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-coding/server/java/" }]
---

## 本课目标

做一个完整的「公告」模块：建表 → 实体 → 存储 → 增删改查接口，数据关掉电脑也不丢。

## 真实项目的做法

NovaCloudEdu 里每个业务模块的文件都是成套出现的（以 banner 为例）：

```
domain/banner/entity/Banner.java            ← 实体：一条轮播图长什么样
application/banner/command/CreateBannerCommand.java  ← 创建时传什么参数
infrastructure/.../BannerRepository.java    ← 怎么存取
sql/                                        ← 建表脚本
```

**先写 SQL 再写代码**——表结构是后端的地基。建表脚本我全放在 `sql/` 目录，按编号排好（`30_course.sql`、`40_book.sql`），一眼能看出顺序。

## 给 AI 的关键约束

```
按我们第 1 课的四层结构，给"公告 notice"模块生成：
1. PostgreSQL 建表 SQL（id、标题、内容、是否上架、创建时间）
2. 实体类、Command、Repository、ApplicationService、Controller
只生成这五类文件，不要加别的层。
```

最后一句很重要——不给约束，AI 会给你生成缓存、事件、消息队列一堆用不上的东西。

## 交付物

- 一个能增删改查的公告接口，用 Swagger（项目里用的 SpringDoc）亲手测一遍

## 下一课

第 4 课：谁能调你的接口？登录与 JWT。
