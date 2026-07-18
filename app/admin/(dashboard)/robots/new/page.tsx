import { RobotEditor } from "@/components/admin/robot-editor";
import { requireAdmin } from "@/lib/admin";
export default async function NewRobotPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) { const { supabase } = await requireAdmin(); const { data } = await supabase.from("categories").select("id,name_zh,name_en").order("name_zh"); const { error } = await searchParams; return <><header className="admin-page-header"><div><p>机器人目录</p><h1>新建机器人</h1></div></header><RobotEditor categories={data ?? []} error={error} /></>; }
