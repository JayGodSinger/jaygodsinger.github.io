# 第 4 课：动画、拾取交互与控制台调试

让场景「活」起来通常有两种方式：每帧更新属性，或使用 Babylon 的 `Animation` 系统。这里先掌握最直观的 `scene.onBeforeRenderObservable`，再结合鼠标拾取做交互。

- **每帧回调**：`scene.onBeforeRenderObservable.add(() => { ... })`，适合简单旋转、浮动、呼吸灯；
- **鼠标拾取**：`scene.onPointerDown = (evt, pickResult) => { ... }`，`pickResult.pickedMesh` 就是点中的网格；
- **调试输出**：在代码里写 `console.log(...)`，日志会显示在右侧下方的控制台面板，异步错误也会被自动捕获。

## 动手任务

1. 给 3 个球体加上上下浮动的动画（用 `Math.sin` 配合时间差）；
2. 给网格绑定 `scene.onPointerDown`，点击时随机换色并 `console.log` 被点击的网格名；
3. 试着在回调里故意写错一个变量名，观察控制台如何报错，再改回来。

> **进阶**：想做更精细的关键帧动画，可以查阅 `new BABYLON.Animation(...)` 与 `scene.beginDirectAnimation(...)`，它们支持缓动曲线与循环控制。
