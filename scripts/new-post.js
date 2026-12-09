/* This is a script to create a new post markdown file with front-matter.
 * Enhanced: auto file into posts/YYYY/MM/, clean slug (no date prefix),
 * supports --category / --tags / --draft / --folder (co-located cover).
 *
 * Usage:
 *   pnpm new-post <标题> [options]
 *
 * Options:
 *   --category <名称>   分类，默认「未分类」。常用：AI音乐 / AI短剧 / AI小应用
 *   --tags <a,b,c>      标签，逗号分隔
 *   --draft             以草稿创建（不进首页/归档/RSS），默认 false
 *   --folder            创建为「同名文件夹/index.md」，便于放本地配图 cover.webp
 *   --month <YYYY-MM>   指定归档月份，默认当前月（如 2026-12）
 *   --slug <自定义>     手动指定 slug，默认由标题拼音生成
 *
 * Examples:
 *   pnpm new-post 我做的第一首国风电子 --category AI音乐 --tags Suno,国风
 *   pnpm new-post 用AI剪一条短剧 --category AI短剧 --folder
 *   pnpm new-post 内部备忘 --draft
 */

import fs from "node:fs";
import path from "node:path";

// pinyin-pro 为可选依赖：装了就用它把中文转拼音，没装则中文标题需手动 --slug
let pinyin = null;
try {
	const mod = await import("pinyin-pro");
	pinyin = mod.pinyin;
} catch {
	pinyin = null;
}

const args = process.argv.slice(2);
const FLAGS_WITH_VALUE = new Set(["category", "tags", "month", "slug"]);
const positional = [];
for (let i = 0; i < args.length; i++) {
	const a = args[i];
	if (a.startsWith("--")) {
		const name = a.slice(2);
		if (FLAGS_WITH_VALUE.has(name)) i++; // 跳过该 flag 的值
	} else {
		positional.push(a);
	}
}
const hasFlag = (name) => args.includes(`--${name}`);
const getFlag = (name) => {
	const i = args.findIndex((a) => a === `--${name}`);
	return i !== -1 && args[i + 1] && !args[i + 1].startsWith("--")
		? args[i + 1]
		: "";
};

if (positional.length === 0) {
	console.error(
		`Error: No title argument provided
Usage: pnpm new-post <标题> [--category 名称] [--tags a,b,c] [--draft] [--folder] [--month YYYY-MM] [--slug xxx]`,
	);
	process.exit(1);
}

const rawTitle = positional.join(" ");

// --- options ---
const category = getFlag("category") || "未分类";
const tagsRaw = getFlag("tags");
const tags = tagsRaw
	? tagsRaw
			.split(/[,，]/)
			.map((t) => t.trim())
			.filter(Boolean)
	: [];
const isDraft = hasFlag("draft");
const asFolder = hasFlag("folder");
const customSlug = getFlag("slug");
const monthOpt = getFlag("month"); // YYYY-MM

// --- date ---
const today = new Date();
const y = today.getFullYear();
const m = String(today.getMonth() + 1).padStart(2, "0");
const d = String(today.getDate()).padStart(2, "0");
const published = `${y}-${m}-${d}`;

// archive folder: YYYY/MM
let yearDir, monthDir;
if (monthOpt && /^\d{4}-\d{2}$/.test(monthOpt)) {
	[yearDir, monthDir] = monthOpt.split("-");
} else {
	yearDir = String(y);
	monthDir = m;
}

// --- slug from title (Chinese → pinyin), or custom ---
function toSlug(input) {
	if (!/[一-鿿]/.test(input)) {
		return input
			.toLowerCase()
			.replace(/[^a-z0-9-]/g, "-")
			.replace(/-+/g, "-")
			.replace(/^-|-$/g, "");
	}
	// 含中文但未安装 pinyin-pro：无法自动转，返回空交由上层提示手动 --slug
	if (!pinyin) return "";
	const chars = [...input];
	const parts = [];
	let buf = "";
	for (const ch of chars) {
		if (/[一-鿿]/.test(ch)) {
			if (buf) {
				parts.push(buf);
				buf = "";
			}
			parts.push(pinyin(ch, { toneType: "none", type: "array" })[0]);
		} else if (/[a-zA-Z0-9]/.test(ch)) {
			buf += ch;
		} else {
			if (buf) {
				parts.push(buf);
				buf = "";
			}
		}
	}
	if (buf) parts.push(buf);
	return parts
		.join("-")
		.toLowerCase()
		.replace(/[^a-z0-9-]/g, "")
		.replace(/-+/g, "-")
		.replace(/^-|-$/g, "");
}

const slug = customSlug ? customSlug : toSlug(rawTitle);
if (!slug) {
	console.error(
		pinyin
			? "Error: 无法从标题生成 slug，请用 --slug 手动指定英文别名"
			: "Error: 标题含中文，但当前未安装 pinyin-pro，无法自动转拼音。\n  请先 pnpm install，或用 --slug 手动指定英文别名，例如：\n  pnpm new-post 标题 --slug my-first-post",
	);
	process.exit(1);
}

// --- path ---
const POSTS_ROOT = "./src/content/posts";
const relDir = path.join(yearDir, monthDir);
let fullPath, displayPath;
if (asFolder) {
	// posts/YYYY/MM/slug/index.md
	const folder = path.join(POSTS_ROOT, relDir, slug);
	fullPath = path.join(folder, "index.md");
	displayPath = path.join(folder, "");
} else {
	// posts/YYYY/MM/slug.md
	fullPath = path.join(POSTS_ROOT, relDir, `${slug}.md`);
	displayPath = fullPath;
}

if (fs.existsSync(fullPath)) {
	console.error(`Error: ${fullPath} 已存在，换个别名或用 --slug 指定`);
	process.exit(1);
}

fs.mkdirSync(path.dirname(fullPath), { recursive: true });

const tagsStr = tags.length ? `[${tags.join(", ")}]` : "[]";
const content = `---
title: ${rawTitle}
published: ${published}
description: ""
image: ""
tags: ${tagsStr}
category: ${category}
draft: ${isDraft}
lang: ""
slug: ${slug}
pinned: false
comment: true
---

`;

fs.writeFileSync(fullPath, content);

const url = `/posts/${yearDir}/${monthDir}/${slug}/`;
console.log(`✅ 已创建：${displayPath}`);
console.log(`🔗 访问地址：${url}`);
if (asFolder) {
	console.log("📷 配图放进同目录，正文用相对路径引用：![封面](./cover.webp)");
}
if (isDraft) {
	console.log("📝 草稿模式：线上不展示，开发时（pnpm dev）可见");
}
