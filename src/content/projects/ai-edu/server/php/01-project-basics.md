---
title: "第 1 课｜看懂项目底座：README 会骗人，composer 不会"
published: 2026-12-10
order: 141
description: "PHP 后端实战课第 1 课：从 README、composer.json、多应用配置和单入口文件建立真实 ThinkPHP 项目底座。"
tags: [课程, AI编程, PHP, ThinkPHP, 第1课]
status: "published"
image: "/assets/images/avatar.avif"
lang: "zh-CN"
link: [{ "label": "返回课程主页", value: "/projects/ai-edu/server/php/" }]
draft: false
---

## 本课目标

打开 `server/php/thinkphp` 后，先不急着找业务接口。你要先回答四个问题：

1. 这个项目声明的运行环境到底是什么？
2. 它是不是多应用项目？默认应用是谁？
3. HTTP 请求从哪里进入？
4. 课程、讲师、试卷、订单、用户五域分别落在哪些控制器文件里？

## 真实代码证据

**1. README 与 composer.json 存在版本漂移**

- `server/php/thinkphp/README.md:1` 写的是 `ThinkPHP 6.0`；`:4` 写「运行环境要求 PHP7.1+」。
- `server/php/thinkphp/composer.json:23-24` 实际要求 `"php": ">=8.0.0"`、`"topthink/framework": "^8.0"`；`:25` 要求 `"topthink/think-orm": "^3.0"`。

解释：README 保留了旧脚手架文本，不能当作当前安装基线。读真实项目时，`composer.json` 的 `require` 才决定你能装什么、代码可能调用什么 API。这里不要「纠正」README，只要把差异记录成证据。

**2. 多应用不是目录习惯，而是配置 + 依赖**

- `server/php/thinkphp/composer.json:37` 显式依赖 `"topthink/think-multi-app": "^1.0"`。
- `server/php/thinkphp/config/app.php:19` 设置 `'default_app' => 'shop'`。
- `server/php/thinkphp/config/app.php:38` 设置 `'auto_multi_app' => true`。

解释：项目同时保留 `app/api`、`app/shop`、`app/admin`、`app/job` 等目录是有配置支撑的。默认应用是 `shop`，不是 `index`；后面看到路由目标以 `api/` 开头时，就知道它在显式切换应用。

`server/php/thinkphp/composer.json:49-54` 进一步给出自动加载规则：PSR-4 把 `app\` 映射到 `app` 目录，PSR-0 把空前缀映射到 `extend/`。所以 `app\api\controller\course\Course` 能落到 `app/api/controller/course/Course.php`，不是靠手工 include。

**3. 入口文件只有一条主线**

`server/php/thinkphp/public/index.php:15-24` 依次做了四件事：

- `:15` require `vendor/autoload.php`；
- `:18` 取得 `App()->http`；
- `:20` 执行 `$http->run()`；
- `:22-24` `send()` 响应并 `end()`。

解释：这是典型的单入口结构。所有 Web 请求先经过这里，再由框架交给路由和应用。调试接口时，如果入口都没走到，后面看控制器没有意义。

**4. 路由写在组里，不在控制器里猜**

`server/php/thinkphp/route/app.php:19-35` 定义 `api/learning-plan` 路由组，其中有：

- `:22` `POST create-goal` → `api/LearningPlan/createGoal`
- `:24` `POST generate-plan` → `api/LearningPlan/generatePlan`
- `:26` `GET plans` → `api/LearningPlan/getPlans`
- `:32` `GET learning-stats` → `api/LearningPlan/getLearningStats`

解释：路由目标字符串 `api/LearningPlan/getPlans` 给出了应用、控制器和动作三层线索。第 2 课会沿它追到 `LearningPlan.php`，而不是凭路径猜文件名。

**5. 五域都有真实控制器入口**

| 域 | 路径证据 | 已见动作 |
|---|---|---|
| 课程 | `server/php/thinkphp/app/api/controller/course/Course.php:12-66` | `list`、`lists`、`detail`、`sectionDetail` |
| 讲师 | `server/php/thinkphp/app/api/controller/lecturer/Lecturer.php:11-33` | `list`、`detail` |
| 试卷 | `server/php/thinkphp/app/api/controller/paper/Paper.php:11-97` | 首页、列表、详情、答题、结果 |
| 订单 | `server/php/thinkphp/app/api/controller/course/Order.php:16-51` | `buy`、结算、创建订单 |
| 用户 | `server/php/thinkphp/app/api/controller/user/User.php:13-74` | 登录、详情、绑定手机、更新资料 |

解释：这张表不是完整模块清单，而是你后续读代码的索引。先记住「业务域 → 控制器文件 → 行号」，比背类名有用。

## 动手任务

1. 打开项目根目录，新建一张「底座核对表」，逐行填写：声明位置、行号、原文、你的解释。
2. 运行 `php -v`，把结果和 `composer.json:23` 的 `php >=8.0.0` 对照；如果版本不满足，只记录事实，不要修改项目配置。
3. 复制下面提示词给 AI，要求它只依据现有文件回答：

```text
请只依据 server/php/thinkphp 现有文件回答，不要读取 .env，不要新增或修改文件：
1. 对比 README.md:1,4 与 composer.json:23-25，列出技术栈漂移，并说明安装基线该信哪一处。
2. 根据 composer.json:37 与 config/app.php:19,38，判断这是不是多应用项目，默认应用是什么。
3. 按 public/index.php:15-24 的顺序列出单入口执行链。
4. 从 route/app.php:19-35 挑出 3 条路由，写出路由目标字符串对应的应用、控制器和动作。
5. 每条结论都附“路径:行号”，不要给出文件里没有的目录或接口。
```

## 交付物

- 一张技术栈漂移表，至少包含 README 的 2 处声明与 composer.json 的 4 处声明。
- 一段文字说明：为什么 `default_app = shop` 不会阻止 `api/...` 路由进入 `app/api`。
- 一张五域索引表，域、控制器路径、动作行号三列齐全。

## 下一课

第 2 课：[跟着一次请求走完全链路](/projects/ai-edu/server/php/02-request-flow/)。我们会从 `public/index.php` 出发，追到路由、控制器基类和课程模型。
