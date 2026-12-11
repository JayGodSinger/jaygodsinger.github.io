---
title: "第 2 课｜core 层：网络、存储、主题三件套"
published: 2026-12-10
order: 172
draft: true
description: "AI 平板端课第 2 课：lib/core 下 network/storage/theme/constants 的横向服务层。"
tags: [课程, AI编程, Flutter, 第2课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/pad/" }]
---

## 本课目标

features 是纵向业务，core 是横向服务——两层一纵一横，撑起整个 App。

## 真实结构

```
lib/core/
├── network/   ← dio 配置、拦截器、nova_api 接入
├── storage/   ← flutter_secure_storage 等本地存储封装
├── database/  ← 本地库
├── theme/     ← 全 App 主题
├└ constants/ ← 全局常量
```

## 网络层的三条纪律

1. **Token 走 secure_storage**，不进 SharedPreferences——教育 App 有未成年人数据，敏感度要高看
2. **nova_api 统一出口**：所有请求过同一个封装，拦截器里集中处理鉴权头、错误码、刷新逻辑
3. **feature 不准私自 new Dio**——发现 feature 里出现裸网络调用就是架构违规

## 主题层为什么也在 core

23 个模块如果各自定义颜色，App 就是 23 种蓝。theme 集中在 core，tdesign_flutter 的组件规范打底，视觉才能统一。

## 交付物

- 检查你项目的网络调用有几个出口，收敛到 1 个

## 下一课

第 3 课：API 生成层，和 Java 后端课会师。
