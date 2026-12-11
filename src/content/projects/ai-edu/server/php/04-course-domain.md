---
title: "第 4 课｜课程域：同一张课程表，两种业务身份"
published: 2026-12-10
order: 144
description: "PHP 后端实战课第 4 课：从 ThinkPHP 真实课程模块出发，看懂课程类型分流、模型关联与前后台读写边界。"
tags: [课程, AI编程, PHP, ThinkPHP, 第4课]
status: "published"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/server/php/" }]
draft: false
---

## 本课目标

把「课程」这件事从数据模型讲到接口：学生端如何看到课程列表、详情和章节，后台又如何创建、上下架、删除同一门课。

这一课不画理想化架构图，直接跟着 `server/php/thinkphp` 里的真实代码走一遍：控制器怎么分流，模型怎么补字段，图片和章节怎么关联，后台管理为什么不能照抄学生端接口。

## 真实代码证据

**1. 课程类型在控制器入口就被分流**

`server/php/thinkphp/app/api/controller/course/Course.php:17-38` 里有两个方法：`list()` 把 `course_type` 写死为 `1`，`lists()` 写死为 `2`。两者都调用同一个 `CourseModel::getList($data)`，差别只在传进去的类型值。

这不是笔误。结合 `app/api/model/course/Course.php:32-38` 可以看到，查询时确实按 `course_type`、`is_show`、`is_delete` 过滤；也就是说「普通课程」和「课外辅导」共用一张表、一套查询逻辑，靠入口方法决定身份。

**2. 详情接口把「可选登录」写进参数**

`server/php/thinkphp/app/api/controller/course/Course.php:43-49` 调 `getDetail($course_id, $this->getUser(false))`；`sectionDetail()` 在 `:54-64` 同样用 `getUser(false)`，并且失败时回退到 `$model->getError() ?: '查看失败'`。

这里的 `false` 很关键：课程详情允许游客浏览，但登录用户能多拿到收藏状态、购买状态。这就是第 5 课要展开的鉴权策略，在这里先记住它的调用形状。

**3. 模型不是「表字段翻译器」**

`server/php/thinkphp/app/common/model/course/Course.php:11-15` 定义了表名 `course`、主键 `course_id`，以及追加字段 `isFree`、`sectionNum`、`start_time_text`、`end_time_text`。

- `:52-68` 的 `getIsFreeAttr()` 不是直接读 `is_pay` 字段，而是结合章节的 `is_see` 数量和 `is_pay` 算出 1/2/3/4 四种展示状态。
- `:74-80` 的 `getSectionNumAttr()` 现场统计未删除、未隐藏的章节数。
- `:117-120` 的 `section()` 关联也有过滤条件：`is_show = 0`、`is_delete = 0`，并按 `sort`、`section_id` 排序。

读这类模型时，重点不是「有哪些字段」，而是「哪些字段是算出来的、哪些关联是被过滤过的」。

**4. 章节和图片模型各管一段**

`server/php/thinkphp/app/common/model/course/CourseSection.php:11-15` 声明 `course_section` 表和 `section_id` 主键；`:52-62` 按 `start_time`、`end_time` 和当前时间算出 `status`（未开始 / 进行中 / 已结束）。状态是时间推导出来的，不一定要落库。

`server/php/thinkphp/app/common/model/course/CourseImage.php:10-22` 则只做一件事：把 `course_image.image_id` 关联到 `UploadFile.file_id`，并绑定 `file_path`、`file_name`、`file_url`。课程 banner 的图片地址就是这样拼出来的。

**5. 后台控制器是另一套入口**

`server/php/thinkphp/app/shop/controller/course/Course.php:13-130` 是后台课程管理：

- `index()` 和 `export()` 在 `:18-38` 同样写死 `course_type = 1`；
- `add()` / `edit()` 在 `:44-80` 的 GET 请求里返回分类树和讲师列表，POST 请求才写库；
- `state()` / `settop()` / `delete()` 在 `:94-128` 分别走 `setStatus()`、`setTop()`、`setDelete()`。

后台和前台共享的是领域模型，不是控制器。把学生端接口直接给后台复用，会丢掉分类、讲师这些管理页所需的数据，也会绕过后台基类的鉴权与审计（下一课讲）。

## 真实项目里的坑/反例

**坑一：`course_type` 的 1/2 是散落的魔法数字。**

它出现在 `app/api/controller/course/Course.php:22`、`:35`，`app/shop/controller/course/Course.php:23`、`:37`，还出现在 `app/api/model/course/Course.php:79`、`:83` 的购买来源判断里。如果以后要把「课外辅导」改成别的编号，搜索范围必须覆盖控制器、模型和订单链路，不能只改一个地方。

**坑二：`isFree` 这个名字具有误导性。**

`app/common/model/course/Course.php:52-68` 算出来的 `2` 其实表示「收费课程但有免费试看章节」，`3` 才表示纯收费。前端如果把 `isFree == 2` 当成全免费，就会误放章节。

**坑三：后台 banner 是「先删后建」。**

`app/shop/model/course/Course.php:89-99` 的 `addBanner()` 先 `$this->banner()->delete()`，再 `saveAll($data)`；`:45-48` 和 `:72-75` 又强制要求 banner 非空。编辑课程时如果你只传部分图片，结果是替换而不是追加。写接口文档时必须说明这一点，否则前端会以为可以增量更新。

## 动手任务

1. 打开 `server/php/thinkphp/app/api/controller/course/Course.php`，把 `list()`、`lists()`、`detail()`、`sectionDetail()` 四个动作抄成一张表：动作、是否写死 `course_type`、是否要求登录。
2. 打开 `app/common/model/course/Course.php`，找出三个「不是数据库原字段、而是模型算出来」的字段，并写出它们依赖的表字段。
3. 把下面这段提示词复制给 AI，让它按真实代码给你一份审查意见，不要让它凭空生成新架构。

```text
请阅读 server/php/thinkphp 里的课程模块，只基于现有文件回答：
1. app/api/controller/course/Course.php 的 list() 与 lists() 分别把 course_type 设成多少？对应哪个模型方法？
2. app/common/model/course/Course.php 里 isFree 的四种取值分别是怎么算出来的？
3. 如果我要给课程列表加「按讲师筛选」，应该改 app/api/model/course/Course.php 的哪一段？请给出修改点，不要新增 controller 方法，也不要改 course_type 的含义。
4. 最后列出这次改动可能踩到的两个真实项目坑。
```

## 交付物

- 一张学生端课程接口分流表（至少覆盖 `list`、`lists`、`detail`、`sectionDetail`）。
- 一段注释：说明 `course_type = 1` 与 `course_type = 2` 在订单链路里会对应不同来源（第 6 课验证）。
- 一份后台课程编辑检查清单：banner 必须传、上下架走 `state()`、删除是软删除。

## 下一课

第 5 课：[鉴权与审计：请求进来先过三道门](/projects/ai-edu/server/php/05-auth-audit/)。我们会看到 app_id、token、操作日志和权限校验是怎么在基类里串起来的。
