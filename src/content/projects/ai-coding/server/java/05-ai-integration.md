---
title: "第 5 课｜接上 AI：用 Langchain4j 做一个问答接口"
published: 2026-12-10
order: 135
draft: true
description: "AI 后端实战课第 5 课：在后端里调用大模型，做一个最小可用的知识库问答原型。"
tags: [课程, AI编程, Java, 第5课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-coding/server/java/" }]
---

## 本课目标

在后端里调用大模型 API，做出一个「上传一段资料 → 能就资料提问」的最小问答原型。

## 真实项目的形态

NovaCloudEdu 的 AI 能力用的是 **Langchain4j + 阿里云 DashScope（通义千问）**：
`application/ai/` 负责编排对话，`infrastructure/` 里的实现真正去调模型。这是第 1 课分层的又一次胜利——**换模型厂商，只动基础设施层**。

## 最小问答链路

```
用户提问 → 后端拼提示词（资料片段 + 问题）→ 调大模型 → 包装成统一响应返回
```

第一版不需要向量数据库、不需要流式输出，先让链路通。

## 提示词模板（可直接抄）

```
我的 Spring Boot 项目要加一个 /api/ai/ask 接口：
入参 {question}，后端用 Langchain4j 调 DashScope 的 qwen 模型回答。
要求：
1. API Key 从环境变量读，不写死在代码里
2. 模型调用只出现在 infrastructure 层一个类里
3. 给出依赖坐标和完整文件
```

## 从原型到产品还差什么

| 原型有 | 产品还要 |
|---|---|
| 单轮问答 | 会话历史、上下文长度控制 |
| 全文喂给模型 | 检索（ES/向量库）只喂相关片段 |
| 同步等待 | 流式输出（SSE） |

这三步在真实项目里各是一个模块——课程进阶篇再展开。

## 交付物

- 一个能就你上传的资料回答问题的 AI 接口

## 课程回顾

五课下来：你看懂了 1381 个文件的分层逻辑，也从零搭出了自己的服务。
下一步可以看 [PHP 后端课](/projects/ai-edu/server/php/) 换个技术栈对照理解，或去 [留言板](/guestbook/) 交流。
