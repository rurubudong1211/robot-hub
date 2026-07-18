import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, CircleDot } from "lucide-react";
import { InquiryDialog } from "@/components/inquiry-dialog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { categoryName, robotName } from "@/lib/content";
import { dict, pathFor } from "@/lib/i18n";
import type { Category, Locale, Robot } from "@/lib/types";

export function RobotDetail({ robot, category, locale }: { robot: Robot; category?: Category; locale: Locale }) {
  const t = dict(locale);
  const zh = locale === "zh";
  const name = robotName(robot, locale);
  const local = <T extends { en: string; zh: string }>(item: T) => zh ? item.zh : item.en;
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <section className="detail-hero site-shell">
          <Link className="back-link" href={pathFor(locale, "/robots")}><ArrowLeft size={17} />{t.back}</Link>
          <div className="detail-grid">
            <div className="detail-media">
              <div className="detail-main-image"><Image src={robot.mainImageUrl} alt={name} fill priority sizes="(max-width: 900px) 100vw, 58vw" /></div>
              {robot.galleryUrls.length ? <div className="robot-grid" style={{ marginTop: 12 }}>{robot.galleryUrls.map((url, index) => <div className="robot-card-image" key={url}><Image src={url} alt={`${name} ${index + 2}`} fill sizes="(max-width: 900px) 50vw, 20vw" /></div>)}</div> : null}
            </div>
            <div className="detail-summary">
              <div className="detail-tags"><span>{robot.brand}</span>{category ? <span>{categoryName(category, locale)}</span> : null}</div>
              <h1>{name}</h1>
              <p className="detail-lead">{zh ? robot.summaryZh : robot.summaryEn}</p>
              <div className="price-note"><CircleDot size={18} /><div><strong>{zh ? "联系获取方案价格" : "Pricing on request"}</strong><span>{t.noPrice}</span></div></div>
              <InquiryDialog robot={robot} locale={locale} />
              <p className="response-note">{zh ? "免费、无购买义务。我们将在 3 个工作日内联系。" : "Free, with no purchase obligation. We will respond within 3 business days."}</p>
            </div>
          </div>
        </section>
        <section className="detail-content site-shell">
          <article className="prose-block"><h2>{t.about}</h2><div className="rich-prose" dangerouslySetInnerHTML={{ __html: zh ? robot.descriptionZh : robot.descriptionEn }} /></article>
          <div className="detail-columns">
            <section><h2>{t.capabilities}</h2><ul className="feature-list">{robot.capabilities.map((item) => <li key={item.en}><Check size={18} />{local(item)}</li>)}</ul></section>
            <section><h2>{t.useCases}</h2><ul className="feature-list">{robot.useCases.map((item) => <li key={item.en}><Check size={18} />{local(item)}</li>)}</ul></section>
          </div>
          {robot.specs.length ? <section className="spec-section"><h2>{t.specs}</h2><dl>{robot.specs.map((spec) => <div key={spec.labelEn}><dt>{zh ? spec.labelZh : spec.labelEn}</dt><dd>{zh ? spec.valueZh : spec.valueEn}</dd></div>)}</dl></section> : null}
          <div className="industry-row"><div><h2>{t.industries}</h2><div className="tag-row">{robot.industries.map((item) => <span key={item.en}>{local(item)}</span>)}</div></div>{robot.manufacturerUrl ? <a className="text-link" href={robot.manufacturerUrl} rel="noreferrer" target="_blank">{t.manufacturerSite}<ArrowUpRight size={17} /></a> : null}</div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
