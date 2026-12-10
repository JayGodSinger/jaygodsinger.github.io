import {
	type NavBarConfig,
	type NavBarLink,
	type NavBarSearchConfig,
	NavBarSearchMethod,
} from "../types/navBarConfig";

// ============================================================================
// 导航栏配置 - 根据顺序动态生成导航栏链接
// NavBar Configuration - Dynamically generate navigation bar links based on order
// ============================================================================
const getDynamicNavBarConfig = (): NavBarConfig => {
	// 基础导航栏链接
	const links: NavBarLink[] = [];

	// 主页
	links.push(LinkPresets.Home);

	// ── 三大内容栏目（顶层直达，转化入口）──
	// AI 音乐实验室
	links.push({
		name: "AI音乐",
		url: "/category/AI%E9%9F%B3%E4%B9%90/",
		icon: "mingcute:music-2-ai-line",
	});

	// AI 短剧工坊
	links.push({
		name: "AI短剧",
		url: "/category/AI%E7%9F%AD%E5%89%A7/",
		icon: "mingcute:video-ai-line",
	});

	// AI 应用
	links.push({
		name: "AI应用",
		url: "/category/AI%E5%B0%8F%E5%BA%94%E7%94%A8/",
		icon: "mingcute:terminal-ai-line",
	});

	// 免费教程（合集入口）
	links.push({
		name: "免费教程",
		url: "/archive/",
		icon: "mingcute:book-2-ai-line",
		children: [
			// 免费工具箱（各课程的前置免费资源）
			{
				name: "免费工具箱",
				url: "/projects/ai-music/toolkit/",
				icon: "mingcute:construction-line",
				children: [
					{
						name: "AI 音乐",
						url: "/projects/ai-music/toolkit/",
						icon: "mingcute:music-2-ai-line",
					},
					{
						name: "AI 短剧",
						url: "/projects/ai-video/toolkit/",
						icon: "mingcute:video-ai-line",
					},
					{
						name: "AI 绘图",
						url: "/projects/ai-comfyui/toolkit/",
						icon: "mingcute:palette-line",
					},
					{
						name: "AI 编程",
						url: "/projects/ai-coding/toolkit/",
						icon: "mingcute:code-line",
					},
					{
						name: "AI 建站",
						url: "/projects/ai-website/toolkit/",
						icon: "mingcute:globe-line",
					},
					{
						name: "AI 3D",
						url: "/projects/ai-3d/toolkit/",
						icon: "mingcute:cube-3d-line",
					},
					{
						name: "AI 游戏",
						url: "/projects/ai-game/toolkit/",
						icon: "mingcute:game-1-line",
					},
				],
			},

			// 从零开始路线
			{
				name: "从零开始",
				url: "/posts/start-here/",
				icon: "mingcute:book-2-line",
			},

			// 友链
			LinkPresets.Friends,

			// 留言
			LinkPresets.Guestbook,
		],
	});

	// 我的及其子菜单
	links.push({
		name: "我的",
		url: "#",
		icon: "mingcute:user-3-line",
		children: [
			// 动态
			LinkPresets.Dynamic,

			// 项目
			LinkPresets.Projects,

			// 相册
			LinkPresets.Gallery,

			// 书签导航
			LinkPresets.Booknav,

			// 哔哩哔哩追番
			LinkPresets.Bilibili,

			// 番组计划
			LinkPresets.Bangumi,

			// VNDB
			LinkPresets.VNDB,

			// MyAnimeList
			LinkPresets.MAL,
		],
	});

	// 更多：归档 / 标签 / 项目 / 动态
	links.push({
		name: "更多",
		url: "#",
		icon: "mingcute:appstore-line",
		children: [
			LinkPresets.Archive,
			LinkPresets.Tags,
			LinkPresets.Projects,
			LinkPresets.Dynamic,
		],
	});

	// 关于
	links.push({
		name: "关于我",
		url: "/about/",
		icon: "mingcute:information-line",
		children: [
			// 关于页面
			LinkPresets.About,
			// 捐赠（支持内容创作 / 课程试水的软入口）
			LinkPresets.Sponsor,
			// 留言
			LinkPresets.Guestbook,
		],
	});

	// 自定义导航栏链接
	// links.push({
	// 	name: "链接",
	// 	url: "#",
	// 	icon: "mingcute:link-2-line",
	// 	// 子菜单
	// 	children: [
	// 		{name: "GitHub", url: "https://jaygodsinger.github.io",	external: true,	icon: "fa7-brands:github", },
	// 		{name: "Gitee", url: "https://gitee.com/CuteLeaf/Firefly",	external: true,	icon: "fa7-brands:gitee", },
	// 		{name: "Firefly文档", url: "https://docs-firefly.cuteleaf.cn", external: true, icon: "material-symbols:docs", },
	// 	],
	// });

	// 文档链接
	// links.push({
	// 	name: "文档",
	// 	url: "https://docs-firefly.cuteleaf.cn",
	// 	external: true,
	// 	icon: "material-symbols:docs",
	// });

	return { links } as NavBarConfig;
};

