---
title: ZenithTab —— 最接近“Panda + RSS 综合体”的开源方案
published: 2026-12-27T00:00:00Z
description: ZenithTab 开源新标签页评测。MIT 许可、Manifest V3、本地优先、无跟踪。支持快捷链接、RSS/Atom 小部件、自由网格、多页面，附安装、源码结构与 OPML 迁移方案。
image: ""
tags: ["RSS", "ZenithTab", "新标签页", "开源", "Chrome 扩展", "KMS", "知识管理"]
category: "知识管理"
lang: "zh"
series: "RSS 工具选型实录"
seriesOrder: 6
sourceLink: "https://jaygodsinger.github.io/"
---

# ZenithTab —— 最接近“Panda + RSS 综合体”的开源方案

> 这是博客系列的第 6 篇。完整背景见《00-总览》。这是整个系列的落点。

## 为什么它是首推

要“新标签页 + 快捷链接 + RSS + 看板”合为一体，且**开源可定制**，ZenithTab 是目前最贴合的选择。它是 MIT 许可证、Manifest V3、本地优先、无账号无跟踪。

## 核心能力

- **快捷方式小部件**：常用网站磁贴，图标直接取 Chrome 缓存
- **新闻 / RSS 小部件**：支持任意 RSS / Atom 源，可按主题或关键词订阅，也可从各地区订阅源目录挑选，后台刷新
- **自由网格**：小部件可拖拽、缩放、排列
- **多页面**：工作 / 生活分开，快捷键切换
- 附赠：时钟（数字 / 模拟 / 极简）、天气、番茄钟、待办、Markdown 便签、网页嵌入、二维码、倒计时、习惯打卡、日历（iCal）、书签、快速访问（常访问网站 / 最近关闭标签页）
- 整个看板可**导出 / 导入为 JSON**，方便备份迁移
- 内置简体中文等 **7 种语言**

## 安装

### 从发布版（推荐）

1. 下载 `zenith-tab-vX.Y.Z.zip` 并解压
2. 打开 `chrome://extensions/`，开启右上角**开发者模式**
3. 点**加载已解压的扩展程序**，选解压后的文件夹
4. 打开新标签页

> 更新侧载时，把新版本解压到**新文件夹**再加载（或点扩展卡片上的 ↻）。Chrome 只在重新加载时读 manifest，原地覆盖会导致权限停留在旧版本。

### 从源码

```bash
git clone https://github.com/miyabiver39/ZenithTab.git
cd ZenithTab
npm install
npm run build      # → dist/
npm run verify     # 校验打包后的 manifest 与 dist/
```

## 权限与隐私（本地优先）

- `storage` / `unlimitedStorage`：仪表盘、笔记、缓存存在本机
- `bookmarks`：书签小部件
- `alarms`：后台刷新订阅源
- `favicon`：从 Chrome 本地缓存取图标，不用第三方图标服务
- `geolocation`：仅点“检测当前位置”时读一次
- 主机权限：天气（Open-Meteo）、Google 新闻、Unsplash 壁纸
- 可选：添加自定义 RSS 或日历时按来源逐个请求

没有自己的服务器、没有统计、没有广告、没有跟踪器。

## 源码结构（方便二次开发）

- `src/background/service-worker.ts`：后台订阅源刷新（chrome.alarms）
- `src/components/widgets/`：每个小部件一个文件夹 + registry
- `src/hooks/`：useRssFeed、useWeather 等
- `src/services/`：storage、migrations、rss、weather、calendar、wallpaper 等
- `src/store/`：Zustand 状态 + 撤销栈
- `src/utils/`：解析器（RSS、iCal）、智能输入等
- `src/i18n/locales/`：7 种语言文案

## OPML 导入的现实

ZenithTab 支持“添加任意 RSS / Atom 源”和“整个仪表盘导出 / 导入为 JSON”，但**目前没查到直接导入 feeds.opml 的入口**。三条路：

1. 源 ≤ 8 个：记事本打开 feeds.opml，复制 `xmlUrl` 逐条粘贴
2. 源很多：用支持 OPML 的阅读器（Feedbro / FreshRSS）当中转，再把精选 feed 地址粘进来
3. 进阶：写脚本解析 OPML，按 ZenithTab 导出的 JSON 结构批量塞回，再导入仪表盘（注意 JSON 结构无稳定文档，改前先备份）

详见系列最后一篇《OPML 迁移实操》。

## 结论

按偏好选择：

- 想最快得到“Panda + RSS 综合体”、要可拖拽看板 → **ZenithTab**
- 想新标签页顺便管日历 / GitHub / 待办 → Moo
- 喜欢写配置、要极致可控 → Glance
- 喜欢 iOS 主屏那种交互 → Fluidity
- 订阅很多、要跨设备同步 → ZenithTab + FreshRSS 后端

（以上对比详见下一篇《其他开源综合体》。）

## 下一篇

看看其他开源备选，以及 OPML 迁移的具体操作。

> 本系列所属博客：[知识教育博客网站 — 所有教学入口](https://jaygodsinger.github.io/) | 课程方向：AI 音乐、AI 影视短剧、Web3D / 编程案例与工程源码。
