---
title: "🚀 AI 建站免费工具箱（从零上线一个自己的站）"
published: 2026-12-10 09:50:00
order: 54
description: "用 AI 改主题、写内容、部署上线的完整免费链路。你现在看的这个博客就是案例本身。完整改造实录和部署排错在课程里。"
category: AI编程
tags: [Astro, GitHubPages, 建站, 免费]
image: ""
pinned: true
comment: true
techstack: [Astro, TailwindCSS, GitHub Pages, AI编辑器]
difficulty: 中级
link: [{ "label": "AI 建站实战课", "value": "/projects/courses/ai-website/" }, { "label": "这个博客就是案例", "value": "/" }, { "label": "不会写代码做出第一个网页", "value": "/posts/2026/12/ai-app-first/" }]
---

## 这个工具箱解决什么

「想有个自己的网站」的人很多，但大多数人被三件事劝退：**要买服务器、要懂代码、要一直维护。**
这套组合三样都不需要——**域名免费、托管免费、内容用 Markdown 写**。

> **证据就在你眼前**：这个博客是我基于 Firefly 主题（MIT 协议），用 AI 辅助一行行改出来的，托管在 GitHub Pages，零费用。

## 全套都是免费的

| 环节 | 用什么 | 费用 |
|---|---|---|
| 域名 | `你的用户名.github.io` | 0 元 |
| 托管 | GitHub Pages（或 Vercel / Cloudflare Pages） | 0 元 |
| 框架 | Astro（静态生成，加载快、SEO 友好） | 开源免费 |
| 样式 | Tailwind CSS | 开源免费 |
| 内容 | Markdown / MDX 文件 | — |
| 搜索 | Pagefind（构建时生成索引） | 开源免费 |
| 评论 | Giscus / Waline / Twikoo | 0 元 |
| 统计 | Umami / 51la | 0 元 |
| 图床 | 放在仓库 `public/` 目录 | 0 元 |

## 五步上线

1. **Fork 一个喜欢的主题**（遵守它的开源协议，保留署名）
2. `pnpm install` → `pnpm dev`，本地先跑起来
3. **只改配置文件**：站点信息、导航、资料、社交链接
4. **再改内容**：把演示文章删掉或标 `draft: true`，换成你自己的
5. 推到 GitHub，Actions 自动构建部署

## 用 AI 改主题的提示词

```
这是基于 XX 主题的 Astro 项目。
我要把「导航里的 项目 改名为 资源库」，并把顺序调整为 XX。
请先只列出需要改动的文件和位置，不要直接改。
我确认后再动手。
```

> **关键**：让 AI **先说方案再动手**。改坏一次要回滚半天，先确认方案只要 30 秒。

## 上线前必查清单

- [ ] Actions 构建是绿的（红的一定先修，否则推了不更新）
- [ ] 演示内容全部清掉
- [ ] 每篇文章都有 `description`（影响搜索展示）
- [ ] 头像、封面图都存在
- [ ] 邮箱、微信号不明文写在页面上
- [ ] 保留了主题作者署名（MIT 协议要求）
- [ ] 手机端打开看一遍

## 三个真实踩坑

- **构建失败八成是 frontmatter 写错**：日期格式、必填字段缺失、图片路径不存在
- **改了不生效**：先清浏览器缓存，再看 Actions 有没有跑完
- **图片太大**：仓库会越来越胖，上线前压一遍图

## 想要完整版

把这个博客从 Fork 到上线的**每一步改动、每一次构建报错、每一处取舍**，我整理成了完整实录，连同可复用的配置片段放在课程里。

→ [从零开始](/posts/start-here/) · [留言板](/guestbook/)

---

**相邻内容**：[AI 编程免费工具箱](/projects/ai-coding/toolkit/) · [AI 3D 免费工具箱](/projects/ai-3d/toolkit/) · [AI 音乐免费工具箱](/projects/ai-music/toolkit/)
