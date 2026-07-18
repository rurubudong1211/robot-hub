import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RobotDetail } from "@/components/robot-detail";
import { getRobotBySlug } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { robot } = await getRobotBySlug(slug);
  if (!robot) return {};
  return { title: robot.nameZh, description: robot.summaryZh, alternates: { canonical: `/zh/robots/${slug}`, languages: { en: `/robots/${slug}`, "zh-CN": `/zh/robots/${slug}` } }, openGraph: { images: [robot.mainImageUrl] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { robot, categories } = await getRobotBySlug(slug);
  if (!robot) notFound();
  return <RobotDetail robot={robot} category={categories.find((item) => item.id === robot.categoryId)} locale="zh" />;
}
