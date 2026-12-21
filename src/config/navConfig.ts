import type { NavGroup, NavPageConfig } from "../types/navConfig";

// AI 工具导航页面配置
export const navPageConfig: NavPageConfig = {
	title: "",
	description: "",
};

// AI 工具导航数据
// 结构参考 ai-bot.cn：分类锚点 + 卡片网格 + 「新/热门」角标 + 分类查看更多。
export const navConfig: NavGroup[] = [
	{
		id: "latest",
		name: "最新收录",
		icon: "material-symbols:auto-awesome-rounded",
		desc: "近期值得关注的 AI 工具",
		weight: 100,
		items: [
			{
				title: "ChatGPT",
				url: "https://chatgpt.com/",
				desc: "OpenAI 通用对话助手",
				badge: "热门",
				weight: 10,
			},
			{
				title: "Claude",
				url: "https://claude.ai/",
				desc: "Anthropic 长文本与代码助手",
				weight: 9,
			},
			{
				title: "Gemini",
				url: "https://gemini.google.com/",
				desc: "Google 多模态 AI 助手",
				badge: "新",
				weight: 8,
			},
			{
				title: "DeepSeek",
				url: "https://www.deepseek.com/",
				desc: "深度求索开源大模型与助手",
				weight: 7,
			},
			{
				title: "即梦AI",
				url: "https://jimeng.jianying.com/",
				desc: "一站式 AI 视频、图片、数字人创作",
				weight: 6,
			},
			{
				title: "Coze",
				url: "https://www.coze.cn/",
				desc: "零代码搭建 AI 智能体",
				weight: 5,
			},
		],
	},
	{
		id: "writing",
		name: "AI 写作工具",
		icon: "material-symbols:edit-note-rounded",
		desc: "写作、润色、改写与长文生成",
		moreUrl: "https://ai-bot.cn/favorites/ai-writing-tools/",
		weight: 95,
		items: [
			{
				title: "ChatGPT",
				url: "https://chatgpt.com/",
				desc: "通用写作、提纲与改写助手",
				weight: 10,
			},
			{
				title: "Claude",
				url: "https://claude.ai/",
				desc: "长文写作与风格一致性控制",
				weight: 9,
			},
			{
				title: "Notion AI",
				url: "https://www.notion.com/product/ai",
				desc: "文档内的 AI 写作与整理",
				weight: 8,
			},
			{
				title: "Grammarly",
				url: "https://www.grammarly.com/",
				desc: "英文语法检查与润色",
				weight: 7,
			},
			{
				title: "秘塔写作猫",
				url: "https://xiezuocat.com/",
				desc: "中文写作、校对与改写",
				weight: 6,
			},
			{
				title: "通义千问",
				url: "https://tongyi.aliyun.com/",
				desc: "阿里通用大模型写作助手",
				weight: 5,
			},
		],
	},
	{
		id: "image",
		name: "AI 图像工具",
		icon: "material-symbols:image-rounded",
		desc: "插画、海报、修图与 3D 资源",
		moreUrl: "https://ai-bot.cn/favorites/best-ai-image-tools/",
		weight: 90,
		items: [
			{
				title: "Midjourney",
				url: "https://www.midjourney.com/",
				desc: "高质量 AI 图像与插画生成",
				badge: "热门",
				weight: 10,
			},
			{
				title: "Stable Diffusion",
				url: "https://stability.ai/",
				desc: "开源图像生成与工作流生态",
				weight: 9,
			},
			{
				title: "Adobe Firefly",
				url: "https://www.adobe.com/products/firefly.html",
				desc: "Adobe 家族生成式图像工具",
				weight: 8,
			},
			{
				title: "Ideogram",
				url: "https://ideogram.ai/",
				desc: "擅长文字排版的图像生成",
				weight: 7,
			},
			{
				title: "通义万相",
				url: "https://tongyi.aliyun.com/wanxiang/",
				desc: "阿里 AI 图像生成工具",
				weight: 6,
			},
		],
	},
	{
		id: "video",
		name: "AI 视频工具",
		icon: "material-symbols:movie-rounded",
		desc: "文生视频、图生视频与数字人",
		moreUrl: "https://ai-bot.cn/favorites/best-ai-video-tools/",
		weight: 85,
		items: [
			{
				title: "Runway",
				url: "https://runwayml.com/",
				desc: "视频生成与后期创作平台",
				weight: 10,
			},
			{
				title: "可灵AI",
				url: "https://klingai.kuaishou.com/",
				desc: "快手推出的 AI 视频生成工具",
				badge: "热门",
				weight: 9,
			},
			{
				title: "即梦AI",
				url: "https://jimeng.jianying.com/",
				desc: "视频、图片与数字人创作",
				weight: 8,
			},
			{
				title: "Sora",
				url: "https://openai.com/sora/",
				desc: "OpenAI 视频生成模型",
				weight: 7,
			},
			{
				title: "Pika",
				url: "https://pika.art/",
				desc: "提示词驱动的短视频生成",
				weight: 6,
			},
			{
				title: "HeyGen",
				url: "https://www.heygen.com/",
				desc: "AI 数字人口播视频",
				weight: 5,
			},
		],
	},
	{
		id: "office",
		name: "AI 办公工具",
		icon: "material-symbols:work-outline-rounded",
		desc: "文档、表格、会议与效率提升",
		moreUrl: "https://ai-bot.cn/favorites/ai-office-tools/",
		weight: 80,
		items: [
			{
				title: "Microsoft Copilot",
				url: "https://copilot.microsoft.com/",
				desc: "Microsoft 365 智能助手",
				weight: 10,
			},
			{
				title: "WPS AI",
				url: "https://www.wps.cn/",
				desc: "WPS 文档、表格与演示 AI",
				weight: 9,
			},
			{
				title: "Notion AI",
				url: "https://www.notion.com/product/ai",
				desc: "知识库与文档智能整理",
				weight: 8,
			},
			{
				title: "Gamma",
				url: "https://gamma.app/",
				desc: "一句话生成演示文稿",
				weight: 7,
			},
			{
				title: "飞书智能伙伴",
				url: "https://www.feishu.cn/product/ai",
				desc: "飞书生态的 AI 办公助手",
				weight: 6,
			},
		],
	},
	{
		id: "chat",
		name: "AI 聊天助手",
		icon: "material-symbols:forum-rounded",
		desc: "日常问答、搜索与多模态对话",
		moreUrl: "https://ai-bot.cn/favorites/best-ai-chatbots/",
		weight: 75,
		items: [
			{
				title: "ChatGPT",
				url: "https://chatgpt.com/",
				desc: "最广泛使用的通用 AI 助手",
				weight: 10,
			},
			{
				title: "Claude",
				url: "https://claude.ai/",
				desc: "擅长长文与代码理解的助手",
				weight: 9,
			},
			{
				title: "Gemini",
				url: "https://gemini.google.com/",
				desc: "Google 多模态对话助手",
				weight: 8,
			},
			{
				title: "DeepSeek",
				url: "https://www.deepseek.com/",
				desc: "开源模型驱动的对话助手",
				weight: 7,
			},
			{
				title: "Kimi",
				url: "https://kimi.moonshot.cn/",
				desc: "支持长文本阅读的 AI 助手",
				weight: 6,
			},
			{
				title: "通义千问",
				url: "https://tongyi.aliyun.com/",
				desc: "阿里通用对话助手",
				weight: 5,
			},
		],
	},
	{
		id: "agent",
		name: "AI 智能体",
		icon: "material-symbols:smart-toy-rounded",
		desc: "智能体搭建、编排与插件生态",
		moreUrl: "https://ai-bot.cn/favorites/ai-agents/",
		weight: 70,
		items: [
			{
				title: "Coze",
				url: "https://www.coze.cn/",
				desc: "字节跳动智能体开发平台",
				badge: "新",
				weight: 10,
			},
			{
				title: "Dify",
				url: "https://dify.ai/",
				desc: "开源 LLM 应用开发平台",
				weight: 9,
			},
			{
				title: "LangChain",
				url: "https://www.langchain.com/",
				desc: "大模型应用编排框架",
				weight: 8,
			},
			{
				title: "AutoGPT",
				url: "https://agpt.co/",
				desc: "自主任务执行智能体",
				weight: 7,
			},
			{
				title: "MetaGPT",
				url: "https://github.com/geekan/MetaGPT",
				desc: "多智能体软件开发框架",
				weight: 6,
			},
			{
				title: "Manus",
				url: "https://manus.im/",
				desc: "通用型自主 AI 智能体",
				weight: 5,
			},
		],
	},
	{
		id: "coding",
		name: "AI 编程工具",
		icon: "material-symbols:terminal-rounded",
		desc: "代码补全、生成、审查与代理",
		moreUrl: "https://ai-bot.cn/favorites/best-ai-coding-tools/",
		weight: 65,
		items: [
			{
				title: "GitHub Copilot",
				url: "https://github.com/features/copilot",
				desc: "GitHub 官方 AI 编程助手",
				badge: "热门",
				weight: 10,
			},
			{
				title: "Cursor",
				url: "https://www.cursor.com/",
				desc: "AI 原生代码编辑器",
				weight: 9,
			},
			{
				title: "Replit",
				url: "https://replit.com/",
				desc: "在线开发与 AI Agent",
				weight: 8,
			},
			{
				title: "Codeium",
				url: "https://codeium.com/",
				desc: "免费 AI 代码补全",
				weight: 7,
			},
			{
				title: "通义灵码",
				url: "https://tongyi.aliyun.com/lingma/",
				desc: "阿里 AI 编程助手",
				weight: 6,
			},
		],
	},
	{
		id: "design",
		name: "AI 设计工具",
		icon: "material-symbols:design-services-rounded",
		desc: "UI、原型、品牌与视觉设计",
		moreUrl: "https://ai-bot.cn/favorites/best-ai-design-tools/",
		weight: 60,
		items: [
			{
				title: "Figma",
				url: "https://www.figma.com/",
				desc: "协作式界面设计与 AI 功能",
				weight: 10,
			},
			{
				title: "Canva",
				url: "https://www.canva.com/",
				desc: "在线视觉设计与模板",
				weight: 9,
			},
			{
				title: "Framer",
				url: "https://www.framer.com/",
				desc: "AI 辅助网页设计与发布",
				weight: 8,
			},
			{
				title: "Uizard",
				url: "https://uizard.io/",
				desc: "手稿转 UI 原型",
				weight: 7,
			},
			{
				title: "Motiff",
				url: "https://www.motiff.com/",
				desc: "AI 原生界面设计工具",
				badge: "新",
				weight: 6,
			},
		],
	},
];

export function getEnabledNavGroups(): NavGroup[] {
	return navConfig
		.filter((group) => group.enabled !== false)
		.sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))
		.map((group) => ({
			...group,
			items: group.items
				.filter((item) => item.enabled !== false)
				.sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0)),
		}));
}