// 导航搜索配置
export const navBarSearchConfig: NavBarSearchConfig = {
	method: NavBarSearchMethod.PageFind,
};

// ============================================================================
// 链接预设 - 可自由自定义导航栏链接的名称、图标和URL
// Link Presets - Allows free customization of the name, icon, and URL of navigation bar links
// ============================================================================
export const LinkPresets: Record<string, NavBarLink> = {
	Home: {
		name: "主页",
		url: "/",
		icon: "mingcute:home-1-line",
	},
	Archive: {
		name: "归档",
		url: "/archive/",
		icon: "mingcute:archive-line",
		pageKey: "archive",
	},
	Categories: {
		name: "分类",
		url: "/categories/",
		icon: "mingcute:folder-2-line",
	},
	Tags: {
		name: "标签",
		url: "/tags/",
		icon: "mingcute:hashtag-line",
		pageKey: "tags",
	},
	Series: {
		name: "系列",
		url: "/series/",
		icon: "mingcute:layers-line",
	},
	Friends: {
		name: "友链",
		url: "/friends/",
		icon: "mingcute:link-2-line",
		pageKey: "friends",
	},
	Guestbook: {
		name: "留言",
		url: "/guestbook/",
		icon: "mingcute:message-1-line",
		pageKey: "guestbook",
	},
	Dynamic: {
		name: "动态",
		url: "/dynamic/",
		icon: "mingcute:chat-1-line",
		pageKey: "dynamic",
	},
	Projects: {
		name: "项目实战",
		url: "/projects/",
		icon: "mingcute:rocket-line",
		pageKey: "projects",
	},
	Gallery: {
		name: "相册",
		url: "/gallery/",
		icon: "mingcute:photo-album-line",
		pageKey: "gallery",
	},
	Booknav: {
		name: "书签导航",
		url: "/booknav/",
		icon: "mingcute:bookmark-line",
		pageKey: "booknav",
	},
	Bilibili: {
		name: "哔哩哔哩",
		url: "/bilibili/",
		icon: "mingcute:tv-2-line",
		pageKey: "bilibili",
	},
	Bangumi: {
		name: "番组计划",
		url: "/bangumi/",
		icon: "mingcute:film-line",
		pageKey: "bangumi",
	},
	VNDB: {
		name: "VNDB",
		url: "/vndb/",
		icon: "mingcute:book-2-line",
		pageKey: "vndb",
	},
	MAL: {
		name: "AnimeList",
		url: "/myanimelist/",
		icon: "mingcute:book-3-line",
		pageKey: "mal",
	},
	Sponsor: {
		name: "捐赠",
		url: "/sponsor/",
		icon: "mingcute:heart-line",
		pageKey: "sponsor",
	},
	About: {
		name: "关于我",
		url: "/about/",
		icon: "mingcute:user-3-line",
	},
};

export const navBarConfig: NavBarConfig = getDynamicNavBarConfig();
