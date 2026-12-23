const createScene = function (engine, canvas) {
  const scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.05, 0.07, 0.12, 1);

  const camera = new BABYLON.ArcRotateCamera(
    "camera",
    -Math.PI / 3,
    Math.PI / 3,
    6,
    BABYLON.Vector3.Zero(),
    scene
  );
  camera.attachControl(canvas, true);

  const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
  light.intensity = 0.9;

  const box = BABYLON.MeshBuilder.CreateBox("box", { size: 2 }, scene);

  scene.onBeforeRenderObservable.add(() => {
    box.rotation.y += 0.01;
    box.rotation.x += 0.004;
  });

  return scene;
};
