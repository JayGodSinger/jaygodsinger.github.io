---
title: "管理后台实战课：28 个管理页是怎么组织的"
published: 2026-12-10
order: 160
description: "以 AiPad-web 内置管理后台的真实 28 个管理页为案例：Dashboard、课程、试卷、工作流、爬虫配置……看一个教育后台是怎么长出来的，而不是画出来的。"
tags: [课程, AI编程, React, 管理后台]
status: "developing"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [
  { label: "Web 前端课", value: "/projects/ai-edu/web/" },
  { label: "课程总览", value: "/projects/courses/" }
]
---

# 管理后台实战课

**课程定位**：`AiPad-web/src/pages/admin/` 下躺着 28 个真实管理页——从用户、课程、试卷，到 MCP Server、爬虫配置、PPT 生成。这门课拿它当解剖标本，讲清楚一个「越用越重」的后台是怎么保持不散架的。

## 真实页面全景

按业务职能分组（全部来自 `src/pages/admin/` 实际文件）：

| 分组 | 真实页面 |
|---|---|
| 内容运营 | CourseManagement、BookManagement、DailyWord、DailyArticle、Announcement、Banner、Post |
| 教学闭环 | ExamPaper、ExamTemplate、Question、GradingDashboard、ClassManagement、TeacherManagement |
| 用户与商业化 | UserManagement、OrderManagement、MembershipManagement、GroupManagement |
| AI 与工具 | AiAssistantManagement、KnowledgeBaseManagement、McpServerManagement、WorkflowManagement、PptGenerator/PptEditor/PptTemplate |
| 系统运维 | ScraperConfig、ScraperTask、FeedbackManagement、Dashboard |

## 课程大纲

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 1 课 | 后台的骨架：布局、路由与权限分区 | 后台结构图 |
| 第 2 课 | 一个标准 CRUD 管理页的解剖 | 自己写一个管理页 |
| 第 3 课 | Dashboard 是怎么算出来的 | 数据面板页 |
| 第 4 课 | 特殊页：工作流编排与 PPT 编辑器 | 复杂页面读法 |

> 章节页编写中，发布后补逐课链接。

## FAQ

**Q：管理后台要单独建项目吗？**  
这个真实项目选择了「用户端 + 管理端同仓」：登录角色决定进哪一区。省掉一套工程化重复建设，代价是包体变大——课程里讲这个权衡。

---

**相邻内容**：[Web 前端实战课](/projects/ai-edu/web/) · [Java 后端课](/projects/ai-coding/server/java/)
