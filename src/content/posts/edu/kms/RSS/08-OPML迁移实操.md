---
title: OPML 迁移实操 —— 把 feeds.opml 搬进各个工具
published: 2026-12-27T00:00:00Z
description: OPML 订阅迁移实操指南。OPML 结构、各工具支持情况（Feedbro/FreshRSS/Feedly/Webdoka/ZenithTab）、手动提取 xmlUrl、中转方案、OPML 转 ZenithTab JSON 脚本思路。
image: ""
tags: ["RSS", "OPML", "迁移", "Webdoka", "ZenithTab", "KMS", "知识管理"]
category: "知识管理"
lang: "zh"
series: "RSS 工具选型实录"
seriesOrder: 8
sourceLink: "https://jaygodsinger.github.io/"
---

# OPML 迁移实操 —— 把 feeds.opml 搬进各个工具

> 这是博客系列的第 8 篇。完整背景见《00-总览》。

## 先理解 OPML 是什么

OPML 本质是一份“订阅地址清单”的 XML 文件，几乎所有 RSS 阅读器都认。它的结构很简单：

```xml
<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>我的订阅</title>
  </head>
  <body>
    <outline text="技术" title="技术">
      <outline text="Hacker News"
               xmlUrl="https://hnrss.org/frontpage"
               htmlUrl="https://news.ycombinator.com/"
               type="rss"/>
    </outline>
  </body>
</opml>
```

关键字段：

- `xmlUrl`：RSS 订阅源地址（**最重要**，迁移就靠它）
- `htmlUrl`：网站地址
- `text` / `title`：显示名称
- `type`：通常是 `rss`
- 外层 `outline` 是文件夹，内层带 `xmlUrl` 的 `outline` 是订阅源

## OPML 不带走什么

OPML **只存订阅源清单**。**不包含**：已读未读、收藏、加星、单条标签、过滤规则。换工具时这些状态通常带不走，需要单独处理（如果原工具支持单独导出收藏的话）。

## 各工具对 OPML 的支持情况

- **Feedbro / Feedstead / RSS Reader（Free Software 版）**：支持 OPML 导入导出
- **FreshRSS / Tiny Tiny RSS / Inoreader / Feedly / NewsBlur / NetNewsWire**：支持 OPML 导入导出
- **Webdoka New Tab**：**不支持** OPML 导入，只能手动粘 feed URL（上限 8 个）
- **ZenithTab**：**没查到** OPML 导入入口，只能手动或走 JSON 注入

## 路线一：目标工具支持 OPML（最省事）

直接在设置里找“Import OPML / 导入订阅 / 从文件导入”，选中 feeds.opml。

1. 找到导入入口（常在设置，或“添加订阅 / 管理订阅”附近）
2. 上传 .opml 文件，大列表可能要等几分钟
3. 核对导入后的源数和文件夹数，看有没有报错的源
4. 首次抓取后，很多阅读器会把条目标为未读，可用“全部标为已读”清一下

导入失败先查两件事：文件是不是合法 XML、每个 feed 的 `xmlUrl` 是不是真实地址。

## 路线二：目标工具不支持 OPML（Webdoka / ZenithTab）

### 手动提取（源少，≤ 8 个）

1. 记事本 / VS Code 打开 feeds.opml
2. 找出所有 `xmlUrl="..."` 里的链接
3. 逐条粘进 Webdoka 的 RSS 组件，或 ZenithTab 的 RSS 小部件

### 中转（源多）

1. 先把 feeds.opml 导进一个支持 OPML 的阅读器（Feedbro / FreshRSS）
2. 从中挑出每天必看的精选源
3. 把精选源的 feed 地址粘到 Webdoka / ZenithTab

这样“几十上百个源”由专业阅读器管，新标签页只放一眼扫的精选。

### 进阶：OPML 转 ZenithTab 的 JSON

ZenithTab 支持整个仪表盘导出 / 导入为 JSON。思路：

1. 在 ZenithTab 里先手动加 1–2 个 RSS 源
2. 导出仪表盘，得到 JSON，看清 RSS 小部件的 feeds 字段结构
3. 写脚本解析 feeds.opml，按同样结构批量生成条目塞回 JSON
4. 导入仪表盘

> 注意：ZenithTab 的 JSON 结构没有公开稳定文档，版本升级可能变字段。动手前先备份导出的 JSON，改坏了能回滚。

## 一个小脚本思路：提取所有 xmlUrl

如果你想把 feeds.opml 里的链接一次性提成“一行一个”的清单方便粘贴，可以用任意语言做简单正则 / XML 解析，提取所有 `xmlUrl` 属性值即可。比如用 Python：

```python
import xml.etree.ElementTree as ET

tree = ET.parse('feeds.opml')
root = tree.getroot()
for outline in root.iter('outline'):
    url = outline.get('xmlUrl')
    if url:
        print(url)
```

运行后把输出直接拿去粘贴，比手动一条条复制稳得多。

## 总结

- 工具支持 OPML → 直接导入，最省事
- 工具不支持、源少 → 手动提取 xmlUrl
- 工具不支持、源多 → 支持 OPML 的阅读器当中转，新标签页只放精选
- 想彻底自动化 → 脚本把 OPML 转成目标工具的 JSON（ZenithTab）

到这里，从“Feeder 用不了”到“开源自建 + OPML 迁移”的完整选型路径就走完了。

> 本系列所属博客：[知识教育博客网站 — 所有教学入口](https://jaygodsinger.github.io/) | 课程方向：AI 音乐、AI 影视短剧、Web3D / 编程案例与工程源码。
