---
title: 传统 RSS 阅读器 —— 能加任意源的纯阅读方案
published: 2026-12-27T00:00:00Z
description: 传统 RSS 阅读器全景：Feedbro、流光 RSS、Fluent Reader、QuiteRSS、NetNewsWire、FreshRSS、Miniflux，以及 FreshRSS Docker 一键启动。适合订阅任意源、纯阅读、自建后端。
image: ""
tags: ["RSS", "传统阅读器", "Feedbro", "流光", "FreshRSS", "Miniflux", "KMS", "知识管理"]
category: "知识管理"
lang: "zh"
series: "RSS 工具选型实录"
seriesOrder: 3
sourceLink: "https://jaygodsinger.github.io/"
---

# 传统 RSS 阅读器 —— 能加任意源的纯阅读方案

> 这是博客系列的第 3 篇。完整背景见《00-总览》。

当发现 Feeder 用不了、Panda 又不能自由加源之后，自然就回到“能加任意订阅源”的传统 RSS 阅读器。

## 浏览器扩展类（本地优先、不注册）

- **Feedbro**：树状文件夹管理订阅，规则引擎自动筛选，最适合重度追源、显示订阅列表点开就读
- **流光 RSS**：国产、全中文，三栏阅读器，点标题开原文，本地存储无账号
- **SimpleReader / Canopy Reader**：本地优先，点文章即读，支持 OPML 导入
- **Inoreader 扩展**：功能最全，但需注册账号，多端同步、标注笔记

首选建议：想简单干净、开箱即用 → RSS Reader（Free Software 版）或 The RSS Aggregator；想中文界面 → 流光 RSS。

## 桌面客户端类（脱离浏览器）

- **Fluent Reader**（Win/Mac/Linux，有中文）：界面像新闻 App，本地离线
- **QuiteRSS**：开源，文件夹分组、离线阅读
- **NetNewsWire**（苹果生态）：免费开源，中国区 App Store 可下

## 自建类（数据完全自己掌控）

- **FreshRSS**：PHP 编写，支持 SQLite，中文源处理最好，1G 内存小鸡就够，自带中文界面 —— 国内用户首选
- **Miniflux**：Go 单文件，极简省内存，自动抓全文、去追踪参数

两者都支持 Google Reader / Fever API，手机可配 NetNewsWire、Read You 等客户端同步。

### FreshRSS 一键 Docker 起

```yaml
services:
  freshrss:
    image: freshrss/freshrss:latest
    container_name: freshrss
    volumes:
    - ./data:/var/www/FreshRSS/data
    ports:
    - "8085:80"
    restart: unless-stopped
```

起来后访问 `http://IP:8085`，数据库选 SQLite（免额外服务），建好账号即可用。

## 定位说明

这类工具是“**订阅管理器**”，专注加源、过滤、同步、读全文。它们**不是新标签页看板**。

正确用法：FreshRSS / tt-rss 当后端管订阅，新标签页工具（如后面要讲的 ZenithTab）当展示层，直接订阅 FreshRSS 输出的 feed 地址。

## 下一篇

回到浏览器新标签页，看看 **Webdoka** 怎么把“快捷链接 + RSS”塞进一页。

> 本系列所属博客：[知识教育博客网站 — 所有教学入口](https://jaygodsinger.github.io/) | 课程方向：AI 音乐、AI 影视短剧、Web3D / 编程案例与工程源码。
