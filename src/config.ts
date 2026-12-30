import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "wsthtk",
	subtitle: "工程复盘 · AI 工作流 · 随笔",
	lang: "zh_CN", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 210, // Default hue for the theme color, from 0 to 360. e.g. crimson: 10, slate: 210, cyan: 250
		fixed: false, // Hide the theme color picker for visitors
	},
	banner: {
		enable: true,
		src: "assets/images/banner.webp", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false,
			text: "画师：音書（米游社）",
			url: "",
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the default favicon
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/wsthtk",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "", // 留空则不显示头像，仅展示极简文字名片
	name: "wsthtk",
	bio: "写点代码、工具和随手记。",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/wsthtk",
		},
		// 按需取消注释并填写真实公开链接：
		// {
		// 	name: "X",
		// 	icon: "fa6-brands:x-twitter",
		// 	url: "https://x.com/<your-handle>",
		// },
		// {
		// 	name: "Email",
		// 	icon: "fa6-solid:envelope",
		// 	url: "mailto:<your-public-email>",
		// },
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
