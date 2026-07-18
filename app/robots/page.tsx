import type { Metadata } from "next";
import { RobotsPage } from "@/components/robots-page";
export const metadata: Metadata = { title: "Robots", description: "Explore authorized robots for manufacturing and logistics.", alternates: { canonical: "/robots", languages: { en: "/robots", "zh-CN": "/zh/robots" } } };
export default function Page() { return <RobotsPage locale="en" />; }
