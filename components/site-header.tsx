import Link from "next/link";
import { Check, ChevronDown, Globe2, Menu } from "lucide-react";
import { dict, pathFor } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

function LanguageMenu({ locale, mobile = false }: { locale: Locale; mobile?: boolean }) {
  return (
    <details className={`language-menu${mobile ? " language-menu-mobile" : ""}`}>
      <summary aria-label={locale === "zh" ? "选择语言" : "Choose language"}>
        <Globe2 size={17} aria-hidden="true" />
        <span>{locale === "en" ? "English" : "中文"}</span>
        <ChevronDown className="language-menu-chevron" size={15} aria-hidden="true" />
      </summary>
      <div className="language-menu-panel" aria-label={locale === "zh" ? "语言" : "Language"}>
        <Link href={pathFor("en")} lang="en" aria-current={locale === "en" ? "page" : undefined}>
          <span>English</span>
          {locale === "en" && <Check size={15} aria-hidden="true" />}
        </Link>
        <Link href={pathFor("zh")} lang="zh-CN" aria-current={locale === "zh" ? "page" : undefined}>
          <span>中文</span>
          {locale === "zh" && <Check size={15} aria-hidden="true" />}
        </Link>
      </div>
    </details>
  );
}
export function SiteHeader({ locale }: { locale: Locale }) {
  const t = dict(locale);

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link className="wordmark" href={pathFor(locale)} aria-label="Robot Hub home">
          <span className="wordmark-mark" aria-hidden="true">RH</span>
          <span>Robot Hub</span>
        </Link>
        <nav className="desktop-nav" aria-label={locale === "zh" ? "主导航" : "Primary navigation"}>
          <Link href={pathFor(locale, "/robots")}>{t.navRobots}</Link>
          <LanguageMenu locale={locale} />
        </nav>
        <details className="mobile-nav">
          <summary aria-label={locale === "zh" ? "打开菜单" : "Open menu"}>
            <Menu aria-hidden="true" />
          </summary>
          <nav>
            <Link href={pathFor(locale, "/robots")}>{t.navRobots}</Link>
            <LanguageMenu locale={locale} mobile />
          </nav>
        </details>
      </div>
    </header>
  );
}
