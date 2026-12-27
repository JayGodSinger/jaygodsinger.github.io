---
title: 从 Feeder 到开源新标签页：一个 RSS 工具的选型实录
published: 2026-12-27T00:00:00Z
description: RSS 工具选型全记录：为什么放弃 Feeder.co、Panda New Tab 的局限、传统 RSS 阅读器对比、Webdoka/拾页/ZenithTab 新标签页方案、开源综合体备选，以及 OPML 订阅迁移实操。
image: ""
tags: ["RSS", "RSS 阅读器", "新标签页", "Feeder", "Panda", "Webdoka", "ZenithTab", "拾页", "FreshRSS", "OPML", "KMS", "知识管理"]
category: "知识管理"
lang: "zh"
series: "RSS 工具选型实录"
seriesOrder: 0
sourceLink: "https://jaygodsinger.github.io/"
---

# 从 Feeder 到开源新标签页：一个 RSS 工具的选型实录

这是一个真实对话整理而成的博客系列。起因很简单：想找一个“在 Chrome 里能看到订阅列表、点标题就能读文章”的 RSS 工具，结果发现常推荐的 Feeder.co 国内用不了，从此踏上了选型之路。

这个系列把过程中聊到的每一个工具拆成独立文档，方便你按需取用。

## 我到底想要什么

一句话需求：**新标签页里显示订阅列表 + 快捷网站链接 + 点标题读全文**。

拆开看其实是三件事：

- 能自由添加“我自己指定的”任意 RSS 源，而不是只读别人预设的热门流
- 打开新标签页就能一眼扫到订阅流，像 Panda 那样的看板体验
- 还要有常用网站的快捷入口

这三点看似平常，但能同时满足的工具并不多。

## 系列导航

按“探索顺序”排列，也是从“现成服务”到“开源自建”的演进路线：

1. **Feeder.co** —— 为什么放弃它（国内访问不稳定）
2. **Panda New Tab** —— 漂亮但“不能自由加订阅”的资讯看板
3. **传统 RSS 阅读器**（Feedbro / 流光 / FreshRSS 等）—— 能加任意源的纯阅读器
4. **Webdoka New Tab** —— 新标签页 + 快捷链接 + RSS 组件，但不支持 OPML 导入
5. **拾页 · Shiye Tab** —— 好看的中文信息看板，但缺快捷网站链接
6. **ZenithTab** —— 目前最接近“Panda + RSS 综合体”的开源方案
7. **其他开源综合体**（Moo / Glance / Fluidity）—— 备选对比
8. **OPML 迁移实操** —— 怎么把 feeds.opml 搬到各个工具里

## 核心结论

- 想要“打开新标签就看到订阅流 + 快捷链接”且**开源可定制** → **ZenithTab**
- 订阅很多、要跨设备同步和过滤 → 自建 **FreshRSS** 当后端，新标签页工具当展示层
- OPML 不是所有工具都支持，Webdoka 和 ZenithTab 目前都**不能直接导入 OPML**，得走中转或手动

## 关于 OPML 的提醒

OPML 只是一份“订阅地址清单”，**不包含**已读未读、收藏、标签、过滤规则。换工具时这些状态通常带不走，需要单独处理。

> 本系列所属博客：[知识教育博客网站 — 所有教学入口](https://jaygodsinger.github.io/) | 课程方向：AI 音乐、AI 影视短剧、Web3D / 编程案例与工程源码。
