---
title: "第 6 课｜订单闭环：从确认下单到支付回调"
published: 2026-12-10
order: 146
description: "PHP 后端实战课第 6 课：沿着 ThinkPHP 真实订单链路，看清课程/教务来源分流、下单校验、支付前检查与支付成功扩展点。"
tags: [课程, AI编程, PHP, ThinkPHP, 第6课]
status: "published"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/server/php/" }]
draft: false
---

## 本课目标

把一门课变成一笔可支付订单，再沿着真实代码走到支付成功之后。

这一课要回答四个问题：课程订单和教务订单在哪里分家？下单时拦住了什么？付款前又复查了什么？支付成功回调里那个 `return true` 到底是可爱的扩展点，还是危险的反例？

## 真实代码证据

**1. 下单入口在控制器层就分成两条来源**

`server/php/thinkphp/app/api/controller/course/Order.php:21-52` 的 `buy()`：

- `:24-26` 读取参数、调用 `CourseModel::getOrderCourseListByNow($params)`，然后 `getUser()` 强制登录；
- `:28-30` 实例化 `CourseOrderSettledService` 并 `settlement()`；
- `:31-36` GET 请求返回 `orderInfo`、`balance` 和订阅消息模板；
- `:38-45` POST 请求检查错误后 `createOrder($orderInfo)`；
- `:47-51` 返回 `order_id`、`order_type = OrderTypeEnum::MASTER`、`order_source = OrderSourceEnum::COURSE`。

`eduBuy()` 在 `:57-85` 几乎是同一套流程，但换成 `EduOrderSettledService`，返回的 `order_source` 是 `OrderSourceEnum::EDU`（`:84`）。**业务代码复用了，来源在入口处分流。**

**2. 商品快照来自真实课程模型**

`server/php/thinkphp/app/api/model/course/Course.php:98-115` 的 `getOrderCourseListByNow()` 把课程包装成订单商品：

- `:106-109` 设 `total_num = 1`、`product_price = course_price`；
- `:110` 用 `helper::bcmul()` 算 `total_price`；
- `:112` 把 `course_id` 映射成 `product_id`。

后面所有订单服务都不再关心「这是一门课」，只处理 `product_id` / `total_num` / `total_price`。这就是商品抽象在真实项目里的样子。

**3. 订单来源和订单类型是两套枚举，别混用**

`server/php/thinkphp/app/common/enum/order/OrderSourceEnum.php:10-15`：`COURSE = 10`，`EDU = 30`。

`server/php/thinkphp/app/common/enum/order/OrderTypeEnum.php:12-17`：`MASTER = 10`，`BALANCE = 20`，`POINTS = 30`。

回头看 `Order.php:49-50` 和 `:83-84`：两个动作都返回 `OrderTypeEnum::MASTER`，但来源不同。也就是说，只判断 `order_type` 无法区分课程订单和教务订单，必须看 `order_source`。

状态枚举也要按名字读，不要硬写数字：

- `app/common/enum/order/OrderStatusEnum.php:11-21`：进行中 10、已取消 20、待取消 21、已完成 30；
- `app/common/enum/order/OrderPayStatusEnum.php:12-16`：待支付 10、支付成功 20；
- `app/common/enum/order/OrderPayTypeEnum.php:12-16`：余额支付 10、微信支付 20。

**4. 结算服务挡掉「已下架」和「已购买」**

`server/php/thinkphp/app/api/service/order/settled/CourseOrderSettledService.php:16-24` 在构造时就把订单来源固定成 `OrderSourceEnum::COURSE`，`activity_id` 为 0。

`validateProductList()` 在 `:29-44` 做两道拦截：

- `:33-36`：`is_show != 0` 直接报「课程已下架」；
- `:37-41`：调用 `OrderModel::getOrderState($course['course_id'], $this->user, OrderSourceEnum::COURSE)`，`payStatus > 0` 时报「课程已购买」。

注意这里传的是 `COURSE` 来源。如果一张课程表同时承载 `course_type = 1/2`（第 4 课），教务订单走的是另一条来源，购买状态不能用同一个条件判断。

**5. 付款前还有第二道商品检查**

`server/php/thinkphp/app/api/service/order/checkpay/CourseCheckPayService.php:13-24` 先调 `checkOrderStatusCommon()`，再调 `checkProductStatus()`。

`checkProductStatus()` 在 `:29-43` 重新检查课程：商品为空、`is_show != 0`、`is_delete != 0` 任意一项成立，都返回「已下架」。

这说明「下单时检查过」不等于「付款时还有效」。用户把商品放进了待支付订单，几小时后再付款，课程可能已经下架或删除。

**6. 支付成功后才加真实销量**

`server/php/thinkphp/app/common/service/product/factory/CourseProductService.php:15-30` 的 `updateStockSales()`：

