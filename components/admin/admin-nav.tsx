import Link from "next/link";
import { Bot, Inbox, LayoutDashboard, LogOut, Tags } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";

export function AdminNav({ email }: { email?: string }) {
  return <aside className="admin-sidebar"><Link className="admin-brand" href="/admin"><span>RH</span><div><strong>Robot Hub</strong><small>管理端</small></div></Link><nav><Link href="/admin"><LayoutDashboard size={18} />概览</Link><Link href="/admin/robots"><Bot size={18} />机器人</Link><Link href="/admin/categories"><Tags size={18} />类别</Link><Link href="/admin/inquiries"><Inbox size={18} />询价单</Link></nav><div className="admin-account"><span>{email}</span><form action={logoutAction}><button type="submit"><LogOut size={16} />退出登录</button></form></div></aside>;
}
