---
title: "老师后台 UI 设计：围绕教学动作的九堂课"
published: 2026-12-11
order: 240
description: "智慧校园教师端管理后台的 UI 设计课：以真实旧后台（CI3，24 个 Controller）为参照，讲整体框架、作业发布、组卷考试、班级学生、资源上课、课时积分与教师工作台。"
tags: [课程, UI设计, 管理后台, 教师端]
status: "developing"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [
  { label: "学生平板 UI 课", value: "/projects/ai-edu/ui/app/" },
  { label: "学校后台 UI 课", value: "/projects/ai-edu/ui/school/" }
]
---

# 老师后台 UI 设计课

**课程定位**：教师后台与学校后台是同源姊妹项目（同栈同库），但**服务对象完全不同**——学校管理员管内容资产（教材/题库/知识点），老师管**教学动作**（布置作业、组卷考试、带班看学生）。本课以真实旧后台（`teacher/admin`，CI3 多页应用、24 个 Controller）为参照，面向 NovaCloudEdu-web 教师端重构设计。

## 三端 UI 课的分工

| | [学生平板课](/projects/ai-edu/ui/app/) | [学校后台课](/projects/ai-edu/ui/school/) | 本课 |
|---|---|---|---|
| 用户 | 学生 | 学校管理员 | 授课教师 |
| 核心动作 | 学 | 管资产 | 教与批 |
| 数据范围 | 自己 | 全校 | **自己的班级** |
| 布局 | 竖屏单列 | 双列导航 + 密表格 | 轻导航 + 任务流 |

## 课程大纲（由浅入深）

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 1 课 | [教师视角的设计原则与规范](/projects/ai-edu/ui/teacher/01-design-tokens/) | token 表 |
| 第 2 课 | [整体框架：轻导航与登录](/projects/ai-edu/ui/teacher/02-shell/) | 框架线框 |
| 第 3 课 | [从列表到任务流](/projects/ai-edu/ui/teacher/03-task-flow/) | 任务流模板 |
| 第 4 课 | [作业发布与回收](/projects/ai-edu/ui/teacher/04-assignment/) | 作业流线框 |
| 第 5 课 | [组卷与考试](/projects/ai-edu/ui/teacher/05-test-paper/) | 组卷器规范 |
| 第 6 课 | [班级与学生管理](/projects/ai-edu/ui/teacher/06-class-student/) | 班级页线框 |
| 第 7 课 | [题库复用与学习资源](/projects/ai-edu/ui/teacher/07-question-resource/) | 资源页线框 |
| 第 8 课 | [课时、积分与开课](/projects/ai-edu/ui/teacher/08-class-hour/) | 课时页线框 |
| 第 9 课 | [教师工作台与统计](/projects/ai-edu/ui/teacher/09-dashboard/) | 工作台规范 |

## 适合谁 / 不适合谁

适合：设计教育中后台的设计师、做教师端重构的前端、想理解「同一份题库在两端权限不同」的人。

不适合：纯 CRUD 编码（看[管理后台实战课](/projects/ai-edu/admin/)）；没看过[学校后台课](/projects/ai-edu/ui/school/)第 1–3 课的，建议先补再进本课——通用范式不再重复。

---

**相邻内容**：[学校后台 UI 课](/projects/ai-edu/ui/school/) · [学生平板 UI 课](/projects/ai-edu/ui/app/) · [Java 后端课](/projects/ai-coding/server/java/)