- `:21` 写的是 `['real_sales' => ['inc', $course['total_num']]]`；
- `:23` 用 `product_id` 定位课程；
- `:29` 非空时才批量更新。

销量增加发生在付款后，而且用的是订单商品数量，不是随便 `+1`。

**7. 支付成功回调目前是空实现**

`server/php/thinkphp/app/api/service/order/paysuccess/source/CoursePaySuccessService.php:13-16`：

```php
public function onPaySuccess($order)
{
    return true;
}
```

整个方法只有一行 `return true`。没有发课、没有发货通知、没有幂等判断。它是真实存在的扩展点，但还不是完整的业务实现。

## 真实项目里的坑/反例

**重点反例：支付回调空实现既是扩展点，也是风险。**

说它是扩展点，是因为它被放在 `paysuccess/source/` 下、按订单来源单独成类。通用支付代码可以只负责「订单已支付」这个事实，再交给课程来源类补课程专属动作；将来加发课、开通权限、发通知，不必改通用订单代码。

说它是风险，是因为 `CoursePaySuccessService.php:15` 无条件 `return true`。如果上层把这个 `true` 当成「课程业务已处理完成」的信号，就会出现：

- 订单已付款，但课程访问权限没有被开通；
- 重复回调没有幂等保护，可能重复处理同一笔订单；
- 支付成功通知缺失，用户只看到钱扣了；
- 把销量更新塞进这个钩子又没做幂等，重复回调会把 `real_sales` 加多次。

所以正确理解是：**这个空方法留出了扩展位置，不代表业务已经闭环。** 它的存在提醒我们：支付成功不是终点，「支付成功之后做什么」必须显式实现并测试。

另外两个坑：

- `Order.php:49` 和 `:83` 都返回 `OrderTypeEnum::MASTER`。如果下游只看订单类型，会把课程订单和教务订单混在一起。
- 结算校验 `CourseOrderSettledService.php:29-44` 和付款校验 `CourseCheckPayService.php:29-43` 的规则不完全一样：前者查「已购买」，后者查「已删除」。不要以为过了一道门就万事大吉。

## 动手任务

1. 在纸上画出一条课程购买链路，按顺序标出这五个真实文件：`app/api/controller/course/Order.php`、`app/api/model/course/Course.php`、`app/api/service/order/settled/CourseOrderSettledService.php`、`app/api/service/order/checkpay/CourseCheckPayService.php`、`app/api/service/order/paysuccess/source/CoursePaySuccessService.php`。
2. 给 `CoursePaySuccessService::onPaySuccess()` 写一份「上线前补齐清单」，至少包含幂等、课程权限开通、成功通知三项，并说明每一项应该放在哪一层。
3. 复制下面提示词，让 AI 输出审查清单，而不是直接改你的项目文件。

```text
请基于 server/php/thinkphp 现有订单链路，帮我写一份「课程购买闭环」审查清单：
1. 从 app/api/controller/course/Order.php::buy 开始，列出 settlement、createOrder、checkpay、paysuccess 四个阶段对应的真实文件；
2. 明确标出哪些判断使用 OrderSourceEnum::COURSE，哪些使用 ::EDU；
3. 针对 CoursePaySuccessService::onPaySuccess 只有 return true 的现状，列出至少 3 个直接上线的风险，并说明应在哪一层补；
4. 不要新增支付渠道，不要改数据库字段，不要编造不存在的文件。
```

## 交付物

- 一张订单状态小抄：订单状态、支付状态、支付方式、订单来源、订单类型各举一个真实枚举值和行号。
- 一份「下单 vs 付款前」校验对比表，至少写出两条不同规则。
- 一段针对空支付回调的审查结论：说清它为什么是扩展点，以及为什么不能直接当完成态。

## 课程回顾：六课把教育后端跑通

六课连起来看：前面 01-03 课先把 ThinkPHP 工程结构、请求入口和统一响应跑通；第 4 课进入真实课程域，理解 `course_type = 1/2` 的分流、模型关联和前后台边界；第 5 课给接口加上门禁，学会用 `app_id`、token、操作日志和权限校验保护请求；第 6 课把课程变成订单，看清来源枚举、双重校验、销量更新，以及支付成功回调这个「留白但不等于完成」的扩展点。

如果你是从 Java 后端课平行看过来的，会发现两边解决的是同一类问题：分层、接口、数据、鉴权、业务闭环。只是 ThinkPHP 用基类和 Service 子类表达，Java 用 DDD 分层和 Application Service 表达。

继续逛：

- [PHP 课程主页](/projects/ai-edu/server/php/)
- [Java 后端课](/projects/ai-coding/server/java/)
- [课程总览](/projects/courses/)
- [留言板](/guestbook/)
