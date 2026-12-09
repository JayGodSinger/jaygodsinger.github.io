import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "🎁 免费学 AI 做作品",

	// 公告内容
	content: "60 首歌曲原创作者｜免费拆解 AI 音乐 / AI 短剧 / AI App完整做法，加微信 35928252 领《AI 创作入门资料》",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "从这开始 →",
		// 链接 URL
		url: "/posts/start-here/",
		// 内部链接
		external: false,
	},
};
