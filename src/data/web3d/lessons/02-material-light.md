# 第 2 课：材质、点光源与阴影

只有几何体还不够真实。给网格赋上 `StandardMaterial`，再配合不同灯光的颜色与位置，就能塑造出体积感与氛围。

常用属性：

- `diffuseColor`：漫反射基色；
- `specularColor` / `specularPower`：高光颜色与锐度；
- `emissiveColor`：自发光，不受灯光影响；
- `wireframe = true`：线框模式，调试网格时很有用。

阴影需要三件套：一盏开启阴影的灯（如 `PointLight` / `DirectionalLight`）、`BABYLON.ShadowGenerator`、以及接收阴影的地面 `ground.receiveShadows = true`。

## 动手任务

1. 创建 `StandardMaterial`，把立方体调成青蓝色并加上高光；
2. 创建一盏暖色 `PointLight`，移动到立方体斜上方；
3. 用 `ShadowGenerator` 让立方体把阴影投到地面上；
4. 打开 `wireframe` 观察线框效果，再改回来对比。

> **试试看**：修改 `light.position` 或 `material.diffuseColor` 的数值，再按 `Ctrl+Enter`，可以立刻比较不同光照与材质表现。
