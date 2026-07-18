import Link from "next/link";
import { ArrowRight, Bot, Inbox } from "lucide-react";
import { inquiryStatusLabel, requireAdmin } from "@/lib/admin";

export default async function AdminDashboard() {
  const { supabase } = await requireAdmin();
  const [{ data: inquiries }, { data: robots }] = await Promise.all([
    supabase.from("inquiries").select("id,full_name,company,status,robot_name_snapshot,created_at").order("created_at", { ascending: false }),
    supabase.from("robots").select("id,status"),
  ]);
  const statuses = ["new", "contacting", "qualified", "won", "lost"];
  return <><header className="admin-page-header"><div><p>运营概览</p><h1>今天需要处理什么</h1></div></header><section className="admin-stats">{statuses.map((status) => <div key={status}><span>{inquiryStatusLabel(status)}</span><strong>{inquiries?.filter((item) => item.status === status).length ?? 0}</strong></div>)}<div><span>全部机器人</span><strong>{robots?.length ?? 0}</strong><small>{robots?.filter((item) => item.status === "published").length ?? 0} 款已发布</small></div></section><section className="admin-panel"><div className="admin-panel-header"><div><Inbox size={19} /><h2>最近询价</h2></div><Link href="/admin/inquiries">查看全部<ArrowRight size={16} /></Link></div>{inquiries?.length ? <div className="admin-list">{inquiries.slice(0, 8).map((item) => <Link key={item.id} href={`/admin/inquiries/${item.id}`}><div><strong>{item.company}</strong><span>{item.full_name} · {item.robot_name_snapshot}</span></div><span className={`status status-${item.status}`}>{inquiryStatusLabel(item.status)}</span></Link>)}</div> : <div className="admin-empty"><Inbox size={28} /><strong>还没有询价</strong><span>客户提交后会出现在这里。</span></div>}</section><section className="admin-panel quick-panel"><Bot size={22} /><div><h2>管理机器人目录</h2><p>创建草稿、完善双语资料并预览发布。</p></div><Link className="admin-secondary" href="/admin/robots">打开目录</Link></section></>;
}
