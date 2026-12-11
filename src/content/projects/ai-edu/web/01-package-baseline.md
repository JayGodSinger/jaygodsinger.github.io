---
title: "第 1 课｜读底座：package.json 不说谎"
published: 2026-12-10
order: 151
draft: true
description: "AI Web 前端课第 1 课：以 AiPad-web 的 package.json 为基线，建立技术栈全景。"
tags: [课程, AI编程, React, 第1课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/web/" }]
---

## 本课目标

打开一个真实前端项目，先用 3 分钟建立「它是什么」的准确判断——依据是 `package.json`，不是 README。

## 真实案例：三个关键脚本

`AiPad-web/package.json` 里最有信息量的不是 dependencies，是 scripts：

```json
"build": "tsc -b && vite build",
"openapi:generate": "openapi-generator-cli generate -i http://localhost:8080/v3/api-docs ..."
```

- `build` 先跑 `tsc -b`：类型错误在构建前就被拦下——真实项目不靠肉眼查类型
- `openapi:generate` 直指后端 8080 的文档：**前端接口层是生成出来的，不是手搓的**

## 依赖怎么读

不要逐个读 40 个依赖，按「组」读：

| 组 | 该项目里的证据 | 作用 |
|---|---|---|
| 框架 | react 19.2、react-router 7.13 | 页面骨架 |
| 样式 | tailwindcss 4.1 + typography | 原子化样式 |
| HTTP | axios + json-bigint | 后者专门处理后端大整数 ID 精度丢失 |
| 重武器 | @xyflow/react、fabric、tiptap、livekit-client | 流程图/白板/富文本/实时音视频 |

看到 `json-bigint` 这种「小众依赖」要特别敏感——它背后一定有一个真实的坑。

## 交付物

- 一张你自己项目的「依赖分组表」，标出每个依赖解决什么问题

## 下一课

第 2 课：API 层是怎么从后端文档自动生成的。
