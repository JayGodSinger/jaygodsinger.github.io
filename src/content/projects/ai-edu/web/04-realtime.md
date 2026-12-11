---
title: "第 4 课｜实时通信：WebSocket 与 RTC"
published: 2026-12-10
order: 154
draft: true
description: "AI Web 前端课第 4 课：STOMP over WebSocket 与 LiveKit RTC 的真实接入。"
tags: [课程, AI编程, React, 第4课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/web/" }]
---

## 本课目标

分清两种「实时」：消息推送走 WebSocket，音视频走 RTC——它们在一个真实项目里各就各位。

## 真实证据

`AiPad-web` 的依赖和手写层：

- `@stomp/stompjs`：STOMP over WebSocket。为什么加 STOMP？因为裸 WebSocket 没有「订阅哪个频道」的语义，STOMP 给消息加了 pub/sub 的路由规则
- `livekit-client` + 自写 `rtcSignaling.ts`：音视频（AI 直播课/连麦）走 LiveKit，信令单独封装
- `hls.js` / `artplayer`：点播是另一条线，用 HLS 拉流

## 一个文件一件事

`src/api/` 下 `websocket.ts` 与 `rtcSignaling.ts` 分开，不是巧合：

```
websocket.ts   ← 订阅/推送业务消息（公告、批改进度）
rtcSignaling.ts← 建立音视频连接的握手信令
```

混在一个文件里，是实时代码腐化的第一步。

## 给 AI 的正确姿势

```
项目已有 STOMP 连接封装（src/api/websocket.ts）。
我要订阅 /topic/grading/{userId} 频道并在收到消息时更新页面。
要求：复用现有连接，不要新建客户端，告诉我断线重连由谁负责。
```

「复用现有连接 + 问清重连归属」这两句，能挡掉 AI 生成的 80% 重复连接 bug。

## 交付物

- 画出你项目里「消息流」与「媒体流」两条链路的走向图

## 下一课

第 5 课：工作流画布与富文本两座大山。
