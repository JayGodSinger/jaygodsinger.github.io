/**
 * 转化链路统一常量（Conversion Constants）
 * ------------------------------------------------------------------
 * 目的：把散落在 HomeFunnel / trial / start-here / 公告 等 N 处的
 *       付费入口、试玩入口、案例ID 收敛到「一处定义」，改价/换群/换案例
 *       只改本文件，不用全站翻。
 *
 * 使用：import { PLANET_URL, TRIAL_EXAMPLE_ID, buildIdeUrl } from
 *       "@/consts/conversion";
 */

/** 知识星球（唯一真实付费入口）——换群/换链接只改这里 */
export const PLANET_URL = "https://wx.zsxq.com/group/15551218841422";

/**
 * 「在线试玩」真实案例 ID。
 * 之前写的是 ?lesson=solar-system&autorun=1 —— IDE 并不解析该参数，
 * 且 solar-system 案例不存在（真实目录是 three-01 ... 共 29 门）。
 * 这里改成确定存在的案例；若 IDE 支持 ?example= 路由则自动打开，
 * 否则退化为「打开 IDE 首页」，文案也相应降级。
 */
export const TRIAL_EXAMPLE_ID = "three-01";

/** IDE 在线试玩基础地址（按你 IDE 实际部署路径调整）——210e 修正：与 IDE Pages 部署路径 /ide-web3d/ 一致 */
export const IDE_BASE_URL = "/ide-web3d/";

/** 「在线试玩」吸引付费学习的酷炫案例（圣诞树 WebGL 演示）。
 *  IDE 尚未支持 ?example= 路由前，试玩 CTA 直接指向该独立 HTML，
 *  让用户先看到酷炫 3D 效果，再决定付费学习。
 *  部署后对应 https://k18edu.github.io/ide-web3d/demo/xmas-tree/index.html
 */
export const IDE_DEMO_URL = "https://k18edu.github.io/ide-web3d/demo/xmas-tree/index.html";

/**
 * 是否让 IDE 支持 URL 参数自动打开案例。
 * - true  : 生成 `${IDE_BASE_URL}?example=${TRIAL_EXAMPLE_ID}&autorun=1`（210 批次：IDE 已加路由解析）
 * - false : 只跳 IDE 首页，不承诺「自动打开」（文案会自动降级，避免空头支票）
 * 210 批次已翻转：IDE 侧（EduWeb3D/IDE）已实现 ?example= 路由 + autorun 自动运行。
 */
export const IDE_SUPPORTS_EXAMPLE_PARAM = true;

/** 生成试玩链接（唯一出口） */
export function buildIdeUrl(exampleId: string = TRIAL_EXAMPLE_ID): string {
  if (IDE_SUPPORTS_EXAMPLE_PARAM) {
    return `${IDE_BASE_URL}?example=${encodeURIComponent(exampleId)}&autorun=1`;
  }
  return IDE_BASE_URL;
}

/** 带 UTM 的出站链接（社媒分平台统计转化用，P2-UTM） */
export function withUtm(
  url: string,
  opts: { source: string; medium?: string; campaign?: string; term?: string; content?: string }
): string {
  const u = new URL(url, "https://jaygodsinger.github.io");
  u.searchParams.set("utm_source", opts.source);
  if (opts.medium) u.searchParams.set("utm_medium", opts.medium);
  if (opts.campaign) u.searchParams.set("utm_campaign", opts.campaign);
  if (opts.term) u.searchParams.set("utm_term", opts.term);
  if (opts.content) u.searchParams.set("utm_content", opts.content);
  // 若是相对路径，返回 pathname+search，避免 absolUTM 破坏站内相对链接
  return url.startsWith("http") ? u.toString() : `${u.pathname}${u.search}`;
}

/** 站点信息（OG / canonical 用） */
export const SITE_ORIGIN = "https://jaygodsinger.github.io";
export const SITE_NAME = "Jay神 · 云歌手";
export const SITE_DESC =
  "用业余时间做 AI：60 首原创歌曲 · 从零搭的博客 · 在做的 AI 短剧。全过程公开——花了多少、卡在哪、怎么解决。";
