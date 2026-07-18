import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
export const metadata: Metadata = { title: "企业机器人采购咨询", description: "面向制造与仓储物流企业的授权机器人目录与采购咨询。", alternates: { canonical: "/zh", languages: { en: "/", "zh-CN": "/zh" } } };
export default function Page() { return <HomePage locale="zh" />; }
