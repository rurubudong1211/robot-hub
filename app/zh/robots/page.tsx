import type { Metadata } from "next";
import { RobotsPage } from "@/components/robots-page";
export const metadata: Metadata = { title: "全部机器人", description: "浏览面向制造与仓储物流场景的授权机器人。", alternates: { canonical: "/zh/robots", languages: { en: "/robots", "zh-CN": "/zh/robots" } } };
export default function Page() { return <RobotsPage locale="zh" />; }
