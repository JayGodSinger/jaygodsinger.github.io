---
title: "PHP 后端实战课：用 ThinkPHP 把一个教育后端做出来"
published: 2026-12-10
order: 140
description: "以 server/php/thinkphp 这个真实教育后端为案例，用 AI 辅助读懂 ThinkPHP 多应用、路由、统一响应与课程域，并与 Java 后端课平行对照。"
tags: [课程, AI编程, PHP, ThinkPHP, 后端]
status: "published"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [
  { label: "Java 后端课", value: "/projects/ai-coding/server/java/" },
  { label: "课程总览", value: "/projects/courses/" },
  { label: "GitHub", value: "https://github.com/JayGodSinger" }
]
---

# PHP 后端实战课

**课程定位**：这不是「从零写一个玩具 ThinkPHP Demo」的课，而是拿 `server/php/thinkphp` 这个已经在教育产品里使用的后端做代码考古。你学会的是：打开一个真实 PHP 项目，沿着请求路径找到入口、路由、控制器、模型、响应封装和业务边界，并能用 AI 做有证据的修改建议。

它与 [AI 后端实战课（Java 版）](/projects/ai-coding/server/java/) 平行：Java 版看 DDD 四层，这一版看 ThinkPHP 的多应用与 MVC 落地。

## 交付物

学完你会带走：

- 一张「技术栈声明 vs 实际依赖」对照表，知道该信 README 还是 `composer.json`。
- 一条从 `public/index.php` 到控制器、模型、统一响应的真实请求链路图。
- 一份 `{ code, msg, data }` 响应契约表，能指出成功与失败分别在哪一行产生。
- 一张课程 / 讲师 / 试卷 / 订单 / 用户五域索引表，每域至少带一个 `路径:行号`。
- 一次 Swagger 命令验证记录，知道命令入口和版本门槛。

## 适合谁 / 不适合谁

适合：

- 学过 Java 后端课，想看同一个教育业务在 PHP 侧怎么落地的人。
- 会一点 PHP 语法，但没读完过完整后端项目的人。
- 想用 AI 辅助读真实代码，而不是让 AI 凭空发明架构的人。

不适合：

- 想从零安装一套全新 ThinkPHP 8 Demo、逐行敲 Hello World 的人：这里先读既有代码。
- 只想背「MVC 是什么」、不愿打开 `路径:行号` 核对的人。
- 不能接受项目里存在历史漂移和写法不一致的人：这门课会把它们摆出来。

## 这门课的真实案例

所有例子都来自 `server/php/thinkphp`，不虚构文件、数字或接口。

| 观察点 | 真实证据 | 课程里怎么用 |
|---|---|---|
| 技术栈漂移 | `server/php/thinkphp/README.md:1` 写 ThinkPHP 6.0，`:4` 写 PHP 7.1+；`composer.json:23-24` 实际要求 `php >=8.0.0`、`topthink/framework ^8.0`，`:25` 是 `topthink/think-orm ^3` | 第 1 课教你用 `composer.json` 作为安装基线，把 README 当历史文本，不盲目套旧版 API |
| 多应用 | `composer.json:37` 依赖 `topthink/think-multi-app`；`config/app.php:19` 设 `default_app = shop`，`:38` 设 `auto_multi_app = true` | 第 1、2 课解释为什么路由目标写成 `api/LearningPlan/getPlans`，以及 `api`、`shop` 等应用目录并存 |
| 命名空间自动加载 | `composer.json:49-54` 定义 PSR-4：`app\\` 映射到 `app` 目录，`extend/` 走 PSR-0 | 第 1 课解释 `app\api\controller\course\Course` 这类类名如何落到真实文件 |
| 单入口 | `public/index.php:15-24` 依次 require autoload、执行 `$http->run()`、`send()`、`end()` | 第 2 课把一次 HTTP 请求画成五段链路 |
| 路由组 | `route/app.php:19-35` 用 `Route::group('api/learning-plan', ...)` 组织 7 条计划接口；`:37-49` 是 Web 登录组 | 第 2 课从路由反查控制器方法，不靠猜 URL |
| 课程域 | `app/api/controller/course/Course.php:12-66` 有列表、教务列表、详情、章节详情；`app/api/controller/course/Category.php:11-20` 是分类入口 | 第 4 课拆 `course_type = 1 / 2` 分流与模型计算字段 |
| 讲师域 | `app/api/controller/lecturer/Lecturer.php:11-33` 只有 `list()` 与 `detail()`，都返回 `renderSuccess` | 第 4 课用它对照课程域：讲师接口更薄，业务复杂度在模型层 |
| 试卷域 | `app/api/controller/paper/Paper.php:11-97` 覆盖首页、列表、详情、开始答题、提交答题、结果 | 第 5 课用「看可匿名、答要登录」解释 `getUser(false)` 与 `getUser()` |
| 订单域 | `app/api/controller/course/Order.php:16-51` 中 `buy()` 结算后创建订单，返回 `order_id`、`order_type`、`order_source` | 第 6 课沿订单来源继续追到支付闭环 |
| 用户域 | `app/api/controller/user/User.php:13-74` 覆盖登录、详情、session、绑定手机、更新资料 | 第 5 课看 API 侧 `token` 从请求参数读取，和后台侧不同 |
| 统一响应 | `app/JjjController.php:2` 声明 `strict_types`；`:15-34` 定义 `renderJson` / `renderSuccess` / `renderError` | 第 3 课以这三个方法为契约基准，逐个控制器核对 |
| Swagger 命令 | `composer.json:46` 依赖 `zircote/swagger-php`；`vendor/zircote/swagger-php/README.md:101-107` 给出 `./vendor/bin/openapi --help`；`vendor/bin/openapi` 实际存在 | 第 6 课后可用该命令验证文档入口；本机 PHP 7.4 会被依赖平台检查拦下，需换满足要求的 PHP 版本 |

