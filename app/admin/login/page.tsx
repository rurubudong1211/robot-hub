import { LockKeyhole } from "lucide-react";
import { loginAction } from "@/app/admin/actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const message = error === "config" ? "尚未配置 Supabase 环境变量。" : error === "credentials" ? "邮箱或密码不正确。" : "";
  return <main className="admin-login"><section><div className="login-mark"><LockKeyhole size={22} /></div><p className="admin-overline">Robot Hub</p><h1>管理端登录</h1><p className="login-intro">使用预先创建的管理员账号继续。</p>{message ? <div className="admin-alert" role="alert">{message}</div> : null}<form action={loginAction} className="admin-form"><label>邮箱<input type="email" name="email" required autoComplete="email" /></label><label>密码<input type="password" name="password" required autoComplete="current-password" /></label><button className="admin-primary" type="submit">登录</button></form><a className="admin-back" href="/zh">返回公开网站</a></section></main>;
}
