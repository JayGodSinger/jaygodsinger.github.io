// AI 工具导航配置

// 单个工具条目
export type NavItem = {
	title: string; // 工具名称
	url: string; // 工具地址
	desc?: string; // 一句话描述
	icon?: string; // astro-icon 图标名，可选
	badge?: string; // 卡片角标，如「新」「热门」
	weight?: number; // 组内权重，数字越大越靠前，默认 0
	enabled?: boolean; // 是否启用，默认 true
};

// 工具分组
export type NavGroup = {
	id: string; // 分组唯一标识，用作锚点 id
	name: string; // 分组名称
	icon?: string; // 分组图标，astro-icon 图标名
	desc?: string; // 分组描述
	moreUrl?: string; // 「查看更多」链接
	weight?: number; // 分组权重，数字越大越靠前，默认 0
	enabled?: boolean; // 是否启用，默认 true
	items: NavItem[]; // 分组内的工具列表
};

// 导航页面配置
export type NavPageConfig = {
	title?: string; // 留空则使用 i18n 文案
	description?: string; // 留空则使用 i18n 文案
};
