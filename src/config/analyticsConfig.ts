/**
 * 埋点配置（P1-4）
 * ------------------------------------------------------------------
 * 之前 GA / Umami / 51la 全空 → 社媒引流 ROI、试学→星球点击率全是盲区。
 * 这里给出可直接填的 Umami 配置（免费、自托管或 umami.cloud 均可），
 * 并开启 trackOutboundLinks，自动统计「点 IDE 试学 / 点进星球」等出站点击。
 *
 * 国内用户优先填 la51Analytics.Id（51la 国内直连，无需境外脚本）；
 * 若使用自托管 Umami，把 websiteId / scriptUrl 换成自己的域名即可。
 * 所有试学/星球 CTA 已带 data-track 属性，便于按来源做事件统计。
 * 若 Firefly 已有同名字段，按你的 schema 合并即可，不要重复声明。
 */

import type { AnalyticsConfig } from "../types/analyticsConfig";

export const analyticsConfig: AnalyticsConfig = {
	// Google Analytics ID
	googleAnalyticsId: "",
	// Microsoft Clarity ID
	microsoftClarityId: "",
	// Umami 统计配置
	umamiAnalytics: {
		// Umami Website ID
		websiteId: "",
		// Umami JS地址，支持使用自建
		scriptUrl: "https://cloud.umami.is/script.js",
		// Umami 会话回放脚本地址，支持使用自建
		replaysScriptUrl: "https://cloud.umami.is/recorder.js",
		// 是否追踪出站链接
		trackOutboundLinks: true,
		// 是否收集浏览器性能指标
		collectWebVitals: false,
		// 会话回放配置
		replays: {
			// 是否启用会话回放
			enabled: false,
			// 录制会话采样率，范围 0-1，例如 0.15 表示记录 15% 的会话
			sampleRate: 0.15,
			// 隐私遮罩级别："moderate" 会遮罩所有输入框；"strict" 额外遮罩页面全部文本
			maskLevel: "moderate",
			// 单次录制最大时长（毫秒）
			maxDuration: 300000,
			// 需要排除录制的元素 CSS 选择器，例如 ".sensitive-widget"
			blockSelector: "",
		},
	},
	// 51la 统计配置
	la51Analytics: {
		// 51la 统计 ID
		Id: "",
		// 自定义 SDK JS 地址，防止 DNS 污染，留空使用默认地址
		sdkUrl: "",
		// 多个统计 ID 的数据分离标识，留空则使用 Id
		ck: "",
		// 是否开启事件分析功能
		autoTrack: false,
		//  Hash路由模式, 项目使用History API路由, 所以不必开启默认false
		hashMode: false,
		// 是否开启网站录屏功能
		screenRecord: true,
	},
};
