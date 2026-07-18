import type { Category, Locale, Robot } from "@/lib/types";

export const categories: Category[] = [
  { id: "cat-humanoid", slug: "humanoid", nameEn: "Humanoid robots", nameZh: "人形机器人" },
  { id: "cat-amr", slug: "amr-agv", nameEn: "AMR / AGV", nameZh: "AMR / AGV 移动机器人" },
  { id: "cat-cobot", slug: "cobots", nameEn: "Cobots & robot arms", nameZh: "协作机器人 / 机械臂" },
  { id: "cat-service", slug: "service", nameEn: "Service robots", nameZh: "服务机器人" },
];

export const demoRobots: Robot[] = [
  {
    id: "robot-atlas-h1",
    slug: "atlas-h1",
    brand: "Northstar Robotics",
    model: "H1",
    categoryId: "cat-humanoid",
    nameEn: "Atlas H1",
    nameZh: "Atlas H1 人形机器人",
    summaryEn: "A practical humanoid platform for repetitive material handling in human-designed workspaces.",
    summaryZh: "面向人类工作空间重复搬运任务的实用型人形机器人平台。",
    descriptionEn: "Atlas H1 is a fictional development product created to validate Robot Hub's catalog experience. Its compact frame is designed around factory aisles, work cells and material hand-off points.",
    descriptionZh: "Atlas H1 是用于验证 Robot Hub 产品目录体验的虚构开发产品。紧凑机身围绕工厂通道、工作单元与物料交接点设计。",
    capabilities: [
      { en: "Stable bipedal mobility for flat industrial floors", zh: "适用于平整工业地面的稳定双足移动" },
      { en: "Two-arm handling for tote and component transfer", zh: "用于料箱与零部件转运的双臂操作" },
      { en: "Configurable perception for supervised workflows", zh: "面向受监督作业的可配置感知系统" },
    ],
    useCases: [
      { en: "Line-side material replenishment", zh: "产线边物料补给" },
      { en: "Work-in-progress transfer", zh: "在制品转运" },
      { en: "Routine inspection rounds", zh: "例行巡检" },
    ],
    industries: [
      { en: "Manufacturing", zh: "制造业" },
      { en: "Warehousing", zh: "仓储物流" },
    ],
    specs: [
      { labelEn: "Height", labelZh: "高度", valueEn: "1.68 m", valueZh: "1.68 米" },
      { labelEn: "Rated payload", labelZh: "额定负载", valueEn: "8 kg", valueZh: "8 千克" },
      { labelEn: "Runtime", labelZh: "续航时间", valueEn: "Up to 3 hours", valueZh: "最长 3 小时" },
    ],
    mainImageUrl: "/robots/atlas-h1.png",
    galleryUrls: [],
    status: "published",
    featured: true,
    featuredOrder: 1,
    publishedAt: "2026-07-18T00:00:00.000Z",
  },
  {
    id: "robot-cargo-m4",
    slug: "cargo-m4",
    brand: "Vector Motion",
    model: "M4",
    categoryId: "cat-amr",
    nameEn: "Cargo M4",
    nameZh: "Cargo M4 移动机器人",
    summaryEn: "A low-profile autonomous mobile robot for predictable pallet and rack-side movement.",
    summaryZh: "用于托盘与货架侧稳定搬运的低矮型自主移动机器人。",
    descriptionEn: "Cargo M4 is a fictional AMR concept for testing warehouse product discovery. The low deck and protected sensor layout prioritize simple integration into repeatable internal logistics routes.",
    descriptionZh: "Cargo M4 是用于测试仓储产品发现流程的虚构 AMR 概念。低矮载台和受保护的传感器布局适合接入可重复的内部物流路线。",
    capabilities: [
      { en: "Autonomous route planning and obstacle avoidance", zh: "自主路径规划与避障" },
      { en: "Low-profile transfer deck", zh: "低矮型转运载台" },
      { en: "Fleet-ready task interface", zh: "支持车队任务接口" },
    ],
    useCases: [
      { en: "Rack-side replenishment", zh: "货架侧补货" },
      { en: "Production material delivery", zh: "生产物料配送" },
      { en: "Closed-loop tote movement", zh: "闭环料箱搬运" },
    ],
    industries: [
      { en: "Warehousing", zh: "仓储物流" },
      { en: "Electronics", zh: "电子制造" },
    ],
    specs: [
      { labelEn: "Payload", labelZh: "负载", valueEn: "600 kg", valueZh: "600 千克" },
      { labelEn: "Navigation", labelZh: "导航方式", valueEn: "LiDAR + vision", valueZh: "激光雷达 + 视觉" },
      { labelEn: "Runtime", labelZh: "续航时间", valueEn: "Up to 10 hours", valueZh: "最长 10 小时" },
    ],
    mainImageUrl: "/robots/cargo-m4.png",
    galleryUrls: [],
    status: "published",
    featured: true,
    featuredOrder: 2,
    publishedAt: "2026-07-17T00:00:00.000Z",
  },
  {
    id: "robot-forge-c7",
    slug: "forge-c7",
    brand: "Axis Works",
    model: "C7",
    categoryId: "cat-cobot",
    nameEn: "Forge C7",
    nameZh: "Forge C7 协作机械臂",
    summaryEn: "A seven-axis collaborative arm for flexible tending, inspection and light assembly.",
    summaryZh: "适用于柔性上下料、检测与轻型装配的七轴协作机械臂。",
    descriptionEn: "Forge C7 is a fictional collaborative arm used to validate technical-detail layouts. Its compact pedestal and seven-axis geometry target flexible work cells where reach and redeployment matter.",
    descriptionZh: "Forge C7 是用于验证技术详情布局的虚构协作机械臂。紧凑底座与七轴结构适用于重视覆盖范围和快速改造的柔性工作单元。",
    capabilities: [
      { en: "Seven-axis reach around fixtures", zh: "七轴结构可绕过工装夹具" },
      { en: "Force-limited collaborative operation", zh: "力限制协作运行" },
      { en: "Quick-change end-effector interface", zh: "快换末端执行器接口" },
    ],
    useCases: [
      { en: "Machine tending", zh: "机床上下料" },
      { en: "Visual inspection", zh: "视觉检测" },
      { en: "Light assembly", zh: "轻型装配" },
    ],
    industries: [
      { en: "Automotive components", zh: "汽车零部件" },
      { en: "Electronics", zh: "电子制造" },
    ],
    specs: [
      { labelEn: "Reach", labelZh: "臂展", valueEn: "1,350 mm", valueZh: "1,350 毫米" },
      { labelEn: "Payload", labelZh: "负载", valueEn: "7 kg", valueZh: "7 千克" },
      { labelEn: "Repeatability", labelZh: "重复定位精度", valueEn: "±0.04 mm", valueZh: "±0.04 毫米" },
    ],
    mainImageUrl: "/robots/forge-c7.png",
    galleryUrls: [],
    status: "published",
    featured: true,
    featuredOrder: 3,
    publishedAt: "2026-07-16T00:00:00.000Z",
  },
];

export function categoryName(category: Category, locale: Locale) {
  return locale === "zh" ? category.nameZh : category.nameEn;
}

export function robotName(robot: Robot, locale: Locale) {
  return locale === "zh" ? robot.nameZh : robot.nameEn;
}
