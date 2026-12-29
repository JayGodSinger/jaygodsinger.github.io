/**
 * 课程索引（替代原本 404 的 /projects/courses/ai-music/ 等 5 个路径）
 * ------------------------------------------------------------------
 * start-here / HomeFunnel 的课程表格统一从这里读。
 * 尚未建独立课程详情页前，所有课程链接先指向唯一真实付费入口：知识星球。
 * 建好 /courses/[slug] 后，把 url 改成详情页即可，引用处不用动。
 */
import { PLANET_URL } from "@/consts/conversion";

export interface CourseItem {
  slug: string;
  title: string;
  desc: string;
  price: string;
  tags: string[];
  /** 详情/报名链接：当前统一指向星球；后续可换 /courses/xxx */
  url: string;
}

export const COURSES: CourseItem[] = [
  {
    slug: "ai-music",
    title: "AI 音乐实战课",
    desc: "从一句灵感到能发网易云的成品：Suno 提示词、作词、发行全流程。",
    price: "见星球",
    tags: ["AI音乐", "Suno", "新手友好"],
    url: PLANET_URL,
  },
  {
    slug: "ai-drama",
    title: "AI 短剧实战课",
    desc: "不请演员不租场地，脚本→分镜→成片 3 分钟出片的最短路径。",
    price: "见星球",
    tags: ["AI短剧", "分镜", "成片"],
    url: PLANET_URL,
  },
  {
    slug: "ai-coding",
    title: "AI 编程（Vibe Coding）",
    desc: "不装环境不背语法，用对话做出真正能打开、能用的小工具。",
    price: "见星球",
    tags: ["AI编程", "VibeCoding", "零基础"],
    url: PLANET_URL,
  },
  {
    slug: "ai-design",
    title: "AI 绘图与美术风格",
    desc: "从地域画风到写实—NPR 光谱，拿到可复用的出图提示词。",
    price: "见星球",
    tags: ["AI绘图", "提示词", "美术风格"],
    url: PLANET_URL,
  },
  {
    slug: "web3d",
    title: "Web3D 互动课堂",
    desc: "像 Babylon.js Playground 一样边写边看，把 3D 跑在浏览器里。",
    price: "免费试学",
    tags: ["Web3D", "Babylon.js", "可试玩"],
    url: "/trial/",
  },
];
