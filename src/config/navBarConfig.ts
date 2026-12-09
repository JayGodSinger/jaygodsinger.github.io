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
		name: "🎵 AI音乐",
		url: "/category/AI%E9%9F%B3%E4%B9%90/",
		icon: "material-symbols:music-note",
	});

	// AI 短剧工坊
	links.push({
		name: "🎬 AI短剧",
		url: "/category/AI%E7%9F%AD%E5%89%A7/",
		icon: "material-symbols:movie",
	});

	// AI 应用
	links.push({
		name: "💻 AI应用",
		url: "/category/AI%E5%B0%8F%E5%BA%94%E7%94%A8/",
		icon: "material-symbols:terminal",
	});

	// 免费教程（合集入口）
	links.push({
		name: "📚 免费教程",
		url: "/archive/",
		icon: "material-symbols:menu-book",
		children: [
			// 免费工具箱（各课程的前置免费资源）
			{
				name: "🧰 免费工具箱",
				url: "/projects/ai-music/toolkit/",
				icon: "material-symbols:construction",
				children: [
					{ name: "🎵 AI 音乐", url: "/projects/ai-music/toolkit/" },
					{ name: "🎬 AI 短剧", url: "/projects/ai-video/toolkit/" },
					{ name: "🖼️ AI 绘图", url: "/projects/ai-comfyui/toolkit/" },
					{ name: "💻 AI 编程", url: "/projects/ai-coding/toolkit/" },
					{ name: "🚀 AI 建站", url: "/projects/ai-website/toolkit/" },
					{ name: "🧊 AI 3D", url: "/projects/ai-3d/toolkit/" },
					{ name: "🎮 AI 游戏", url: "/projects/ai-game/toolkit/" },
				],
			},

			// 从零开始路线
			{
				name: "🚀 从零开始",
				url: "/posts/start-here/",
				icon: "material-symbols:rocket-launch",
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
		icon: "material-symbols:person",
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
		icon: "material-symbols:apps",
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
		icon: "material-symbols:info",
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
	// 	icon: "material-symbols:link",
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
		icon: "material-symbols:home",
	},
	Archive: {
		name: "归档",
		url: "/archive/",
		icon: "material-symbols:archive",
	},
	Categories: {
		name: "分类",
		url: "/categories/",
		icon: "material-symbols:folder-open-rounded",
	},
	Tags: {
		name: "标签",
		url: "/tags/",
		icon: "material-symbols:tag-rounded",
	},
	Series: {
		name: "系列",
		url: "/series/",
		icon: "material-symbols:layers",
	},
	Friends: {
		name: "友链",
		url: "/friends/",
		icon: "material-symbols:link-2-rounded",
		pageKey: "friends",
	},
	Guestbook: {
		name: "留言",
		url: "/guestbook/",
		icon: "material-symbols:chat",
		pageKey: "guestbook",
	},
	Dynamic: {
		name: "动态",
		url: "/dynamic/",
		icon: "material-symbols:forum-rounded",
		pageKey: "dynamic",
	},
	Projects: {
		name: "🧰 项目实战",
		url: "/projects/",
		icon: "material-symbols:rocket-launch",
		pageKey: "projects",
	},
	Gallery: {
		name: "相册",
		url: "/gallery/",
		icon: "material-symbols:photo-library",
		pageKey: "gallery",
	},
	Booknav: {
		name: "书签导航",
		url: "/booknav/",
		icon: "material-symbols:bookmarks",
		pageKey: "booknav",
	},
	Bilibili: {
		name: "哔哩哔哩",
		url: "/bilibili/",
		icon: "fa7-brands:bilibili",
		pageKey: "bilibili",
	},
	Bangumi: {
		name: "番组计划",
		url: "/bangumi/",
		icon: "material-symbols:movie",
		pageKey: "bangumi",
	},
	VNDB: {
		name: "VNDB",
		url: "/vndb/",
		icon: "material-symbols:chrome-reader-mode-rounded",
		pageKey: "vndb",
	},
	MAL: {
		name: "AnimeList",
		url: "/myanimelist/",
		icon: "material-symbols:menu-book",
		pageKey: "mal",
	},
	Sponsor: {
		name: "捐赠",
		url: "/sponsor/",
		icon: "material-symbols:favorite",
		pageKey: "sponsor",
	},
	About: {
		name: "关于我",
		url: "/about/",
		icon: "material-symbols:person",
	},
};

export const navBarConfig: NavBarConfig = getDynamicNavBarConfig();
