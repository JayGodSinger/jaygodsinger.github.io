/**
 * 课程索引（替代原本 404 的 /projects/courses/ai-music/ 等 5 个路径）
 * ------------------------------------------------------------------
 * start-here / course / trial 的课程表格统一从这里读；
 * 每门课有独立详情页 /course/[slug]/，在详情页承接「试看 → 试学 → 星球」。
 * 报名链接统一走 PLANET_URL（唯一真实付费入口）。
 */
import { PLANET_URL } from "@/consts/conversion";

export interface CourseItem {
	slug: string;
	title: string;
	desc: string;
	price: string;
	tags: string[];
	/** 课程详情页 */
	url: string;
	/** 免费试看文章 */
	previewUrl?: string;
	/** 学完能交付的作品 */
	outcome?: string;
}

const detailUrl = (slug: string) => `/course/${slug}/`;

export const COURSES: CourseItem[] = [
	{
		slug: "ai-music",
		title: "AI 音乐实战课",
		desc: "从一句灵感到能发网易云的成品：Suno 提示词、作词、发行全流程。",
		price: "见星球",
		tags: ["AI音乐", "Suno", "新手友好"],
		url: detailUrl("ai-music"),
		previewUrl: "/posts/2026/12/ai-music-first-song/",
		outcome: "一首能发网易云的原创歌",
	},
	{
		slug: "ai-drama",
		title: "AI 短剧实战课",
		desc: "不请演员不租场地，脚本→分镜→成片 3 分钟出片的最短路径。",
		price: "见星球",
		tags: ["AI短剧", "分镜", "成片"],
		url: detailUrl("ai-drama"),
		previewUrl: "/posts/2026/12/ai-drama-first/",
		outcome: "一条 15 秒以上的成片",
	},
	{
		slug: "ai-coding",
		title: "AI 编程（Vibe Coding）",
		desc: "不装环境不背语法，用对话做出真正能打开、能用的小工具。",
		price: "见星球",
		tags: ["AI编程", "VibeCoding", "零基础"],
		url: detailUrl("ai-coding"),
		previewUrl: "/posts/2026/12/ai-app-first/",
		outcome: "一个能打开、能部署的小工具",
	},
	{
		slug: "ai-design",
		title: "AI 绘图与美术风格",
		desc: "从地域画风到写实—NPR 光谱，拿到可复用的出图提示词。",
		price: "见星球",
		tags: ["AI绘图", "提示词", "美术风格"],
		url: detailUrl("ai-design"),
		previewUrl: "/posts/toolkit/ai-art/",
		outcome: "一套可复用的风格提示词与角色设定图",
	},
	{
		slug: "web3d",
		title: "Web3D 互动课堂",
		desc: "像 Babylon.js Playground 一样边写边看，把 3D 跑在浏览器里。",
		price: "免费试学",
		tags: ["Web3D", "Babylon.js", "可试学"],
		url: detailUrl("web3d"),
		previewUrl: "/trial/",
		outcome: "一个能实时改参数、能分享的 3D 互动页面",
	},
];

export const PLANET_JOIN_URL = PLANET_URL;
