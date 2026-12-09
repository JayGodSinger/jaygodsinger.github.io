---
title: "🧊 AI 3D 免费工具箱（给网站加 3D 效果）"
published: 2026-12-10 09:30:00
order: 55
description: "用 AI 写 ThreeJS / BabylonJS 代码，给网页加上 3D 背景和互动效果。免费公开最小起步组合；完整场景模板和性能优化在课程里。"
category: AI编程
tags: [ThreeJS, WebGL, AI编程, 免费]
image: ""
pinned: false
comment: true
techstack: [ThreeJS, BabylonJS, Blender, AI编辑器]
difficulty: 进阶
link: [{ "label": "AI 3D 实战课", "value": "/projects/courses/ai-3d/" }, { "label": "AI 编程免费工具箱", "value": "/projects/ai-coding/toolkit/" }, { "label": "从零开始路线", "value": "/posts/2026/12/start-here/" }]
---

## 这个工具箱解决什么

网页里那种**会动的空间背景、可拖转的模型、粒子效果**，看起来很难，其实是两件事：
**场景怎么写**（AI 能代劳）+ **素材从哪来**（免费资产很多）。

> 你现在看到的这个博客，背景就用了 ThreeJS 效果——它本身就是一份可以翻的代码样本。

## 最小起步组合

| 环节 | 工具 | 免费吗 |
|---|---|---|
| 写场景代码 | AI 编辑器 + ThreeJS | ✅ |
| 备选引擎 | BabylonJS（TS 友好、内置 Inspector 调试） | ✅ |
| 找模型素材 | 免费 3D 模型库（glTF / GLB 格式） | ✅ 注意看授权 |
| 做 / 改模型 | Blender | ✅ 开源免费 |
| AI 生成 3D | AI 文生 3D 工具，导出 GLB | ✅ 有免费次数 |
| 压缩 | glTF 压缩工具，体积能降一大半 | ✅ |

## 起步提示词

```
用 ThreeJS 写一个全屏背景场景：
- 缓慢漂浮的粒子，数量 800 以内
- 跟随鼠标轻微视差移动
- 自适应窗口大小
- 不遮挡前景文字（pointer-events: none）
- 性能优先：移动端自动降低粒子数
给我单个 JS 文件，并说明怎么挂到 Astro/HTML 页面里。
```

## 三个必须知道的性能红线

1. **模型面数控制在 5 万面以内**，超了手机直接卡死
2. **纹理用 1K 就够**，2K 以上在网页里几乎看不出差别
3. **一定要做降级**：移动端减粒子、关阴影，或者干脆换成静态图

## 常见翻车点

- 模型加载出来**全黑** → 多半是缺光照或材质不对
- 模型**不显示** → 先检查尺寸，很多模型导出时是 0.01 倍
- 页面**滚动卡顿** → 渲染循环里做了太多事，或者没做 `resize` 节流
- 素材**授权不明** → 商用前一定看清 CC0 还是需署名

## 想要完整版

可拖转的项目展示卡、模型加载动画、MV 网页版互动页、Blender → Web 的完整导出流程，在课程模块里带做。

→ [从零开始](/posts/start-here/) · [留言板](/guestbook/)

---

**相邻内容**：[AI 编程免费工具箱](/projects/ai-coding/toolkit/) · [AI 短剧免费工具箱](/projects/ai-video/toolkit/) · [AI 绘图免费工具箱](/projects/ai-comfyui/toolkit/)
