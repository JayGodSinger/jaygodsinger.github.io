---
title: "第 5 课｜鉴权与审计：请求进来先过三道门"
published: 2026-12-10
order: 145
description: "PHP 后端实战课第 5 课：拆解 ThinkPHP 双基类鉴权，搞清 app_id、token、操作日志与权限校验的真实顺序。"
tags: [课程, AI编程, PHP, ThinkPHP, 第5课]
status: "published"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/server/php/" }]
draft: false
---

## 本课目标

搞清楚「为什么同一个项目里，学生端接口可以游客访问，后台接口却必须登录」。

答案不在每个控制器里，而在两个基类：`app\api\controller\Controller` 管应用与用户，`app\shop\controller\Controller` 管商家登录、日志和权限。这一课把它们的初始化顺序拆开看，并学会用 `getUser($is_force)` 决定接口是强制登录还是可选登录。

## 真实代码证据

**1. 后台基类把三件事串成一条固定流水线**

`server/php/thinkphp/app/shop/controller/Controller.php:45-55` 的 `initialize()` 依次执行：

1. `getRouteinfo()`：算出当前路由；
2. `checkLogin()`：验证登录状态；
3. `saveOptLog()`：写操作日志；
4. `checkPrivilege()`：校验页面权限。

顺序不是随意排的。先登录才有 `$this->store['user']['shop_user_id']`，日志才能记下「谁干的」；日志在权限校验之前写，所以被拒绝的访问也会留下痕迹。

**2. 路由信息是鉴权和日志的共同钥匙**

`app/shop/controller/Controller.php:75-87` 把控制器名和方法名拼成 `$this->routeUri`，形如 `/course/course/index`。同一个值随后被三处使用：

- `:94-97` 判断是否命中 `allowAllAction` 白名单；
- `:66` 传给 `AuthService::checkPrivilege()` 做权限判断；
- `:147` 和 `:151` 写进日志的 `url` 与菜单标题。

所以后台新增接口时，路由命名本身就是权限配置的一部分。

**3. 后台 token 校验包含「应用」维度**

`app/shop/controller/Controller.php:92-123` 的处理链是：

- 先读 header 里的 `token`，没有再读请求参数 `:98-101`；
- 调用 `checkToken($token, 'shop')`，并要求 `type === 'shop'`：`:105-111`；
- 再用 `UserModel::getUser($data)` 找用户，找不到直接抛异常 `:112-114`；
- 最后把 `shop_user_id`、`user_name` 和 `app` 信息塞进 `$this->store`：`:116-122`。

这不是单纯的「用户名密码登录」，而是「某个应用下的商家用户」。日志里的 `app_id` 也来自这里（`:152`）。

**4. 操作日志记录了什么，以及什么时候不记**

`app/shop/controller/Controller.php:128-153`：

- `:130-136`：没有登录用户就不写；
- `:138-141`：读取 `store` 配置，只有 `is_get_log` 为真才记录 GET 请求；
- `:142-153`：写入 `shop_user_id`、`ip`、`request_type`、`url`、请求参数 JSON、浏览器、UA、菜单标题和 `app_id`。

这里的请求参数用 `JSON_UNESCAPED_UNICODE` 保存，中文不会被转义成 `\uXXXX`，排查问题更方便。

**5. API 基类先校验应用，再决定要不要用户**

`server/php/thinkphp/app/api/controller/Controller.php:24-30` 的 `initialize()` 只做两件事：`getAppId()` 和 `checkWxapp()`。

- `:35-41`：缺少 `app_id` 直接抛异常；
- `:46-58`：应用不存在、已回收/删除、已过期，分别拒绝。

注意：API 基类这里**没有**自动解析 token。是否要用户，由具体动作自己调用 `getUser()` 决定。

**6. `getUser($is_force)` 是可选登录与强制登录的开关**

`app/api/controller/Controller.php:63-81`：

