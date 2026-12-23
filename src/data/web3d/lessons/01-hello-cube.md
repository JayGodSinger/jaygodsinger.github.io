# 第 1 课：3 分钟渲染你的第一个立方体

Babylon.js Playground 的核心约定只有一个：**写一个 `createScene()` 函数，返回场景对象**。引擎、渲染循环、窗口缩放都由右侧预览环境自动完成，你只管专注在场景里放什么。

一个 3D 场景至少需要三样东西：

| 要素 | Babylon 类 | 作用 |
| --- | --- | --- |
| 场景 | `BABYLON.Scene` | 容纳所有物体、灯光与相机的容器 |
| 相机 | `BABYLON.ArcRotateCamera` | 决定从哪个角度观察，自带鼠标拖拽旋转与滚轮缩放 |
| 灯光 | `BABYLON.HemisphericLight` | 给物体提供环境照明，没有灯光物体会是黑的 |

## 动手任务

在左侧代码中完成 3 处 TODO：

1. 创建场景，并把背景色 `clearColor` 改成你喜欢的深色；
2. 用 `BABYLON.MeshBuilder.CreateBox` 创建一个立方体；
3. 给立方体加上 `rotation.y += 0.01` 的缓慢自转（放在 `scene.onBeforeRenderObservable.add(...)` 中）。

按 `Ctrl + Enter`（macOS 为 `Cmd + Enter`）或点「运行」即可看到结果；卡住时点「💡 参考答案」一键对照。

> **提示**：`engine` 和 `canvas` 已经作为参数传给 `createScene(engine, canvas)`，可以直接使用；全局 `BABYLON` 包含 Babylon.js 全部 API，与官方 playground.babylonjs.com 完全一致。编辑器支持 `BABYLON.*` 自动补全、小地图、代码折叠和查找替换；点「🔍 检视器」可打开场景树与属性面板，点「🔗 分享」可复制包含当前代码的链接；也能用「📂 打开 .js」载入本地文件、`⬇ 保存 .js` 导出代码。
