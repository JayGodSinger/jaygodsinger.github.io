---
title: "第 2 课｜用 AI 搭出第一个能跑的接口"
published: 2026-12-10
order: 132
draft: true
description: "AI 后端实战课第 2 课：从空文件夹到本地跑通第一个 REST API。"
tags: [课程, AI编程, Java, 第2课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-coding/server/java/" }]
---

## 本课目标

从空项目开始，让 `http://localhost:8080/api/hello` 在你电脑上返回 JSON。

## 步骤概览

1. 用 [Spring Initializr](https://start.spring.io) 生成骨架（Java 21 + Spring Boot 3.5 + Spring Web）
2. 把报错原文贴给 AI，而不是自己猜
3. 验证标准：浏览器能打开、返回统一格式 `{"code": 0, "data": ...}`

## 直接可复制的提示词

```
我有一个 Spring Boot 3.5 项目（Java 21）。请帮我加一个 GET /api/hello 接口，
返回统一响应格式 {code, message, data}。
要求：
1. 新建一个 Controller，告诉我文件放哪个包、完整代码
2. 告诉我怎么启动、怎么验证
3. 如果启动报错，我会把报错贴给你
```

## 新手三连坑

1. **端口被占**：8080 被占了就改 `server.port`，别硬重启
2. **包扫不到**：启动类必须在所有 Controller 的上层包
3. **改完没重启**：Java 不像前端热更新那么顺，报 404 先重启再说

## 交付物

- 本地能跑的服务 + 一个返回统一格式的接口

## 下一课

第 3 课：让数据真正存进 PostgreSQL。
