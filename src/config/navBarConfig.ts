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
	// AI 编程（学习进阶：先学编程；下拉含 Web3D 互动课堂）
	links.push({
		name: "AI编程",
		url: "/archive/?category=AI%E7%BC%96%E7%A8%8B",
		icon: "mingcute:code-line",
		children: [
			{
				name: "AI编程文章",
				url: "/archive/?category=AI%E7%BC%96%E7%A8%8B",
				icon: "mingcute:book-2-ai-line",
			},
			{
				// 为什么学软件编程（系列总览，对应 posts/coding/why/index.md）
				name: "为什么学软件编程",
				url: "/posts/coding/why/",
				icon: "mingcute:question-line",
			},
			{
				// Web3D 互动课堂（独立 Playground 页面，external 避开 swup 接管）
				name: "Web3D课堂",
				url: "/web3d/",
				icon: "mingcute:cube-3d-line",
				external: true,
			},
			// {
			// 	// Web3D 编程平台（IDE，课程编程与实战，附带课程源码）
			// 	name: "Web3D 编程平台",
			// 	url: "https://github.com/k18edu/ide-web3d",
			// 	icon: "mingcute:code-line",
			// 	external: true,
			// },
			// {
			// 	// Web3D 商业案例（课程宣传素材与实战项目展示）
			// 	name: "Web3D 商业案例",
			// 	url: "https://aieduverse.github.io/Web3D",
			// 	icon: "mingcute:cube-3d-line",
			// 	external: true,
			// }
		],
	});

	// AI 音乐实验室
	links.push({
		name: "AI音乐",
		url: "/posts/aigc/ai-music/",
		icon: "mingcute:music-2-ai-line",
		children: [
			{
				// 栏目总览（对应 posts/aigc/ai-music/index.md）
				name: "AI音乐栏目",
				url: "/posts/aigc/ai-music/",
				icon: "mingcute:book-open-text-line",
			},
			{
				// 为什么学音乐（系列总览，对应 posts/aigc/ai-music/why/index.md）
				name: "为什么学音乐",
				url: "/posts/aigc/ai-music/why/",
				icon: "mingcute:question-line",
			},
			{
				name: "AI音乐文章",
				url: "/archive/?category=AI%E9%9F%B3%E4%B9%90",
				icon: "mingcute:book-2-ai-line",
			},
		],
	});

	// AI 短剧工坊
	links.push({
		name: "AI短剧",
		url: "/archive/?category=AI%E7%9F%AD%E5%89%A7",
		icon: "mingcute:video-ai-line",
		children: [
			{
				name: "AI短剧文章",
				url: "/archive/?category=AI%E7%9F%AD%E5%89%A7",
				icon: "mingcute:book-2-ai-line",
			},
			{
				// 为什么要学 AI 影视短剧（系列总览，对应 posts/aigc/ai-video/why/index.md）
				name: "为什么要学 AI 影视短剧",
				url: "/posts/aigc/ai-video/why/",
				icon: "mingcute:question-line",
			},
		],
	});

	// AI 工具导航（顶层直达）
	// links.push(LinkPresets.Nav);
	// 学生教学（面向学生：k18 阶段 / 学科）
	links.push({
		name: "学生教学",
		url: "/posts/edu/k18/",
		icon: "mingcute:book-3-line",
		children: [
			{
				name: "学生资源总览",
				url: "/posts/edu/k18/",
				icon: "mingcute:book-open-text-line",
			},
			{
				name: "小学",
				url: "/posts/edu/k18/elementary/",
				icon: "mingcute:book-3-line",
			},
			{
				name: "初中",
				url: "/posts/edu/k18/junior/",
				icon: "mingcute:book-2-line",
			},
			{
				name: "高中",
				url: "/posts/edu/k18/high/",
				icon: "mingcute:chart-bar-line",
			},
			{
				name: "大学",
				url: "/posts/edu/k18/college/",
				icon: "mingcute:globe-line",
			},
			{
				name: "跨学段专题",
				url: "/posts/edu/k18/专题/",
				icon: "mingcute:layers-line",
			},
			{
				name: "大脑开发",
				url: "/posts/edu/k18/专题/大脑开发/",
				icon: "mingcute:brain-line",
			},
		],
	});

	// 职场（面向职场人士）
	links.push({
		name: "职场",
		url: "/posts/edu/",
		icon: "mingcute:briefcase-line",
		children: [
			{
				name: "职场资源总览",
				url: "/posts/edu/",
				icon: "mingcute:book-open-text-line",
			},
			{
				name: "商业",
				url: "/posts/edu/business/",
				icon: "mingcute:briefcase-line",
			},
			{
				name: "经济",
				url: "/posts/edu/economy/",
				icon: "mingcute:chart-line-line",
			},
			{
				name: "知识管理",
				url: "/posts/edu/kms/",
				icon: "mingcute:compass-line",
			},
			{
				name: "哲学与人生思考",
				url: "/posts/edu/philosophy/",
				icon: "mingcute:brain-line",
			},
			{
				name: "人文阅读",
				url: "/posts/edu/culture/",
				icon: "mingcute:book-2-line",
			},
			{
				name: "海外发展",
				url: "/posts/edu/overseas/",
				icon: "mingcute:globe-line",
			},
			{
				name: "科技前沿",
				url: "/posts/edu/tech/",
				icon: "mingcute:flask-line",
			},
			{
				name: "职场书单",
				url: "/posts/edu/booklist/worker/",
				icon: "mingcute:bookmark-line",
			},
		],
	});
	// 入门教程（合集入口）
	// links.push({
	// 	name: "入门教程",
	// 	url: "/archive/",
	// 	icon: "mingcute:book-2-ai-line",
	// 	children: [
	// 		{
	// 			name: "免费工具箱", // 免费工具箱（收集相关工具的文章）
	// 			url: "/posts/toolkit/",
	// 			icon: "mingcute:construction-line",
	// 			children: [
	// 				{
	// 					name: "AI 音乐",
	// 					url: "/posts/toolkit/ai-music/",
	// 					icon: "mingcute:music-2-ai-line",
	// 				},
	// 				{
	// 					name: "AI 短剧",
	// 					url: "/posts/toolkit/ai-video/",
	// 					icon: "mingcute:video-ai-line",
	// 				},
	// 				{
	// 					name: "AI 绘图",
	// 					url: "/posts/toolkit/ai-art/",
	// 					icon: "mingcute:palette-line",
	// 				},
	// 				{
	// 					name: "AI 编程",
	// 					url: "/posts/toolkit/ai-coding/",
	// 					icon: "mingcute:code-line",
	// 				},
	// 				{
	// 					name: "AI 建站",
	// 					url: "/posts/toolkit/ai-website/",
	// 					icon: "mingcute:globe-line",
	// 				},
	// 				{
	// 					name: "AI 3D",
	// 					url: "/posts/toolkit/ai-3d/",
	// 					icon: "mingcute:cube-3d-line",
	// 				},
	// 				{
	// 					name: "AI 游戏",
	// 					url: "/posts/toolkit/ai-game/",
	// 					icon: "mingcute:game-1-line",
	// 				},
	// 			],
	// 		},

	// 		// 从零开始路线
	// 		{
	// 			name: "从零开始",
	// 			url: "/posts/start-here/",
	// 			icon: "mingcute:book-2-line",
	// 		},
	// 	],
	// });

	// 我的及其子菜单
	links.push({
		name: "我的",
		url: "#",
		icon: "mingcute:user-3-line",
		children: [
			// 关于我
			LinkPresets.About,
			// 动态
			LinkPresets.Dynamic,

			// 项目
			LinkPresets.Projects,

			// 课程（src/content/course 中已提交的文件）
			LinkPresets.Course,

			// 相册
			LinkPresets.Gallery,

			// AI 工具导航
			LinkPresets.Nav,

			// 书签导航
			LinkPresets.Booknav,

			// 捐赠（支持内容创作 / 课程试水的软入口）
			LinkPresets.Sponsor,

			// 留言
			LinkPresets.Guestbook,
			// 友链
			LinkPresets.Friends,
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
		children: [LinkPresets.Archive, LinkPresets.Tags],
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
	Course: {
		name: "课程",
		url: "/course/",
		icon: "mingcute:book-3-line",
		pageKey: "course",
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
	Nav: {
		name: "AI工具导航",
		url: "/nav/",
		icon: "mingcute:compass-line",
		pageKey: "nav",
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