## 课程大纲

| 课 | 内容 | 交付物 |
|---|---|---|
| 第 1 课 | [看懂项目底座：README 会骗人，composer 不会](/projects/ai-edu/server/php/01-project-basics/) | 技术栈漂移表 + 多应用目录说明 |
| 第 2 课 | [跟着一次请求走完全链路](/projects/ai-edu/server/php/02-request-flow/) | 入口 → 路由 → 控制器 → 模型 → 响应的链路表 |
| 第 3 课 | [统一响应：code、msg、data 到底从哪来](/projects/ai-edu/server/php/03-unified-response/) | 响应契约表 + 真实接口核对清单 |
| 第 4 课 | [课程域：同一张课程表，两种业务身份](/projects/ai-edu/server/php/04-course-domain/) | 课程接口分流表 + 后台编辑检查清单 |
| 第 5 课 | [鉴权与审计：请求进来先过三道门](/projects/ai-edu/server/php/05-auth-audit/) | 登录策略表 + 后台接口上线清单 |
| 第 6 课 | [订单闭环：从确认下单到支付回调](/projects/ai-edu/server/php/06-order-checkout/) | 订单来源与支付链路追踪表 |

## 免费先学

- [AI 编程免费工具箱](/projects/ai-coding/toolkit/)
- [AI 后端实战课：Java 版](/projects/ai-coding/server/java/)
- [课程总览](/projects/courses/)

## FAQ

**Q：必须先学 Java 后端课吗？**  
不必。两门课平行，Java 版讲 DDD 分层，这一版讲 ThinkPHP 多应用与 MVC。都学过对照收益最大。

**Q：README 写 PHP 7.1+，为什么课程按 PHP 8 讲？**  
因为 `composer.json:23-24` 的声明是 `php >=8.0.0` 与 `topthink/framework ^8.0`。安装与运行时以依赖声明为准；README 保留了 ThinkPHP 6 时代文本，这门课把差异当作证据来读。

**Q：前 3 课要连数据库吗？**  
不需要。前 3 课以读代码和画链路为主。第 4 课之后若要运行接口，需要自行准备满足依赖版本的 PHP 环境与数据库配置；不要读取或提交 `.env`。

**Q：Swagger 命令现在能跑吗？**  
命令入口是 `./vendor/bin/openapi --help`（`vendor/zircote/swagger-php/README.md:101-107`）。但当前工作机的 `php -v` 是 7.4.33，执行时会被 `vendor/composer/platform_check.php` 以「requires PHP >= 8.1.0」拦下；这不是命令写错，是环境版本不满足依赖。

## 相邻内容

[AI 后端实战课（Java）](/projects/ai-coding/server/java/) · [课程总览](/projects/courses/)
