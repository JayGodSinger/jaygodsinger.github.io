const createScene = function (engine, canvas) {
  const scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.03, 0.04, 0.08, 1);

  const camera = new BABYLON.ArcRotateCamera("camera", -Math.PI / 3, Math.PI / 3.2, 10, new BABYLON.Vector3(0, 1.5, 0), scene);
  camera.attachControl(canvas, true);
  camera.lowerBetaLimit = 0.2;
  camera.upperBetaLimit = Math.PI / 2 - 0.05;
  camera.lowerRadiusLimit = 5;
  camera.upperRadiusLimit = 20;

  const hemi = new BABYLON.HemisphericLight("hemi", new BABYLON.Vector3(0, 1, 0), scene);
  hemi.intensity = 0.55;
  const spot = new BABYLON.SpotLight("spot", new BABYLON.Vector3(0, 8, -4), new BABYLON.Vector3(0, -1, 0.4), Math.PI / 3, 2, scene);
  spot.diffuse = new BABYLON.Color3(0.6, 0.85, 1);
  spot.intensity = 1.4;

  const ground = BABYLON.MeshBuilder.CreateGround("ground", { width: 24, height: 24 }, scene);
  const groundMat = new BABYLON.StandardMaterial("groundMat", scene);
  groundMat.diffuseColor = new BABYLON.Color3(0.1, 0.12, 0.18);
  groundMat.specularColor = BABYLON.Color3.Black();
  ground.material = groundMat;

  const display = BABYLON.MeshBuilder.CreateTorusKnot("display", { radius: 1.3, tube: 0.35, tessellation: 96 }, scene);
  display.position.y = 2.4;
  const displayMat = new BABYLON.StandardMaterial("displayMat", scene);
  displayMat.diffuseColor = new BABYLON.Color3(0.25, 0.85, 0.9);
  displayMat.specularColor = new BABYLON.Color3(0.9, 0.9, 1);
  displayMat.specularPower = 64;
  display.material = displayMat;

  let spinning = true;
  scene.onBeforeRenderObservable.add(() => {
    if (spinning) display.rotation.y += 0.008;
  });

  const ui = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI", true, scene);
  const panel = new BABYLON.GUI.StackPanel();
  panel.width = "180px";
  panel.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
  panel.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_TOP;
  panel.left = "16px";
  panel.top = "16px";
  panel.spacing = 8;
  ui.addControl(panel);

  const makeButton = (name, text, onClick) => {
    const btn = BABYLON.GUI.Button.CreateSimpleButton(name, text);
    btn.width = "160px";
    btn.height = "40px";
    btn.color = "white";
    btn.background = "#1f6feb";
    btn.cornerRadius = 6;
    btn.thickness = 1;
    btn.onPointerUpObservable.add(onClick);
    panel.addControl(btn);
  };

  const palette = [
    new BABYLON.Color3(0.25, 0.85, 0.9),
    new BABYLON.Color3(0.95, 0.35, 0.55),
    new BABYLON.Color3(0.98, 0.75, 0.25),
  ];
  let colorIndex = 0;

  makeButton("btnColor", "切换材质", () => {
    colorIndex = (colorIndex + 1) % palette.length;
    displayMat.diffuseColor = palette[colorIndex];
    displayMat.wireframe = !displayMat.wireframe;
    console.log(`当前配色 ${colorIndex + 1}，线框：${displayMat.wireframe}`);
  });

  makeButton("btnSpin", "暂停 / 继续", () => {
    spinning = !spinning;
    console.log(spinning ? "继续旋转" : "已暂停");
  });

  return scene;
};
