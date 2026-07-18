import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categoryName, robotName } from "@/lib/content";
import { pathFor } from "@/lib/i18n";
import type { Category, Locale, Robot } from "@/lib/types";

export function RobotCard({ robot, category, locale }: { robot: Robot; category?: Category; locale: Locale }) {
  const name = robotName(robot, locale);
  return (
    <article className="robot-card">
      <Link className="robot-card-image" href={pathFor(locale, `/robots/${robot.slug}`)}>
        <Image src={robot.mainImageUrl} alt={name} fill sizes="(max-width: 760px) 100vw, 33vw" />
      </Link>
      <div className="robot-card-body">
        <div className="robot-meta">
          <span>{robot.brand}</span>
          {category ? <span>{categoryName(category, locale)}</span> : null}
        </div>
        <h3><Link href={pathFor(locale, `/robots/${robot.slug}`)}>{name}</Link></h3>
        <p>{locale === "zh" ? robot.summaryZh : robot.summaryEn}</p>
        <Link className="text-link" href={pathFor(locale, `/robots/${robot.slug}`)}>
          {locale === "zh" ? "查看详情" : "View robot"}
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
