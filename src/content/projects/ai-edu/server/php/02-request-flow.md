---
title: "第 2 课｜跟着一次请求走完全链路"
published: 2026-12-10
order: 142
description: "PHP 后端实战课第 2 课：用真实路由和课程控制器串起 ThinkPHP 单入口、多应用、基类初始化、模型查询与响应。"
tags: [课程, AI编程, PHP, ThinkPHP, 第2课]
status: "published"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/server/php/" }]
draft: false
---

## 本课目标

把一次 HTTP 请求拆成五段：入口 → 路由 → 应用基类 → 控制器动作 → 模型与响应。

读完你要能回答：`GET /api/learning-plan/plans` 为什么能落到 `app/api/controller/LearningPlan.php::getPlans()`？`Course::list()` 又为什么在调用模型前先改请求参数？

## 真实代码证据

**1. 入口阶段：所有请求先过 `public/index.php`**

`server/php/thinkphp/public/index.php:15-24` 的顺序是：

```text
:15  require vendor/autoload.php
:18  $http = (new App())->http
:20  $response = $http->run()
:22  $response->send()
:24  $http->end($response)
```

解释：这里没有业务判断。它只负责把请求交给框架，并把响应送回去。排查「接口 404」时先看入口是否存在；排查「返回值格式不对」时再往后看控制器。

**2. 路由阶段：路由组给出应用、控制器、动作**

`server/php/thinkphp/route/app.php:19-35` 定义：

- `:20` `Route::group('api/learning-plan', function () { ... })`
- `:26` `Route::get('plans', 'api/LearningPlan/getPlans')`
- `:30` `Route::post('update-task-status', 'api/LearningPlan/updateTask-status')`

解释：路由目标 `api/LearningPlan/getPlans` 可以拆成应用 `api`、控制器 `LearningPlan`、动作 `getPlans`。对应文件是 `server/php/thinkphp/app/api/controller/LearningPlan.php`，类声明在 `:10`，动作在 `:144-162`。注意 `:30` 的路由目标是 `updateTask-status`，而同文件 `:190` 的方法是 `updateTaskStatus()`；这是一个需要实测的映射差异，不要把它当成标准写法，读代码时要同时核对路由目标和方法名。

**3. 基类阶段：动作执行前先校验应用**

`server/php/thinkphp/app/api/controller/Controller.php:24-30` 的 `initialize()` 调用 `getAppId()` 和 `checkWxapp()`：

- `:35-41`：请求缺少 `app_id` 就抛 `BaseException`；
- `:46-58`：应用不存在、已回收/删除、已过期，分别拒绝。

解释：控制器动作里的业务代码还没开始时，`app_id` 已经先被检查了。这解释了为什么很多接口文档把 `app_id` 当必填参数，而不是业务字段。

**4. 控制器阶段：课程列表先补参数再问模型**

`server/php/thinkphp/app/api/controller/course/Course.php:17-25` 的 `list()`：

- `:20` 新建 `CourseModel`；
- `:21` 用 `$this->postData()` 取参数；
- `:22` 写死 `$data['course_type'] = 1`；
- `:23` 调用 `$model->getList($data)`；
- `:24` 用 `$this->renderSuccess('', compact('list'))` 返回。

`:30-38` 的 `lists()` 结构几乎一样，只在 `:35` 把 `course_type` 改成 `2`。解释：学生端「课程」与「课外辅导」共用控制器逻辑，靠入口动作注入业务身份。不要把这个写死值当成前端传错参数。

**5. 模型阶段：过滤条件落在查询里**

`server/php/thinkphp/app/api/model/course/Course.php:22-40`：

- `:25-27` 有 `category_id` 时加分类过滤；
- `:28-30` 有 `search` 时按 `title` 模糊匹配；
- `:31-38` 固定排序、关联 `image`、按 `course_type` / `is_show` / `is_delete` 过滤，并用 `paginate($data)` 分页。

解释：控制器决定「这次查询是哪类课程」，模型决定「哪些课程允许被查出来」。把过滤写在模型里，两个入口动作就能复用同一套规则。

**6. 响应阶段：同一个文件里也有失败分支**

`server/php/thinkphp/app/api/controller/course/Course.php:54-64` 的 `sectionDetail()`：

- `:56` 用 `$this->getUser(false)` 取可选用户；
- `:59` 调章节模型 `getDetail()`；
- `:61` 成功时 `renderSuccess('', compact('detail'))`；
- `:63` 失败时 `renderError($model->getError() ?: '查看失败')`。

解释：第 3 课会系统拆 `{ code, msg, data }`。这里先记住：成功和失败都由控制器显式决定，不是框架自动包装。

## 动手任务

1. 画一张五段链路表，字段为：阶段、文件路径、行号、关键变量或方法、作用。
2. 用 `route/app.php:26` 的 `api/LearningPlan/getPlans` 反查控制器文件与动作，再写出 `getPlans()` 里模型调用的起止行。
3. 复制下面提示词给 AI，要求它按证据追踪，不许补不存在的方法：

```text
请沿 server/php/thinkphp 的真实代码追踪 GET /api/learning-plan/plans：
1. public/index.php 哪几行完成入口执行？按顺序列出。
2. route/app.php 哪一行定义这条路由？目标字符串如何拆成应用、控制器、动作？
3. app/api/controller/Controller.php 的 initialize() 在动作前检查了什么？给出路径:行号。
4. app/api/controller/LearningPlan.php 的 getPlans() 在哪几行？它调用的模型方法是什么？
5. 对照 app/api/controller/course/Course.php:17-25，说明课程列表在调用模型前多做了一步什么。
6. 不要读取 .env，不要假设数据库内容，不要新增路由或控制器。
```

## 交付物

- 一张至少 5 行的请求链路表，每行都有 `路径:行号`。
- 一段说明：`api/LearningPlan/getPlans` 如何映射到 `app/api/controller/LearningPlan.php::getPlans()`。
- 一张对比表：`Course::list()` 与 `Course::lists()` 的共同点、差异点、模型复用点。

## 下一课

第 3 课：[统一响应：code、msg、data 到底从哪来](/projects/ai-edu/server/php/03-unified-response/)。我们会把 `renderJson` / `renderSuccess` / `renderError` 拆开，并逐个控制器核对。
