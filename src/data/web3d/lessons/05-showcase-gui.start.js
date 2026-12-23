const createScene = function (engine, canvas) {
	const scene = new BABYLON.Scene(engine);
	scene.clearColor = new BABYLON.Color4(0.03, 0.04, 0.08, 1);

	const camera = new BABYLON.ArcRotateCamera(
		"camera",
		-Math.PI / 3,
		Math.PI / 3.2,
		10,
		new BABYLON.Vector3(0, 1.5, 0),
		scene,
	);
	camera.attachControl(canvas, true);

	// TODO 1: 限制相机俯仰角与缩放距离，避免钻到地面下
	// camera.lowerBetaLimit = ...;
	// camera.upperBetaLimit = ...;
	// camera.lowerRadiusLimit = ...;
	// camera.upperRadiusLimit = ...;

	const hemi = new BABYLON.HemisphericLight(
		"hemi",
		new BABYLON.Vector3(0, 1, 0),
		scene,
	);
	hemi.intensity = 0.55;
	const spot = new BABYLON.SpotLight(
		"spot",
		new BABYLON.Vector3(0, 8, -4),
		new BABYLON.Vector3(0, -1, 0.4),
		Math.PI / 3,
		2,
		scene,
	);
	spot.diffuse = new BABYLON.Color3(0.6, 0.85, 1);
	spot.intensity = 1.4;

	const ground = BABYLON.MeshBuilder.CreateGround(
		"ground",
		{ width: 24, height: 24 },
		scene,
	);
	const groundMat = new BABYLON.StandardMaterial("groundMat", scene);
	groundMat.diffuseColor = new BABYLON.Color3(0.1, 0.12, 0.18);
	groundMat.specularColor = BABYLON.Color3.Black();
	ground.material = groundMat;

	const display = BABYLON.MeshBuilder.CreateTorusKnot(
		"display",
		{ radius: 1.3, tube: 0.35, tessellation: 96 },
		scene,
	);
	display.position.y = 2.4;
	const displayMat = new BABYLON.StandardMaterial("displayMat", scene);
	displayMat.diffuseColor = new BABYLON.Color3(0.25, 0.85, 0.9);
	displayMat.specularColor = new BABYLON.Color3(0.9, 0.9, 1);
	displayMat.specularPower = 64;
	display.material = displayMat;

	const spinning = true;
	scene.onBeforeRenderObservable.add(() => {
		if (spinning) display.rotation.y += 0.008;
	});

	// TODO 2: 用 BABYLON.GUI 创建全屏 UI 与按钮
	const ui = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI(
		"UI",
		true,
		scene,
	);

	// TODO 3: 添加「切换材质」与「暂停/继续」按钮，绑定点击事件

	return scene;
};
