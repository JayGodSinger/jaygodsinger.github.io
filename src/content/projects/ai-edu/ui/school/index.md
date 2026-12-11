---
title: "学校管理后台 UI 设计：从教材结构到系统设置的九堂课"
published: 2026-12-11
order: 210
description: "智慧校园学校端管理后台的 UI 设计课：以真实旧后台（CI3 多页应用，42 个 Controller）与 NovaCloudEdu-web 新端为参照，讲整体框架、列表范式、章节树编辑、题库、班级学员、商城运营、统计与权限。"
tags: [课程, UI设计, 管理后台, 智慧校园]
status: "developing"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [
  { label: "学生平板 UI 课", value: "/projects/ai-edu/ui/app/" },
  { label: "管理后台实战课", value: "/projects/ai-edu/admin/" }
]
---

# 学校管理后台 UI 设计课

**课程定位**：学校管理后台是智慧校园的**内容资产中台**——教材、章节、知识点、题库都从这里生产，学生端和教师端只是消费它。课程以真实旧后台（`school/admin`，CI3 服务端渲染、42 个 Controller）为参照，面向 NovaCloudEdu-web（React/Vite）的重构设计。

**参照物**：两张真实截图——整体框架（左侧导航 + 顶部三级筛选 + 章节列表）与章节树编辑（拖拽排序 + 关联知识点）。

## 与学生端课的分工

| | [学生平板 UI 课](/projects/ai-edu/ui/app/) | 本课 |
|---|---|---|
| 用户 | 学生（高频、单任务） | 学校管理员/运营（低频、多任务） |
| 布局 | 竖屏单列、一次一屏 | 左导航 + 筛选区 + 表格/树 |
| 核心矛盾 | 专注与克制 | 数据密度与操作效率 |
| 组件体系 | tdesign 移动端 | 表格、树、表单、弹窗 |

## 课程大纲（由浅入深）

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 1 课 | [设计原则与视觉规范](/projects/ai-edu/ui/school/01-design-tokens/) | 后台 token 表 |
| 第 2 课 | [整体框架：导航壳与登录](/projects/ai-edu/ui/school/02-shell/) | 框架线框 |
| 第 3 课 | [列表页通用范式](/projects/ai-edu/ui/school/03-list-pattern/) | 列表页模板 |
| 第 4 课 | [教材结构与章节树](/projects/ai-edu/ui/school/04-chapter-tree/) | 章节树规范 |
| 第 5 课 | [知识点与题库管理](/projects/ai-edu/ui/school/05-knowledge-question/) | 题库线框 |
| 第 6 课 | [班级与学员管理](/projects/ai-edu/ui/school/06-class-student/) | 班级页线框 |
| 第 7 课 | [积分商城与订单运营](/projects/ai-edu/ui/school/07-mall-operation/) | 商城线框 |
| 第 8 课 | [统计分析工作台](/projects/ai-edu/ui/school/08-dashboard/) | 图表页规范 |
| 第 9 课 | [系统设置、权限与重构衔接](/projects/ai-edu/ui/school/09-settings-rbac/) | 权限模型图 |

## 适合谁 / 不适合谁

适合：要设计教育中后台的设计师、接手旧后台重构的前端（本课给「为什么长这样」和「该改成什么样」）。

不适合：纯 CRUD 编码——代码层面的拆解在[管理后台实战课](/projects/ai-edu/admin/)。

---

**相邻内容**：[学生平板 UI 课](/projects/ai-edu/ui/app/) · [管理后台实战课](/projects/ai-edu/admin/) · [Java 后端课](/projects/ai-coding/server/java/)
