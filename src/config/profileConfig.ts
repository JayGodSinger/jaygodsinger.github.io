import type { ProfileConfig } from "../types/profileConfig";

export const profileConfig: ProfileConfig = {
	// 头像
	// 图片路径支持三种格式：
	// 1. public 目录（以 "/" 开头，不优化）："/assets/images/avatar.webp"
	// 2. src 目录（不以 "/" 开头，自动优化但会增加构建时间，推荐）："assets/images/avatar.webp"
	// 3. 远程 URL："https://example.com/avatar.jpg"
	avatar: "/assets/images/avatar.avif",

	// 名字
	name: "Jay神 云歌手",

	// 个人签名
	bio: "上班族 | 用业余时间做 AI：60 首原创歌曲 · 从零搭的博客 · 在做的 AI 短剧。全过程公开——花了多少、卡在哪、怎么解决。",

	// 链接配置
	// 图标集：fa7-brands，fa7-regular，fa7-solid，material-symbols，simple-icons
	// 访问https://icones.js.org/ 获取图标代码，
	// 如果想使用尚未包含相应的图标集，则需要安装它
	// `pnpm add @iconify-json/<icon-set-name>`
	// showName: true 时显示图标和名称，false 时只显示图标
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/JayGodSinger",
			showName: false,
		},
		{
			name: "网易云音乐",
			icon: "fa7-brands:spotify",
			url: "https://music.163.com/#/artist?id=129104317",
			showName: false,
		},
		{
			name: "哔哩哔哩",
			icon: "fa7-brands:bilibili",
			url: "https://space.bilibili.com/470685480",
			showName: false,
		},
		{
			name: "小红书",
			icon: "simple-icons:xiaohongshu",
			url: "https://www.xiaohongshu.com/user/profile/59fd4d764eacab58a2b72b58",
			showName: false,
		},
		{
			name: "抖音",
			icon: "simple-icons:douyin",
			url: "https://www.douyin.com/user/61235175433",
			showName: false,
		},
		{
			name: "留言板",
			icon: "fa7-solid:envelope",
			url: "/guestbook/",
			showName: false,
		},
		{
			name: "RSS",
			icon: "fa7-solid:rss",
			url: "/rss/",
			showName: false,
		},
		{
			name: "Atom",
			icon: "fa7-solid:atom",
			url: "/atom/",
			showName: false,
		},
	],
};
