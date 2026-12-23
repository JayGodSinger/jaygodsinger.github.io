const createScene = function (engine, canvas) {
	const scene = new BABYLON.Scene(engine);
	scene.clearColor = new BABYLON.Color4(0.04, 0.05, 0.09, 1);

	const camera = new BABYLON.ArcRotateCamera(
		"camera",
		-Math.PI / 3,
		Math.PI / 3.2,
		9,
		new BABYLON.Vector3(0, 1, 0),
		scene,
	);
	camera.attachControl(canvas, true);

	const ambient = new BABYLON.HemisphericLight(
		"ambient",
		new BABYLON.Vector3(0, 1, 0),
		scene,
	);
	ambient.intensity = 0.25;

	const box = BABYLON.MeshBuilder.CreateBox("box", { size: 2 }, scene);
	box.position.y = 1.2;

	const ground = BABYLON.MeshBuilder.CreateGround(
		"ground",
		{ width: 16, height: 16 },
		scene,
	);
	ground.receiveShadows = true;

	const groundMat = new BABYLON.StandardMaterial("groundMat", scene);
	groundMat.diffuseColor = new BABYLON.Color3(0.12, 0.14, 0.2);
	groundMat.specularColor = BABYLON.Color3.Black();
	ground.material = groundMat;

	const boxMat = new BABYLON.StandardMaterial("boxMat", scene);
	boxMat.diffuseColor = new BABYLON.Color3(0.1, 0.75, 0.9);
	boxMat.specularColor = new BABYLON.Color3(1, 1, 1);
	boxMat.specularPower = 64;
	box.material = boxMat;

	const pointLight = new BABYLON.PointLight(
		"pointLight",
		new BABYLON.Vector3(3, 5, -2),
		scene,
	);
	pointLight.diffuse = new BABYLON.Color3(1, 0.72, 0.42);
	pointLight.intensity = 1.2;

	const shadowGenerator = new BABYLON.ShadowGenerator(1024, pointLight);
	shadowGenerator.useBlurExponentialShadowMap = true;
	shadowGenerator.blurKernel = 32;
	shadowGenerator.addShadowCaster(box);

	scene.onBeforeRenderObservable.add(() => {
		box.rotation.y += 0.008;
	});

	return scene;
};
