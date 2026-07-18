import Link from "next/link";
import { Globe2, Menu, ShieldCheck } from "lucide-react";
import { dict, pathFor } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const otherLocale = locale === "en" ? "zh" : "en";

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link className="wordmark" href={pathFor(locale)} aria-label="Robot Hub home">
          <span className="wordmark-mark" aria-hidden="true">RH</span>
          <span>Robot Hub</span>
        </Link>
        <nav className="desktop-nav" aria-label={locale === "zh" ? "主导航" : "Primary navigation"}>
          <Link href={pathFor(locale, "/robots")}>{t.navRobots}</Link>
          <Link className="language-link" href={pathFor(otherLocale)}>
            <Globe2 size={17} aria-hidden="true" />
            {locale === "en" ? "中文" : "English"}
          </Link>
          <Link className="nav-admin" href="/admin/login">
            <ShieldCheck size={16} aria-hidden="true" />
            {t.admin}
          </Link>
        </nav>
        <details className="mobile-nav">
          <summary aria-label={locale === "zh" ? "打开菜单" : "Open menu"}>
            <Menu aria-hidden="true" />
          </summary>
          <nav>
            <Link href={pathFor(locale, "/robots")}>{t.navRobots}</Link>
            <Link href={pathFor(otherLocale)}>{locale === "en" ? "中文" : "English"}</Link>
            <Link href="/admin/login">{t.admin}</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
