---
title: "第 2 课｜一个标准 CRUD 管理页的解剖"
published: 2026-12-10
order: 162
draft: true
description: "管理后台课第 2 课：以 BannerManagementPage 为例拆标准管理页五件套。"
tags: [课程, AI编程, React, 第2课]
status: "planning"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/admin/" }]
---

## 本课目标

读完一个管理页，就能复制出第 N 个——管理后台的本质是「模式复用」。

## 五件套解剖法

打开任意一个管理页（如 `BannerManagementPage.tsx`、`AnnouncementManagementPage.tsx`），问五个问题：

1. **列表数据从哪来**——通常对应 `src/api/generated` 里生成的接口
2. **筛选用什么状态**——受控组件 + URL 参数还是组件 state
3. **表单怎么弹**——新增/编辑共用一个 Drawer/Modal 还是分开
4. **删除有没有二次确认**——教育数据删错是要出事故的
5. **成功后刷新什么**——只刷列表还是连带统计

## 用 AI 批量生成的正确姿势

```
参考 src/pages/admin/BannerManagementPage.tsx 的结构，
为"标签管理"生成一个管理页：列表 + 搜索 + 新增/编辑抽屉 + 删除确认。
要求：接口从 generated 里选，样式与现有页面一致。
```

**给参照物**是让 AI 生成页面不跑偏的唯一秘诀。

## 交付物

- 用参照物方式生成一个新管理页，并与老页面对比风格一致性

## 下一课

第 3 课：Dashboard 的数据是怎么算出来的。
