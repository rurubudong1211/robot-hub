import Image from "next/image";
import Link from "next/link";
import { Plus, Trash2, Upload } from "lucide-react";
import { deleteRobotAction, publishRobotAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";

export default async function RobotsAdminPage() {
  const { supabase } = await requireAdmin();
  const { data: robots } = await supabase.from("robots").select("id,slug,brand,model,name_zh,status,featured,main_image_url,updated_at").order("created_at", { ascending: false });
  return <><header className="admin-page-header"><div><p>内容管理</p><h1>机器人</h1></div><Link className="admin-primary inline" href="/admin/robots/new"><Plus size={17} />新建机器人</Link></header><section className="admin-panel admin-table-wrap">{robots?.length ? <table className="admin-table"><thead><tr><th>产品</th><th>状态</th><th>首页精选</th><th>更新时间</th><th>操作</th></tr></thead><tbody>{robots.map((robot) => <tr key={robot.id}><td><Link className="robot-cell" href={`/admin/robots/${robot.id}`}>{robot.main_image_url ? <Image src={robot.main_image_url} width={72} height={54} alt="" /> : <span className="image-placeholder" />}<div><strong>{robot.name_zh || robot.model}</strong><span>{robot.brand} · {robot.model}</span></div></Link></td><td><span className={`status status-${robot.status}`}>{robot.status === "published" ? "已发布" : "草稿"}</span></td><td>{robot.featured ? "是" : "—"}</td><td>{new Date(robot.updated_at).toLocaleDateString("zh-CN")}</td><td><div className="robot-actions">{robot.status === "draft" ? <form className="robot-publish" action={publishRobotAction}><input type="hidden" name="id" value={robot.id} /><button type="submit"><Upload size={15} />发布</button></form> : null}<form className="robot-delete" action={deleteRobotAction}><input type="hidden" name="id" value={robot.id} /><button type="submit"><Trash2 size={15} />删除</button></form></div></td></tr>)}</tbody></table> : <div className="admin-empty"><strong>还没有机器人</strong><span>创建第一份双语产品草稿。</span></div>}</section></>;
}
