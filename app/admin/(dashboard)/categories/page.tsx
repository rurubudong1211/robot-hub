import { deleteCategoryAction, saveCategoryAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";

export default async function CategoriesPage() {
  const { supabase } = await requireAdmin();
  const { data: categories } = await supabase.from("categories").select("id,name_en,name_zh,robots(count)").order("name_zh");
  return <><header className="admin-page-header"><div><p>目录结构</p><h1>机器人类别</h1></div></header><section className="admin-panel category-admin"><form className="admin-form category-create" action={saveCategoryAction}><h2>新增类别</h2><label>英文名称<input name="nameEn" required /></label><label>中文名称<input name="nameZh" required /></label><button className="admin-primary" type="submit">添加类别</button></form><div className="category-rows"><h2>现有类别</h2>{categories?.map((category) => { const count = Array.isArray(category.robots) ? category.robots[0]?.count ?? 0 : 0; return <form key={category.id} className="category-row admin-form" action={saveCategoryAction}><input type="hidden" name="id" value={category.id} /><label>英文名称<input name="nameEn" defaultValue={category.name_en} required /></label><label>中文名称<input name="nameZh" defaultValue={category.name_zh} required /></label><div className="category-actions"><span>{count} 款机器人</span><button className="admin-secondary" type="submit">保存</button>{count === 0 ? <button className="admin-danger-text" formAction={deleteCategoryAction} type="submit">删除</button> : null}</div></form>; })}</div></section></>;
}
