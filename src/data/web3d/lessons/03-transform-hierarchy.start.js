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

	// 根节点：所有零件都挂在它下面，旋转根节点即可整体联动
	const root = new BABYLON.TransformNode("root", scene);

	const makeMat = (name, r, g, b) => {
		const mat = new BABYLON.StandardMaterial(name, scene);
		mat.diffuseColor = new BABYLON.Color3(r, g, b);
		mat.specularColor = new BABYLON.Color3(0.3, 0.3, 0.3);
		return mat;
	};

	// TODO 1: 创建身体（Box）与头部（Sphere），设置 position / scaling
	const body = BABYLON.MeshBuilder.CreateBox("body", { size: 1.6 }, scene);
	const head = BABYLON.MeshBuilder.CreateSphere(
		"head",
		{ diameter: 1.2 },
		scene,
	);

	// TODO 2: 创建其它零件（如 Cylinder 手臂 / 天线），并设置 parent = root
	body.parent = root;
	head.parent = root;

	body.material = makeMat("bodyMat", 0.2, 0.6, 0.95);
	head.material = makeMat("headMat", 0.98, 0.78, 0.3);

	// TODO 3: 让 root 随时间缓慢旋转
	scene.onBeforeRenderObservable.add(() => {
		// root.rotation.y += 0.01;
	});

	return scene;
};
