---
title: "第 4 课｜登录是怎么做的：JWT 与接口权限"
published: 2026-12-10
order: 134
draft: true
description: "AI 后端实战课第 4 课：理解登录态、JWT 令牌与接口鉴权，给接口上锁。"
tags: [课程, AI编程, Java, 第4课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-coding/server/java/" }]
---

## 本课目标

搞懂「登录之后，服务器怎么记住是你」，并给第 3 课的接口加上权限。

## 一句话原理

JWT 就是服务器发给你的**一张防伪门票**：登录时发给你，之后每次请求都带着，服务器验个签就知道你是谁、是什么角色——不用在服务器上存会话。

NovaCloudEdu 用的是 **Spring Security + jjwt**，四端（学生/老师/管理/门户）共用同一套账号体系，靠的就是这个。

## 动手清单

1. 加 `/api/auth/login`：账号密码对了才发票据
2. 其余接口校验票据，没票返回 401
3. 区分角色：普通用户不能调管理接口

## 安全三条红线（AI 不会主动提醒你的）

1. 密码**绝不**明文存——用 BCrypt
2. 票据密钥**绝不**写进代码提交到 Git——放配置文件并 gitignore
3. 让 AI 生成完鉴权代码后，必问一句：「请列出这套代码可能的三种攻击方式」

## 交付物

- 带登录与鉴权的接口集合，未登录访问被正确拒绝

## 下一课

第 5 课：给后端接上大模型，做一个 AI 问答接口。
