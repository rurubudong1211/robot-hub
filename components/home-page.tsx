import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, Factory, MessagesSquare } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RobotCard } from "@/components/robot-card";
import { categoryName } from "@/lib/content";
import { getCatalog } from "@/lib/data";
import { dict, pathFor } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export async function HomePage({ locale }: { locale: Locale }) {
  const { robots, categories } = await getCatalog();
  const t = dict(locale);
  const featured = robots.filter((robot) => robot.featured).sort((a, b) => a.featuredOrder - b.featuredOrder).slice(0, 6);

  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <section className="hero">
          <div className="site-shell hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">{locale === "zh" ? "企业机器人采购咨询" : "Robot procurement, made concrete"}</p>
              <h1>{locale === "zh" ? "从应用场景出发，找到合适的机器人。" : "Find the robot that fits the work."}</h1>
              <p className="hero-lead">{locale === "zh" ? "面向制造与仓储物流企业的授权机器人目录。看清能力、判断适配，再与真实采购顾问沟通。" : "An authorized catalog for manufacturing and logistics teams. Understand the capability, judge the fit, then speak with a real procurement advisor."}</p>
              <div className="hero-actions">
                <Link className="button button-primary" href={pathFor(locale, "/robots")}>{t.browse}<ArrowRight size={18} aria-hidden="true" /></Link>
                <span>{locale === "zh" ? "询价后 3 个工作日内回复" : "A response within 3 business days"}</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-wrap">
                <Image src="/robots/atlas-h1.png" alt={locale === "zh" ? "虚构的 Atlas H1 人形机器人" : "Fictional Atlas H1 humanoid robot"} fill priority sizes="(max-width: 900px) 100vw, 52vw" />
              </div>
              <div className="hero-caption">
                <span>Atlas H1</span>
                <span>{locale === "zh" ? "开发占位产品" : "Development placeholder"}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section site-shell">
          <div className="section-heading split-heading">
            <h2>{t.featured}</h2>
            <div><p>{t.featuredIntro}</p><Link className="text-link" href={pathFor(locale, "/robots")}>{t.allRobots}<ArrowRight size={17} /></Link></div>
          </div>
          <div className="robot-grid">
            {featured.map((robot) => <RobotCard key={robot.id} robot={robot} category={categories.find((item) => item.id === robot.categoryId)} locale={locale} />)}
          </div>
        </section>

        <section className="category-section">
          <div className="site-shell">
            <div className="section-heading"><h2>{t.categories}</h2></div>
            <div className="category-list">
              {categories.map((category, index) => (
                <Link key={category.id} href={`${pathFor(locale, "/robots")}?category=${category.id}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{categoryName(category, locale)}</strong>
                  <ArrowRight aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section site-shell">
          <div className="process-title"><h2>{t.processTitle}</h2><p>{locale === "zh" ? "没有在线订单，也没有模糊的销售承诺。每次沟通都从一台具体机器人开始。" : "No online checkout and no vague sales promise. Every conversation starts with a specific robot."}</p></div>
          <ol className="process-list">
            {[Box, MessagesSquare, Factory].map((Icon, index) => (
              <li key={t.process[index]}>
                <span>{index + 1}</span><Icon aria-hidden="true" /><strong>{t.process[index]}</strong>
              </li>
            ))}
          </ol>
        </section>

        <section className="final-cta">
          <div className="site-shell final-cta-inner">
            <h2>{locale === "zh" ? "下一步，从一台具体机器人开始。" : "Start with one specific robot."}</h2>
            <Link className="button button-light" href={pathFor(locale, "/robots")}>{t.browse}<ArrowRight size={18} /></Link>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
