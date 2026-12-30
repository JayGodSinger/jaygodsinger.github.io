import type { SponsorConfig } from "../types/sponsorConfig";

export const sponsorConfig: SponsorConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "☕ 支持更多实用课程",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description:
		"写拆解、做实验、出歌都要花时间和成本。请我一杯咖啡，或直接赞助一次「提示词拆解 / 新歌上线」；想系统跟着做，可以看《从零做作品》系列课程，入门教程先上手。",

	// 捐赠用途说明
	usage:
		"你的支持会用于 AI 工具订阅、算力与音乐发布费用，以及入门教程和实验日志的持续更新。",

	// 无真实捐赠数据时不展示列表，避免示例数据损害可信度
	showSponsorsList: false,

	// 是否显示评论区，需要先在commentConfig.ts启用评论系统
	showComment: true,

	// 是否在文章详情页底部显示捐赠按钮
	showButtonInPost: true,

	// 捐赠方式列表（仅保留本站真实收款码）
	methods: [
		{
			name: "支付宝",
			icon: "fa7-brands:alipay",
			// 收款码图片路径（对应 public/assets/images/sponsor/alipay.jpg）
			qrCode: "/assets/images/sponsor/alipay.jpg",
			link: "",
			description: "使用 支付宝 扫码捐赠",
			enabled: true,
		},
		{
			name: "微信",
			icon: "fa7-brands:weixin",
			qrCode: "/assets/images/sponsor/wechat.jpg",
			link: "",
			description: "使用 微信 扫码捐赠",
			enabled: true,
		},
		{
			name: "ko-fi",
			icon: "simple-icons:kofi",
			qrCode: "",
			link: "https://ko-fi.com/cuteleaf",
			description: "Buy a Coffee for Firefly",
			enabled: true,
		},
		{
			name: "爱发电",
			icon: "simple-icons:afdian",
			qrCode: "",
			link: "https://ifdian.net/a/cuteleaf",
			description: "通过 爱发电 进行捐赠",
			enabled: true,
		},
	],

	// 捐赠者列表（可选）
	sponsors: [
		// 示例：已实名捐赠者
		{
			name: "霸总",
			avatar:
				"https://weavatar.com/avatar/d252655d40d6874417a720bad0a6c5f77f8f6a1fd2f882f8f338402dc37e4190?s=640",
			amount: "¥99999",
			date: "2025-10-01",
		},
		// 示例：匿名捐赠者
		{
			name: "匿名用户",
			// avatar: "",
			amount: "¥888",
			date: "2025-10-01",
		},
	],
};
