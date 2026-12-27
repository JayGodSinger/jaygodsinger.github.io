---
title: Webdoka New Tab —— 新标签页里的 RSS 组件
published: 2026-12-27T00:00:00Z
description: Webdoka New Tab 新标签页仪表盘与 RSS 小组件使用说明。卡片式书签、快捷网站链接与 RSS 订阅流合一，但最多 8 个源且不支持 OPML 导入。
image: ""
tags: ["RSS", "Webdoka", "新标签页", "Chrome 扩展", "KMS", "知识管理"]
category: "知识管理"
lang: "zh"
series: "RSS 工具选型实录"
seriesOrder: 4
sourceLink: "https://jaygodsinger.github.io/"
---

# Webdoka New Tab —— 新标签页里的 RSS 组件

> 这是博客系列的第 4 篇。完整背景见《00-总览》。

## 它是什么

Webdoka New Tab 是一个新标签页仪表盘与书签管理工具，带卡片式书签、文件夹、预览图，还有一个可开关的 RSS 组件。它同时满足了“快捷网站链接”和“RSS 订阅流”两个需求。

## 如何添加 RSS

Webdoka 的 RSS 是作为**小组件（Widget）**存在的，添加过程就是“开启组件 → 填订阅地址”。

1. 打开新标签页（点标签栏的 `+`）
2. 进入插件（小组件）面板：在右侧小组件列点开 **Plugins+**（有的版本叫“插件 / 小组件”），或从应用菜单进 **Preferences → Widgets**
3. 找到 **RSS** 那一行，打开开关
4. 右键点击 RSS 小组件 → **设置（settings）** → 在 URL 输入框粘贴 feed 地址（如 `https://example.com/feed.xml`），最多可加 **8 个**
5. 保存后，小组件列出各源的标题 + 日期，点击直达原文

## 隐藏 / 关闭

- 临时隐藏：右键小组件 → 禁用，或点右上角 `×`
- 彻底关掉：Preferences → Widgets → 关掉 RSS

## 实用提示

- **缓存约 1 小时**：新加的源可能要等一会儿才出内容
- **必须是真实 feed 地址**：填网站首页（如 `https://xxx.com`）大概率抓不到，要填 `/feed`、`/rss`、`/atom.xml`、`/feed.xml` 这类真实订阅地址
- 找不到就在网站页脚找 RSS 图标，或用 RSS 嗅探类扩展

## 关键局限：不支持 OPML 导入

官方文档里 RSS widget 的说明只有“在 Plugins+ → RSS 里粘贴 feed URL，最多 8 个”，**通篇没提 OPML 导入**。别在 Webdoka 里找“导入 OPML”的入口，大概率找不到。

如果 feeds.opml 里源不多，就用记事本打开、把每个 `xmlUrl` 复制出来手动粘（上限 8 个）；如果源很多，Webdoka 只放最爱的几条，主力订阅交给支持 OPML 的阅读器。

## 找不到 Plugins+ / RSS 入口？

- 确认新标签页确实是 Webdoka 在生效（装了多个新标签扩展会打架，在 `chrome://extensions` 里关掉其他的）
- 升级到最新版，旧版入口位置可能不同

## 下一篇

如果喜欢中文信息看板，可以看 **拾页 · Shiye Tab**；但它在快捷链接上有取舍。

> 本系列所属博客：[知识教育博客网站 — 所有教学入口](https://jaygodsinger.github.io/) | 课程方向：AI 音乐、AI 影视短剧、Web3D / 编程案例与工程源码。
