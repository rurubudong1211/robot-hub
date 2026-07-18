import type { Category, Locale, Robot } from "@/lib/types";

const dictionaries = {
  en: {
    navRobots: "Robots",
    admin: "Admin",
    browse: "Browse robots",
    request: "Request pricing",
    back: "Back to robots",
    featured: "Selected robots",
    featuredIntro: "A focused catalog of authorized robot solutions for manufacturing and logistics",
    categories: "Explore by robot type",
    processTitle: "A direct path from research to a real conversation",
    process: ["Review the robot", "Tell us what you need", "Hear from us within 3 business days"],
    allRobots: "All robots",
    allRobotsIntro: "Compare capabilities and shortlist the right platform for your operation",
    search: "Search robots",
    allCategories: "All categories",
    noResults: "No robots match your search",
    about: "About this robot",
    capabilities: "Key capabilities",
    useCases: "Applications",
    specs: "Technical details",
    industries: "Industries",
    manufacturerSite: "Manufacturer website",
    noPrice: "Pricing depends on configuration, deployment and volume",
    footerLine: "Robot discovery and procurement consultation",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
  },
  zh: {
    navRobots: "机器人",
    admin: "管理端",
    browse: "浏览机器人",
    request: "联系询价",
    back: "返回机器人列表",
    featured: "精选机器人",
    featuredIntro: "面向制造与仓储物流场景的授权机器人解决方案目录",
    categories: "按机器人类别浏览",
    processTitle: "从产品研究到真实沟通的直接路径",
    process: ["查看机器人", "说明你的需求", "我们将在 3 个工作日内联系"],
    allRobots: "全部机器人",
    allRobotsIntro: "对比能力与应用场景，为你的业务筛选合适平台",
    search: "搜索机器人",
    allCategories: "全部类别",
    noResults: "没有符合条件的机器人。",
    about: "机器人介绍",
    capabilities: "主要能力",
    useCases: "适用场景",
    specs: "技术参数",
    industries: "适用行业",
    manufacturerSite: "厂商官网",
    noPrice: "价格取决于配置、部署范围与采购数量",
    footerLine: "机器人发现与采购咨询平台",
    privacy: "隐私政策",
    terms: "使用条款",
  },
} as const;

export function dict(locale: Locale) {
  return dictionaries[locale];
}

export function pathFor(locale: Locale, path = "") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return locale === "zh" ? `/zh${normalized === "/" ? "" : normalized}` : normalized;
}

export function categoryName(category: Category, locale: Locale) {
  return locale === "zh" ? category.nameZh : category.nameEn;
}

export function robotName(robot: Robot, locale: Locale) {
  return locale === "zh" ? robot.nameZh : robot.nameEn;
}
