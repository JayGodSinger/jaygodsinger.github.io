# 第 5 课：综合展厅与 GUI 控制面板

把前四课串起来，做一个可交互的 3D 小展厅：带地面、受控相机、旋转展品，以及悬浮在画面上的按钮。

两个新知识点：

- **相机限制**：设置 `camera.lowerBetaLimit` / `upperBetaLimit` 防止穿到地面下，设置 `lowerRadiusLimit` / `upperRadiusLimit` 限制缩放范围；
- **BABYLON.GUI**：`AdvancedDynamicTexture.CreateFullscreenUI("UI")` 创建覆盖在 3D 上的 2D 画布，可用 `Button.CreateSimpleButton` 添加按钮并监听 `onPointerUpObservable`。

## 动手任务

1. 给相机加上俯仰角与缩放距离限制；
2. 用 `BABYLON.GUI` 创建至少两个按钮：「切换材质」和「暂停/继续旋转」；
3. 点击按钮时切换展品的颜色或线框模式，并 `console.log` 当前状态；
4. 进阶：再添加一个按钮，把展品换成 TorusKnot 或 Polyhedron。

完成后，你就拥有了可以无限扩展的 Web3D 实验台——试着把课程里任意一段代码粘进去继续改造吧。
