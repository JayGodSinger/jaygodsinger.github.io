---
title: "第 2 课｜API 层：接口是生成出来的"
published: 2026-12-10
order: 152
draft: true
description: "AI Web 前端课第 2 课：OpenAPI 生成 typescript-axios 代码，前后端契约自动同步。"
tags: [课程, AI编程, React, 第2课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/web/" }]
---

## 本课目标

理解 `src/api/` 下手写与生成两层并存的设计，告别「后端改了字段前端炸了」。

## 真实项目的两层 API

`AiPad-web/src/api/` 目录：

```
generated/     ← OpenAPI Generator 自动生成（typescript-axios），别手改
index.ts       ← 手写出口：业务代码从这里 import
websocket.ts   ← 手写：WebSocket 长连接
rtcSignaling.ts← 手写：RTC 信令
```

生成链路一条命令：

```
openapi-generator-cli generate
  -i http://localhost:8080/v3/api-docs   ← 后端 SpringDoc 的文档地址
  -g typescript-axios
  -o src/api/generated
```

后端（Java 课里的 NovaCloudEdu）改了接口 → 文档变 → 重新生成 → TypeScript 类型立刻报错指出的调用点。**编译错误就是修改清单。**

## 手写层的边界

为什么 `websocket.ts` 不生成？因为实时通信不在 OpenAPI 契约里——契约覆盖 REST，特殊协议要自己封装。判断标准：**有契约的走生成，没契约的手写并集中在一处**。

## 交付物

- 跑通一次 `openapi:generate`，找到生成代码里你熟悉的一个接口

## 下一课

第 3 课：30+ 页面的路由地图与状态管理。
