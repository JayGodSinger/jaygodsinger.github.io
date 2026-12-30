---
title: "Web3D 互动课堂：像 Babylon.js Playground 一样边写边看"
published: 2026-12-23
description: "不用装环境，打开浏览器就能写 Babylon.js 代码并实时看到 3D 结果。五节课从第一个立方体到 GUI 展厅，附初始代码与参考答案。"
tags:
  - Web3D
  - Babylon.js
  - 3D
  - 编程
category: "AI编程"
lang: "zh-CN"
---

# 网页 3D

学习 Web3D 最有效的方式不是先啃完一整本引擎文档，而是**改一行代码，立刻看到画面变化**。
官方的 [Babylon.js Playground](https://playground.babylonjs.com/) 就是这种思路，但全英文界面和每次都要手动新建场景，对初学者并不友好。

为此博客搭了一个中文的 **Web3D 互动课堂**：[进入 /web3d/](https://jaygodsinger.github.io/web3d/)

## 怎么用

- 左侧是 Monaco 代码编辑器（VS Code 内核）：`BABYLON.*` 自动补全、小地图、代码折叠、查找替换；右侧是 3D 实时预览与控制台；
- 改完代码按 `Ctrl + Enter`（macOS 为 `Cmd + Enter`）或点「▶ 运行」即可重新渲染；
- 画面支持鼠标拖拽旋转、滚轮缩放；点「🔍 检视器」可打开 Babylon 官方的 Scene Explorer 场景树与 Properties 属性面板（渲染模式、清屏颜色、IBL 等，并显示 FPS）；
- 卡住时点「💡 参考答案」一键查看完整写法，点「↺ 复原」回到初始代码；点「🔗 分享」可复制包含当前代码的链接；
- `console.log()` 与代码报错会显示在右下角控制台，方便调试；
- 支持「📂 打开 .js」或直接把本地 `.js` 文件拖进编辑器载入，也可用「⬇ 保存 .js」把代码导出到本地继续用 VS Code 编辑。

代码约定与官方 Playground 一致：写一个 `createScene(engine, canvas)` 函数返回 `BABYLON.Scene`，引擎、渲染循环和窗口缩放由运行器负责，所以课堂里写的场景可以直接搬到 playground.babylonjs.com 继续实验。

## 课程目录

1. **Hello Cube**：Scene、相机、灯光与第一个自转立方体
2. **材质、点光源与阴影**：`StandardMaterial` 调色、高光与阴影生成器
3. **几何变换与父子层级**：组合基础几何体，用 `TransformNode` 做整体联动
4. **动画、拾取交互与调试**：每帧动画、鼠标点击拾取与控制台排错
5. **综合展厅与 GUI 按钮**：相机限制、聚光灯、`BABYLON.GUI` 控制面板

## 引擎专题

- [Babylon.js](/posts/coding/web3d/babylonjs/)
- [Three.js](/posts/coding/web3d/threejs/)

## 相关链接

- [软件编程总览](/posts/coding/)
- [Babylon.js Playground](https://playground.babylonjs.com/)
- [Babylon.js 官方文档](https://doc.babylonjs.com/)
- [Web3D 互动课堂（/web3d/）](https://jaygodsinger.github.io/web3d/)
