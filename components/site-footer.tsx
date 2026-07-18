import Link from "next/link";
import { dict, pathFor } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = dict(locale);
  return (
    <footer className="site-footer">
      <div className="site-shell footer-grid">
        <div>
          <div className="footer-wordmark">Robot Hub</div>
          <p>{t.footerLine}</p>
        </div>
        <div className="footer-links">
          <Link href={pathFor(locale, "/robots")}>{t.navRobots}</Link>
          <Link href={pathFor(locale, "/privacy")}>{t.privacy}</Link>
          <Link href={pathFor(locale, "/terms")}>{t.terms}</Link>
          <a href="mailto:hello@example.com">hello@example.com</a>
        </div>
      </div>
      <div className="site-shell footer-bottom">
        <span>© {new Date().getFullYear()} Robot Hub</span>
        <span>{locale === "zh" ? "运营主体：[上线前替换]" : "Operator: [Replace before launch]"}</span>
      </div>
    </footer>
  );
}
