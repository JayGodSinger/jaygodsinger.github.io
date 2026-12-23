# 第 3 课：几何变换与父子层级

复杂模型往往由简单几何体拼装而成。Babylon.js 中每个网格都有三个独立可调的变换属性：

- `position`：位置 `(x, y, z)`；
- `rotation`：欧拉角旋转（弧度）；
- `scaling`：三轴缩放。

更强大的是 **父子层级**：设置 `child.parent = parent` 后，子物体会跟随父物体一起移动、旋转、缩放。这就是做机械臂、角色关节、太阳系轨道的基础。

## 动手任务

1. 用 `MeshBuilder.CreateSphere`、`CreateCylinder` 各创建一个几何体；
2. 调整它们的 `position` 与 `scaling`，组合出一个「小机器人」或「小摆件」；
3. 设置父子关系，让所有零件围绕一个根节点整体旋转；
4. 试试把根节点 `root.rotation.y` 改成随时间递增，观察层级联动。

> **提示**：`BABYLON.MeshBuilder` 还提供 `CreateTorus`、`CreateCapsule`、`CreatePolyhedron`、`CreateTube` 等大量几何体，改一个函数名就能立刻看到不同造型。
