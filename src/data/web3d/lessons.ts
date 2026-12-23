import doc01 from "./lessons/01-hello-cube.md?raw";
import solution01 from "./lessons/01-hello-cube.solution.js?raw";
import start01 from "./lessons/01-hello-cube.start.js?raw";
import doc02 from "./lessons/02-material-light.md?raw";
import solution02 from "./lessons/02-material-light.solution.js?raw";
import start02 from "./lessons/02-material-light.start.js?raw";
import doc03 from "./lessons/03-transform-hierarchy.md?raw";
import solution03 from "./lessons/03-transform-hierarchy.solution.js?raw";
import start03 from "./lessons/03-transform-hierarchy.start.js?raw";
import doc04 from "./lessons/04-animation-interaction.md?raw";
import solution04 from "./lessons/04-animation-interaction.solution.js?raw";
import start04 from "./lessons/04-animation-interaction.start.js?raw";
import doc05 from "./lessons/05-showcase-gui.md?raw";
import solution05 from "./lessons/05-showcase-gui.solution.js?raw";
import start05 from "./lessons/05-showcase-gui.start.js?raw";

export interface Lesson {
	slug: string;
	index: number;
	title: string;
	summary: string;
	markdown: string;
	starterCode: string;
	solutionCode: string;
}

export const lessons: Lesson[] = [
	{
		slug: "01-hello-cube",
		index: 1,
		title: "Hello Cube：第一个 3D 场景",
		summary:
			"认识 Scene、ArcRotateCamera、HemisphericLight，让一个立方体转起来。",
		markdown: doc01,
		starterCode: start01,
		solutionCode: solution01,
	},
	{
		slug: "02-material-light",
		index: 2,
		title: "材质、点光源与阴影",
		summary: "用 StandardMaterial 调色，加一盏点光源，让物体投下真实阴影。",
		markdown: doc02,
		starterCode: start02,
		solutionCode: solution02,
	},
	{
		slug: "03-transform-hierarchy",
		index: 3,
		title: "几何变换与父子层级",
		summary: "组合基础几何体，用 TransformNode 构建可整体联动的层级模型。",
		markdown: doc03,
		starterCode: start03,
		solutionCode: solution03,
	},
	{
		slug: "04-animation-interaction",
		index: 4,
		title: "动画、拾取交互与调试",
		summary: "每帧更新动画、鼠标点击拾取网格，并用控制台定位问题。",
		markdown: doc04,
		starterCode: start04,
		solutionCode: solution04,
	},
	{
		slug: "05-showcase-gui",
		index: 5,
		title: "综合展厅与 GUI 按钮",
		summary: "相机限制、聚光灯、BABYLON.GUI 控制面板，搭一个可交互展厅。",
		markdown: doc05,
		starterCode: start05,
		solutionCode: solution05,
	},
];

export const getLesson = (slug: string): Lesson | undefined =>
	lessons.find((lesson) => lesson.slug === slug);
