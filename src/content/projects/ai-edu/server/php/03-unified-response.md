---
title: "第 3 课｜统一响应：code、msg、data 到底从哪来"
published: 2026-12-10
order: 143
description: "PHP 后端实战课第 3 课：拆解 JjjController 的 renderJson/renderSuccess/renderError，并用课程、分类、试卷、订单控制器核对真实用法。"
tags: [课程, AI编程, PHP, ThinkPHP, 第3课]
status: "published"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/server/php/" }]
draft: false
---

## 本课目标

把「统一响应」从口号变成可核对的字段契约：

- 知道 `code`、`msg`、`data` 三个字段由哪个方法生成。
- 知道成功与失败的默认 `code` 分别是多少。
- 能指出一个真实控制器动作每一次 `renderSuccess` / `renderError` 的行号。
- 能识别项目里没有统一到这套方法的写法，避免误判。

## 真实代码证据

**1. 响应基类定义了唯一的三字段结构**

`server/php/thinkphp/app/JjjController.php:2` 声明 `declare (strict_types=1);`。

`:15-18` 的 `renderJson($code = 1, $msg = '', $data = [])` 返回 `compact('code', 'msg', 'data')`。这不是字符串拼接，而是把三个局部变量打包成数组。

`:23-26` 的 `renderSuccess($msg = 'success', $data = [])` 调用 `json($this->renderJson(1, $msg, $data))`，成功 `code` 是 `1`。

`:31-34` 的 `renderError($msg = 'error', $data = [], $code = 0)` 调用 `json($this->renderJson($code, $msg, $data))`，默认失败 `code` 是 `0`。

解释：响应契约来自这里，不是来自某段文档注释。示例结构可以写成：

```json
{ "code": 1, "msg": "", "data": { "list": [] } }
```

其中 `code = 1` 与 `msg = ""` 对应 `renderSuccess('', compact('list'))`，`data.list` 对应 `compact('list')`。

**2. 课程控制器把列表、详情都装进同一个信封**

`server/php/thinkphp/app/api/controller/course/Course.php`：

- `:24` `renderSuccess('', compact('list'))`；
- `:37` 同样返回 `list`，但 `course_type = 2`；
- `:48` 返回 `detail`；
- `:61` 章节详情成功返回 `detail`；
- `:63` 失败时用模型错误或 `'查看失败'` 调 `renderError`。

解释：这些动作的业务数据不同，但外层字段完全一致。读接口时先看 `data` 里的键，不用每次重新猜外层结构。

**3. 分类控制器证明静态方法也能复用同一封装**

`server/php/thinkphp/app/api/controller/course/Category.php:16-20`：

- `:19` `CategoryModel::getList()` 是静态调用；
- `:20` 仍用 `renderSuccess('', compact('list'))` 返回。

解释：模型调用方式可以变，响应封装不必跟着变。统一响应收益就在这里：调用链再短，客户端拿到仍是同一套 `{ code, msg, data }`。

**4. 试卷控制器展示成功 / 失败成对出现**

`server/php/thinkphp/app/api/controller/paper/Paper.php:63-70`：

- `:66` 模型 `submitAnswer()` 为真时 `renderSuccess('提交成功')`；
- `:69` 为假时 `renderError($model->getError() ?: '提交失败')`。

`:90-96` 的 `resultAnswer()` 则在 `:96` 用 `compact('detail', 'user')` 返回两个数据键。

解释：`msg` 在这类动作里承担了用户提示职责；`data` 可以装多个键。不要为了「统一」把 `detail` 和 `user` 强行拼成一个新对象。

**5. 订单控制器展示同一信封下的不同 GET / POST 语义**

`server/php/thinkphp/app/api/controller/course/Order.php:31-51`：

- `:31-35` GET 请求返回 `orderInfo`、`balance`、`template_arr`；
- `:38-45` POST 请求先检查结算错误，再创建订单；
- `:47-51` 成功返回 `order_id`、`order_type`、`order_source`。

解释：同一个动作可以按请求方法返回不同 `data`，但外层仍由 `renderSuccess` / `renderError` 包裹。前端要按请求方法读 `data`，不能只按接口名缓存结构。

**6. 真实项目里存在另一套响应写法**

`server/php/thinkphp/app/api/controller/LearningPlan.php:161` 使用 `$this->success('获取学习计划列表成功', ['plans' => $plans])`，`:204` 使用 `$this->error('任务不存在')`。

但在已核对的 `server/php/thinkphp/app/JjjController.php:15-34` 与 `server/php/thinkphp/app/BaseController.php:12-49` 中，未找到 `success` / `error` 的定义。解释：这是真实项目里的写法差异，不要把它自动等同于 `renderSuccess` / `renderError`。本系列课程以 `JjjController` 三个 `render*` 方法作为统一响应基准，遇到其他写法先追方法来源。

## 动手任务

1. 建一张响应契约表，列为：方法、默认 `code`、默认 `msg`、`data` 生成方式、返回类型、证据行号。
2. 在 `Course.php`、`Category.php`、`Paper.php`、`Order.php` 中各找 1 处 `renderSuccess`，再各找 1 处 `renderError`（若该文件没有，写「无」并说明依据）。
3. 复制下面提示词给 AI，让它只做审查，不许改代码：

```text
请审查 server/php/thinkphp 的响应封装，只基于现有文件：
1. 根据 app/JjjController.php:15-34，列出 renderJson、renderSuccess、renderError 的默认值和返回结构。
2. 逐个统计 app/api/controller/course/Course.php、course/Category.php、paper/Paper.php、course/Order.php 中 renderSuccess / renderError 的出现行号。
3. 对照 app/api/controller/LearningPlan.php:161,204，指出它使用的 success/error 与 JjjController 的 render* 方法有什么不同；在 app/JjjController.php 与 app/BaseController.php 中找不到定义时，要明确说“未找到”，不要补写实现。
4. 不要读取 .env，不要新增文件，不要修改任何控制器。
```

## 交付物

- 一张 `{ code, msg, data }` 契约表，覆盖 `renderJson`、`renderSuccess`、`renderError`。
- 一份至少 4 个真实控制器的响应核对清单，每条带 `路径:行号`。
- 一条结论：为什么 `LearningPlan.php` 的 `success/error` 不能直接当作本课的统一响应范例。

## 下一课

第 4 课：[课程域：同一张课程表，两种业务身份](/projects/ai-edu/server/php/04-course-domain/)。我们会真正进入业务模块，看 `course_type = 1 / 2` 如何一路影响模型、章节和订单。
