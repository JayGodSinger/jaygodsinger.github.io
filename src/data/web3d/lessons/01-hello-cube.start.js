// 第 1 课：创建场景、相机、灯光与立方体
// 按 Ctrl+Enter 运行，修改代码后实时预览
const createScene = function (engine, canvas) {
  // TODO 1: 创建场景，并设置背景色 clearColor
  const scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.05, 0.07, 0.12, 1);

  // 相机：参数依次为名称、水平角度、垂直角度、半径、目标点、场景
  const camera = new BABYLON.ArcRotateCamera(
    "camera",
    -Math.PI / 3,
    Math.PI / 3,
    6,
    BABYLON.Vector3.Zero(),
    scene
  );
  camera.attachControl(canvas, true);

  // 半球光：模拟天空与地面的柔和环境光
  const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
  light.intensity = 0.9;

  // TODO 2: 用 MeshBuilder.CreateBox 创建一个立方体
  const box = BABYLON.MeshBuilder.CreateBox("box", { size: 2 }, scene);

  // TODO 3: 在渲染循环中让立方体绕 Y 轴缓慢旋转
  scene.onBeforeRenderObservable.add(() => {
    // box.rotation.y += 0.01;
  });

  return scene;
};
