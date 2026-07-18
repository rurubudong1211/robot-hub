import { RobotExplorer } from "@/components/robot-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCatalog } from "@/lib/data";
import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export async function RobotsPage({ locale }: { locale: Locale }) {
  const { robots, categories } = await getCatalog();
  const t = dict(locale);
  return <><SiteHeader locale={locale} /><main><section className="catalog-hero site-shell"><h1>{t.allRobots}</h1><p>{t.allRobotsIntro}</p></section><section className="site-shell catalog-section"><RobotExplorer robots={robots} categories={categories} locale={locale} /></section></main><SiteFooter locale={locale} /></>;
}