- 没传 token：`$is_force = true` 时抛异常，否则 `return false`；
- token 找不到用户：同样按 `$is_force` 决定抛错还是返回 `false`；
- 用户已删除：无论是否强制，都抛 `code = -2`。

**7. 试卷控制器把两种策略放在同一个文件里**

`server/php/thinkphp/app/api/controller/paper/Paper.php`：

- `:19` 首页 `index()` 用 `getUser(false)`；
- `:41` 详情 `detail()` 也用 `getUser(false)`；
- `:52` `startAnswer()` 用 `getUser()`；
- `:66` `submitAnswer()` 用 `getUser()`；
- `:94-95` `resultAnswer()` 先取 `$user = $this->getUser()`，随后又把 `getUser()` 的结果传给模型。

这个文件的规律很清晰：**看可以匿名，答必须登录**。第 4 课课程详情里的 `getUser(false)` 也是同一套用法。

## 真实项目里的坑/反例

**坑一：两个基类的 token 来源不同。**

后台 `app/shop/controller/Controller.php:98-101` 是 header 优先、参数兜底；API `app/api/controller/Controller.php:65` 只从 `request->param('token')` 读。把后台的调用习惯搬到 API，客户端把 token 放在 header 里就会一律变成「缺少 token」。

**坑二：`getUser(false)` 返回的是 `false`，不是空数组。**

`app/api/controller/Controller.php:69` 和 `:75` 都明确 `return false`。拿到返回值后如果直接写 `$user['user_id']`，游客请求会报错。正确做法是先判断 `$user`，像 `app/api/model/course/Course.php:70-82` 那样在 `if ($user)` 里补收藏和购买状态。

**坑三：`resultAnswer()` 重复解析用户。**

`app/api/controller/paper/Paper.php:94-95` 连续调用两次 `getUser()`，但只把第一次结果放进 `$user` 返回。功能上能跑，但重复校验、两次结果一旦不一致就会埋雷。练习时应当改成复用同一个 `$user`。

**坑四：日志直接读 `$_SERVER['HTTP_USER_AGENT']`。**

`app/shop/controller/Controller.php:150` 没有兜底。HTTP 客户端没带 UA 时，在严格报错环境下会产生通知。写自己的审计代码时，用 `input('server.HTTP_USER_AGENT', '')` 或等价方式更安全。

## 动手任务

1. 制作一张「接口登录策略表」：至少列出 `Paper::index`、`Paper::startAnswer`、`Paper::resultAnswer`、`Course::detail`（第 4 课）四个动作，标出它们是 `getUser(false)` 还是 `getUser()`，并写出对应行号。
2. 在后台新建任意接口前，先回答三个问题：`routeUri` 会是什么？它是否需要进 `allowAllAction`？操作日志里的 `title` 能不能通过 `getAccessNameByPath()` 找到？
3. 复制下面提示词，让 AI 只做审查，不许它重写基类。

```text
请审查 server/php/thinkphp/app/api/controller/paper/Paper.php：
1. 逐个动作列出它调用 getUser(false) 还是 getUser()，并标注行号；
2. 说明哪些请求必须带 token，哪些可以不带；
3. 指出 resultAnswer($paper_id) 里重复调用 getUser() 的问题，给出最小改法；
4. 不要新增 token 解析逻辑，不要修改 app/api/controller/Controller.php。
```

## 交付物

- 一份包含至少 4 个真实接口的登录策略表，带 `路径:行号`。
- 一段后台接口上线检查清单：白名单、权限记录、操作日志开关三项缺一不可。
- 一条修正建议：说明 `Paper::resultAnswer()` 为什么要复用 `$user`，而不是调用两次 `getUser()`。

## 下一课

第 6 课：[订单闭环：从确认下单到支付回调](/projects/ai-edu/server/php/06-order-checkout/)。我们会把课程变成商品，看 `COURSE` 与 `EDU` 两种来源如何一路走到支付成功。
