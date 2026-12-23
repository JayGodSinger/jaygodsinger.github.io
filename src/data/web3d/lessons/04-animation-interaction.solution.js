const createScene = function (engine, canvas) {
  const scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.05, 0.06, 0.11, 1);

  const camera = new BABYLON.ArcRotateCamera("camera", -Math.PI / 3, Math.PI / 3.2, 9, BABYLON.Vector3.Zero(), scene);
  camera.attachControl(canvas, true);

  const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
  light.intensity = 0.9;

  const colors = [
    new BABYLON.Color3(0.95, 0.32, 0.45),
    new BABYLON.Color3(0.25, 0.85, 0.7),
    new BABYLON.Color3(0.98, 0.76, 0.25),
  ];

  const spheres = [];
  for (let i = 0; i < 3; i++) {
    const sphere = BABYLON.MeshBuilder.CreateSphere(`sphere-${i}`, { diameter: 1.5, segments: 24 }, scene);
    sphere.position.x = (i - 1) * 2.4;
    const mat = new BABYLON.StandardMaterial(`mat-${i}`, scene);
    mat.diffuseColor = colors[i];
    mat.specularColor = new BABYLON.Color3(0.4, 0.4, 0.4);
    sphere.material = mat;
    spheres.push(sphere);
  }

  let time = 0;
  scene.onBeforeRenderObservable.add(() => {
    time += engine.getDeltaTime() / 1000;
    spheres.forEach((s, i) => {
      s.position.y = Math.sin(time * 2 + i * 1.2) * 0.6;
    });
  });

  scene.onPointerDown = (evt, pick) => {
    const mesh = pick && pick.pickedMesh;
    if (!mesh || !mesh.material) return;
    mesh.material.diffuseColor = new BABYLON.Color3(Math.random(), Math.random(), Math.random());
    console.log(`点击了 ${mesh.name}，已切换颜色`);
  };

  return scene;
};
