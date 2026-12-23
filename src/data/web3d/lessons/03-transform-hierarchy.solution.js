const createScene = function (engine, canvas) {
	const scene = new BABYLON.Scene(engine);
	scene.clearColor = new BABYLON.Color4(0.06, 0.08, 0.14, 1);

	const camera = new BABYLON.ArcRotateCamera(
		"camera",
		-Math.PI / 3,
		Math.PI / 3,
		10,
		BABYLON.Vector3.Zero(),
		scene,
	);
	camera.attachControl(canvas, true);

	const light = new BABYLON.HemisphericLight(
		"light",
		new BABYLON.Vector3(0, 1, 0),
		scene,
	);
	light.intensity = 0.9;

	const root = new BABYLON.TransformNode("root", scene);

	const makeMat = (name, r, g, b) => {
		const mat = new BABYLON.StandardMaterial(name, scene);
		mat.diffuseColor = new BABYLON.Color3(r, g, b);
		mat.specularColor = new BABYLON.Color3(0.3, 0.3, 0.3);
		return mat;
	};

	const body = BABYLON.MeshBuilder.CreateBox("body", { size: 1.6 }, scene);
	body.scaling = new BABYLON.Vector3(1, 1.25, 0.8);
	body.parent = root;
	body.material = makeMat("bodyMat", 0.2, 0.6, 0.95);

	const head = BABYLON.MeshBuilder.CreateSphere(
		"head",
		{ diameter: 1.2 },
		scene,
	);
	head.position.y = 1.5;
	head.parent = root;
	head.material = makeMat("headMat", 0.98, 0.78, 0.3);

	const antenna = BABYLON.MeshBuilder.CreateCylinder(
		"antenna",
		{ height: 0.7, diameter: 0.1 },
		scene,
	);
	antenna.position.y = 2.4;
	antenna.parent = root;
	antenna.material = makeMat("antennaMat", 0.9, 0.3, 0.4);

	const armL = BABYLON.MeshBuilder.CreateCylinder(
		"armL",
		{ height: 1.4, diameter: 0.28 },
		scene,
	);
	armL.position = new BABYLON.Vector3(-1.15, 0, 0);
	armL.rotation.z = Math.PI / 6;
	armL.parent = root;
	armL.material = makeMat("armLMat", 0.5, 0.85, 0.7);

	const armR = armL.clone("armR");
	armR.position.x = 1.15;
	armR.rotation.z = -Math.PI / 6;
	armR.parent = root;

	scene.onBeforeRenderObservable.add(() => {
		root.rotation.y += 0.01;
	});

	return scene;
};
