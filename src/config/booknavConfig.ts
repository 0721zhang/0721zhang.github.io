import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";

// 书签导航页面配置
export const booknavPageConfig: BooknavPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// favicon 自动获取配置
	favicon: {
		// 书签未填写 icon 时，是否自动获取目标站点的 favicon 图标
		enabled: true,

		// favicon 接口地址，{domain} 为占位符，会被替换成目标站点域名
		// 更换接口只需保证地址里含有 {domain}，例如：
		//   https://a.favicon.im/{domain}
		//   https://favicon.im/{domain}
		api: "https://a.favicon.im/{domain}",
	},
};

// 书签导航配置
// 每个数组项是一个分类组，分类组内的 items 是该分类下的书签
// 提示：url 请用「干净的地址」，不要带 sid / token / 邮箱等私人参数
//       如果站点首页就能到，优先用首页地址
export const booknavConfig: BooknavGroup[] = [
	{
		id: "ai",
		name: "AI 助手",
		icon: "material-symbols:chat-outline-rounded",
		desc: "常用的对话与模型平台",
		weight: 100,
		items: [
			{
				title: "ChatGPT",
				url: "https://chatgpt.com/",
				desc: "适合学习用的免费模型",
				weight: 10,
			},
			{
				title: "DeepSeek",
				url: "https://platform.deepseek.com/",
				desc: "给哦鲸鲸充token用的",
				weight: 9,
			},
			{
				title: "Grok",
				url: "https://grok.com/",
				desc: "现在是XSI了",
				weight: 8,
			},
			{
				title: "MiniMax",
				url: "https://platform.minimaxi.com/",
				desc: "角色扮演模型说是",
				weight: 7,
			},
			{
				title: "DeepSider",
				url: "https://web.deepsider.online/chat/",
				desc: "国外模型挺全的",
				weight: 6,
			},
			{
				title: "OfoxAI",
				url: "https://app.ofox.io/dashboard",
				desc: "有点贵的API中转站",
				weight: 5,
			},
			{
				title: "LLM Leaderboard",
				url: "https://arena.ai/leaderboard/text",
				desc: "AI天阶榜",
				weight: 4,
			},
			{
				title: "Aizex",
				url: "https://aizex.net/",
				desc: "GPT合租",
				weight: 3,
			},
		],
	},
	{
		id: "dev",
		name: "开发",
		icon: "material-symbols:code-rounded",
		desc: "写代码会用到的",
		weight: 90,
		items: [
			{
				title: "GitHub",
				url: "https://github.com/",
				desc: "下载一些奇奇怪怪的工具",
				weight: 10,
			},
			{
				title: "Lean Web",
				url: "https://live.lean-lang.org/",
				desc: "Lean 定理证明器在线版",
				weight: 9,
			},
		],
	},
	{
		id: "study",
		name: "学习",
		icon: "material-symbols:school-outline-rounded",
		desc: "查资料、看论文",
		weight: 80,
		items: [
			{
				title: "arXiv",
				url: "https://arxiv.org/",
				desc: "预印本论文库",
				weight: 10,
			},
			{
				title: "维基百科",
				url: "https://zh.wikipedia.org/",
				desc: "自由的百科全书",
				weight: 9,
			},
			{
				title: "学习通",
				url: "https://i.chaoxing.com/",
				desc: "超星学习平台",
				weight: 8,
			},
			{
				title: "Python cryptography 文档",
				url: "https://cryptography.io/en/stable/hazmat/primitives/aead/",
				desc: "官方文档：AEAD 等密码学原语",
				weight: 7,
			},
			{
				title: "RFC Editor",
				url: "https://www.rfc-editor.org/",
				desc: "RFC 的官方发布与存档入口",
				weight: 6,
			},
		],
	},
	{
		id: "tools",
		name: "工具",
		icon: "material-symbols:build-outline-rounded",
		desc: "顺手的小工具",
		weight: 70,
		items: [
			{
				title: "百度",
				url: "https://www.baidu.com/",
				desc: "勉强能用的网页搜索",
				weight: 10,
			},
			{
				title: "百度翻译",
				url: "https://fanyi.baidu.com/",
				desc: "在线翻译",
				weight: 9,
			},
			{
				title: "Convertio",
				url: "https://convertio.co/zh/",
				desc: "免费的文件格式转换",
				weight: 8,
			},
			{
				title: "BPM 查找器",
				url: "https://bpm-finder.net/",
				desc: "冰与火之舞做谱子用的",
				weight: 7,
			},
			{
				title: "反应速度测试",
				url: "https://reactiontimetest.net/zh",
				desc: "判断力测试仪",
				weight: 6,
			},
			{
				title: "资源分享导航页",
				url: "https://www.kdocs.cn/l/cadvI245M625",
				desc: "免费游戏下载",
				weight: 5,
			},
			{
				title: "阿里云控制台",
				url: "https://home.console.aliyun.com/",
				desc: "给服务器和网站用的控制台",
				weight: 4,
			},
		],
	},
	{
		id: "acg",
		name: "二次元",
		icon: "material-symbols:palette-outline-rounded",
		desc: "看画、找游戏的去处",
		weight: 60,
		items: [
			{
				title: "Pixiv",
				url: "https://www.pixiv.net/",
				desc: "二次元插画平台",
				weight: 10,
			},
			{
				title: "TouchGal",
				url: "https://www.touchgal.ink/galgame",
				desc: "gal下载，懂的都懂",
				weight: 9,
			},
			{
				title: "玄夜の资源小站",
				url: "https://www.sakuraxy.top/",
				desc: "软件、游戏与动漫资源很全",
				weight: 8,
			},
			{
				title: "米哈社",
				url: "http://23.225.187.246:3000/#/",
				desc: "老炮都说好",
				weight: 6,
			},
		],
	},
	{
		id: "social",
		name: "社交与邮箱",
		icon: "material-symbols:mail-outline-rounded",
		desc: "收发消息的地方",
		weight: 50,
		items: [
			{
				title: "Gmail",
				url: "https://mail.google.com/",
				desc: "国外常用邮箱",
				weight: 10,
			},
			{
				title: "网易邮箱",
				url: "https://mail.163.com/",
				desc: "国内常用邮箱",
				weight: 9,
			},
			{
				title: "X",
				url: "https://x.com/",
				desc: "了解天下大势",
				weight: 8,
			},
			{
				title: "TikTok",
				url: "https://www.tiktok.com/",
				desc: "国外版短视频平台",
				weight: 7,
			},
		],
	},
	{
		id: "games",
		name: "游戏",
		icon: "material-symbols:sports-esports-outline-rounded",
		desc: "闲下来动动脑子的",
		weight: 40,
		items: [
			{
				title: "Sudoku Coach",
				url: "https://sudoku.coach/",
				desc: "图丫丫推荐的益智游戏",
				weight: 10,
			},
			{
				title: "Online Go",
				url: "https://online-go.com/",
				desc: "褚嬴力推的游戏",
				weight: 9,
			},
		],
	},
];
