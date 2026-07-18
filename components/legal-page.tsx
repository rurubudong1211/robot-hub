import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Locale } from "@/lib/types";

export function LegalPage({ locale, type }: { locale: Locale; type: "privacy" | "terms" }) {
  const zh = locale === "zh";
  const privacy = type === "privacy";
  return <><SiteHeader locale={locale} /><main className="legal-page site-shell"><p className="legal-updated">{zh ? "最后更新：2026 年 7 月 18 日" : "Last updated: 18 July 2026"}</p><h1>{privacy ? (zh ? "隐私政策" : "Privacy Policy") : (zh ? "使用条款" : "Terms of Use")}</h1>{privacy ? <Privacy zh={zh} /> : <Terms zh={zh} />}</main><SiteFooter locale={locale} /></>;
}

function Privacy({ zh }: { zh: boolean }) {
  return zh ? <div className="legal-prose">
    <p>本页面是开发占位文本。正式开放前必须由专业人士审阅并替换所有方括号内容。</p>
    <h2>我们是谁</h2><p>数据处理主体：[公司法定名称]，注册地址：[注册地址]。隐私事务联系邮箱：[隐私邮箱]。</p>
    <h2>我们收集的信息</h2><p>当你提交询价时，我们收集姓名、公司、电子邮件、可选电话、国家或地区、意向数量、需求，以及你询价的机器人。</p>
    <h2>使用目的</h2><p>我们仅使用这些资料评估并回复本次机器人采购询价，必要时转给对应厂商或经销合作方。我们不将询价同意扩大为营销订阅。</p>
    <h2>保存与删除</h2><p>当前系统不会自动删除询价。运营人员在不再需要资料时手动删除。你可以通过上述隐私邮箱请求访问、更正或删除资料。</p>
    <h2>服务提供商与跨境处理</h2><p>网站使用 Vercel 托管，并使用 Supabase 在欧洲区域保存数据。你的资料可能由这些服务提供商按其合同条款处理。</p>
  </div> : <div className="legal-prose">
    <p>This page is development placeholder copy. Professional review and replacement of every bracketed item is required before public launch.</p>
    <h2>Who we are</h2><p>The data controller is [Legal company name], registered at [Registered address]. Contact [Privacy email] for privacy matters.</p>
    <h2>Information we collect</h2><p>When you submit an inquiry, we collect your name, company, email, optional phone number, country or region, intended quantity, requirements, and the robot concerned.</p>
    <h2>Why we use it</h2><p>We use this information only to assess and respond to the robot procurement inquiry. Where needed, we may share it with the relevant manufacturer or dealer partner. Inquiry consent is not treated as a marketing subscription.</p>
    <h2>Retention and deletion</h2><p>The system does not automatically delete inquiries. Operators delete data manually when it is no longer needed. You may request access, correction or deletion through the privacy email above.</p>
    <h2>Service providers and international processing</h2><p>The site is hosted by Vercel and uses Supabase to store data in a European region. These providers may process information under their contractual terms.</p>
  </div>;
}

function Terms({ zh }: { zh: boolean }) {
  return zh ? <div className="legal-prose"><p>本页面是开发占位文本，正式开放前必须进行专业审阅。</p><h2>平台性质</h2><p>Robot Hub 提供机器人信息与采购咨询，不是在线商城。询价不构成订单、报价接受或购买承诺。</p><h2>产品信息</h2><p>我们努力保持资料准确，但规格、可用性和交付范围可能发生变化。最终方案以书面商务文件为准。</p><h2>授权资料</h2><p>正式网站仅展示已获授权销售或引荐的产品。商标与厂商资料归其各自权利人所有。</p><h2>责任边界</h2><p>在适用法律允许范围内，Robot Hub 不对依据宣传页信息作出的采购决定承担间接损失责任。</p></div> : <div className="legal-prose"><p>This page is development placeholder copy and requires professional review before public launch.</p><h2>Nature of the service</h2><p>Robot Hub provides robot information and procurement consultation. It is not an online store. An inquiry is not an order, accepted quotation or purchase commitment.</p><h2>Product information</h2><p>We aim to keep information accurate, but specifications, availability and delivery scope may change. Final terms are defined only in written commercial documents.</p><h2>Authorized material</h2><p>The live site lists only products we are authorized to sell or introduce. Trademarks and manufacturer material remain the property of their respective owners.</p><h2>Limits</h2><p>To the extent permitted by applicable law, Robot Hub is not liable for indirect loss arising from procurement decisions based solely on promotional page information.</p></div>;
}
