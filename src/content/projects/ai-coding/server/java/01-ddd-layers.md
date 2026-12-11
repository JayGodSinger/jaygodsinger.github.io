---
title: "第 1 课｜看懂一个真实后端：DDD 四层到底在干嘛"
published: 2026-12-10
order: 131
draft: true
description: "AI 后端实战课第 1 课：用 NovaCloudEdu 真实代码拆解 DDD 四层架构。"
tags: [课程, AI编程, Java, 第1课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-coding/server/java/" }]
---

## 本课目标

打开一个 1381 个文件的 Java 项目不再害怕——你知道每个文件该住在哪一层、为什么住在那。

## 用一个真实接口讲四层

以「获取轮播图列表」为例，一次请求在 NovaCloudEdu 里要穿过四层：

```
BannerController          ← 接口层：接 HTTP 请求，返回 JSON
  → BannerApplicationService  ← 应用层：编排业务步骤
    → Banner (entity)         ← 领域层：轮播图是什么、什么算"可见"
      → MyBatis Plus 映射      ← 基础设施层：真正去数据库查
```

关键代码（节选自 `interfaces/rest/banner/BannerController.java`）：

```java
@GetMapping("/list")
public BaseResponse<List<BannerListResponse>> getBannerList() {
    List<Banner> banners = bannerApplicationService.getVisibleBanners();
    return ResultUtils.success(bannerAssembler.toListResponses(banners));
}
```

控制器只做三件事：接请求 → 问应用层 → 把结果装回统一响应。**它不知道数据存在哪，也不该知道。**

## 为什么要分层（人话版）

- 换数据库时，接口层一行不用改
- 出 bug 时，你能立刻判断该去哪层找
- AI 改代码时，你可以说「只改应用层」，它就不会到处乱动

## 交付物

- 一张你自己画的四层架构图 + 一个真实接口在图上的完整路径

## 下一课

第 2 课：动手，用 AI 搭出第一个能跑的 Spring Boot 接口。
