---
title: "Web 前端实战课：学习宝 Web 端是怎么搭出来的"
published: 2026-12-10
order: 150
description: "以 d:/AiEdu/web/apps/AiPad-web 这个真实教育前端为案例：React 19 + Vite 7 + Tailwind 4，OpenAPI 自动生成 API 层，STOMP/LiveKit 实时通信。不虚构，全走真实代码。"
tags: [课程, AI编程, React, 前端, TypeScript]
status: "developing"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [
  { label: "Java 后端课", value: "/projects/ai-coding/server/java/" },
  { label: "课程总览", value: "/projects/courses/" },
  { label: "GitHub", value: "https://github.com/JayGodSinger" }
]
---

# Web 前端实战课：学习宝 Web 端

**课程定位**：这不是「照教程敲 TodoMVC」的课，而是拿 `d:/AiEdu/web/apps/AiPad-web` 这个真实教育产品前端做代码考古。它是 NovaCloudEdu 的 Web 端，包含用户端首页与管理后台——你学的每个知识点都挂在一个正在使用的系统上。

它与 [Java 后端课](/projects/ai-coding/server/java/) 是一对搭档：后端课看服务怎么长，这门课看界面怎么接。

## 交付物

学完你会带走：

- 一张真实项目的技术栈全景表（React 19 + TS 5.9 + Vite 7.2 + Tailwind 4.1）
- 一条「OpenAPI 文档 → 自动生成 API 层 → 页面调用」的工程链路
- 一份 30+ 页面的路由地图，知道每个业务住在哪个文件
- 一套实时通信（WebSocket + RTC）的接入理解
- 用 AI 读懂并安全修改一个真实页面的完整记录

## 适合谁 / 不适合谁

适合：

- 学过后端课，想看前端怎么消费那些 REST 接口的人
- 会 React 基础，但没见过真实项目组织方式的人
- 想知道「接口文档变了我怎么办」这类工程问题的人

不适合：

- 还没写过第一个 HTML 的人（先去 [AI 小应用课](/projects/courses/ai-app/)）
- 只想抄样式、不愿打开 `路径` 核对代码的人

## 这门课的真实案例

所有例子都来自 `d:/AiEdu/web/apps/AiPad-web`，不虚构文件或接口。

| 观察点 | 真实证据 | 课程里怎么用 |
|---|---|---|
| 技术栈基线 | `package.json` 声明 React 19.2、Vite 7.2、TailwindCSS 4.1、TypeScript ~5.9.3 | 第 1 课：以 `package.json` 为唯一事实来源 |
| API 自动生成 | `package.json` 的 `openapi:generate` 脚本从 `http://localhost:8080/v3/api-docs` 拉文档，用 typescript-axios 生成到 `src/api/generated` | 第 2 课：前端与 Java 后端（8080）的契约是怎么自动同步的 |
| 页面地图 | `src/pages/` 下 30+ 页面：`CourseListPage`、`EbookReaderPage`、`GradingSubmitPage`、`SchedulePage`…… | 第 3 课：按页面文件反推业务模块 |
| API 分层 | `src/api/` 下手写层（`index.ts`、`websocket.ts`、`rtcSignaling.ts`）与 `generated/` 自动层并存 | 第 2 课：哪些代码该手写、哪些该生成 |
| 状态管理 | `src/stores/useReaderSettingsStore.ts`（Zustand）+ `src/context/`（React Context） | 第 3 课：什么时候用 Zustand，什么时候 Context 够用 |
| 实时通信 | `@stomp/stompjs`（WebSocket）+ `livekit-client`（RTC）+ 自写 `rtcSignaling.ts` | 第 4 课：AI 对话与直播间怎么连后端 |
| 可视化编排 | `@xyflow/react` + `dagre` 工作流画布 | 第 5 课：把后端工作流画成节点图 |
| 富文本 | Tiptap 全家桶 + KaTeX 数学公式 | 第 5 课：编辑器与公式渲染 |

## 课程大纲

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 1 课 | 读底座：package.json 不说谎 | 技术栈全景表 |
| 第 2 课 | API 层：接口是生成出来的 | 契约同步链路图 |
| 第 3 课 | 30+ 页面的路由地图与状态管理 | 业务模块索引表 |
| 第 4 课 | 实时通信：WebSocket 与 RTC | 通信链路图 |
| 第 5 课 | 复杂交互：工作流画布与富文本 | 一个自己改的真实页面 |

> 章节页编写中，发布后补逐课链接。

## FAQ

**Q：要先学 Java 后端课吗？**  
不强制，但第 2 课的 OpenAPI 链路会指向后端的 8080 服务，学过后端课理解更深。

**Q：要跑起来吗？**  
需要 Node.js 环境；API 生成脚本要后端在本地 8080 起着才有实时文档，没起也能用已生成的 `src/api/generated` 读代码。

---

**相邻内容**：[AI 后端实战课（Java）](/projects/ai-coding/server/java/) · [PHP 后端实战课](/projects/ai-edu/server/php/) · [课程总览](/projects/courses/)
