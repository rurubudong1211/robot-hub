import Link from "next/link";
import { ExternalLink, Trash2 } from "lucide-react";
import { deleteRobotAction, saveRobotAction } from "@/app/admin/actions";
import { RichTextEditor } from "@/components/admin/rich-text-editor";

type CategoryRow = { id: string; name_zh: string; name_en: string };
type RobotRow = Record<string, unknown> & { id: string };

function pairs(value: unknown) { return Array.isArray(value) ? value.map((item) => `${String((item as { en?: string }).en ?? "")} | ${String((item as { zh?: string }).zh ?? "")}`).join("\n") : ""; }
function specs(value: unknown) { return Array.isArray(value) ? value.map((item) => { const s = item as Record<string, string>; return `${s.labelEn ?? ""} | ${s.labelZh ?? ""} | ${s.valueEn ?? ""} | ${s.valueZh ?? ""}`; }).join("\n") : ""; }

export function RobotEditor({ robot, categories, error, saved }: { robot?: RobotRow | null; categories: CategoryRow[]; error?: string; saved?: boolean }) {
  const id = robot?.id ?? "";
  const message = error === "publish" ? "发布失败：请完成全部中英文必填内容、能力、场景和主图。" : error === "featured" ? "首页精选最多只能有 6 款机器人。" : error ? "保存失败，请检查字段后重试。" : "";
  return <>
    {(message || saved) ? <div className={message ? "admin-alert" : "admin-success"} role="status">{message || "已保存。"}</div> : null}
    <form className="robot-editor" action={saveRobotAction}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="currentImage" value={String(robot?.main_image_url ?? "")} />
      <section className="admin-panel editor-section"><h2>基本资料</h2><div className="admin-form form-columns">
        <label>品牌<input name="brand" required defaultValue={String(robot?.brand ?? "")} /></label><label>型号<input name="model" required defaultValue={String(robot?.model ?? "")} /></label>
        <label>URL 标识<input name="slug" required pattern="[a-z0-9-]+" readOnly={robot?.status === "published"} defaultValue={String(robot?.slug ?? "")} /><small>仅小写字母、数字和连字符；首次发布后锁定。</small></label>
        <label>主类别<select name="categoryId" required defaultValue={String(robot?.category_id ?? "")}><option value="">选择类别</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name_zh} / {category.name_en}</option>)}</select></label>
      </div></section>
      <section className="admin-panel editor-section"><h2>双语名称与摘要</h2><div className="admin-form form-columns"><label>英文名称<input name="nameEn" defaultValue={String(robot?.name_en ?? "")} /></label><label>中文名称<input name="nameZh" defaultValue={String(robot?.name_zh ?? "")} /></label><label>英文简短介绍<textarea name="summaryEn" rows={3} defaultValue={String(robot?.summary_en ?? "")} /></label><label>中文简短介绍<textarea name="summaryZh" rows={3} defaultValue={String(robot?.summary_zh ?? "")} /></label></div></section>
      <section className="admin-panel editor-section"><h2>详细说明</h2><div className="rich-columns"><RichTextEditor name="descriptionEn" label="英文详细说明" defaultValue={String(robot?.description_en ?? "")} /><RichTextEditor name="descriptionZh" label="中文详细说明" defaultValue={String(robot?.description_zh ?? "")} /></div></section>
      <section className="admin-panel editor-section"><h2>能力与应用</h2><p className="section-help">每行一项，使用“英文 | 中文”格式。可拖动排序将在后续版本提供，当前按行顺序展示。</p><div className="admin-form form-columns"><label>主要能力<textarea name="capabilities" rows={7} defaultValue={pairs(robot?.capabilities)} /></label><label>适用场景<textarea name="useCases" rows={7} defaultValue={pairs(robot?.use_cases)} /></label><label>适用行业<textarea name="industries" rows={5} defaultValue={pairs(robot?.industries)} /></label><label>技术参数<textarea name="specs" rows={5} defaultValue={specs(robot?.specs)} /><small>格式：英文参数名 | 中文参数名 | 英文值 | 中文值</small></label></div></section>
      <section className="admin-panel editor-section"><h2>图片与链接</h2><div className="admin-form form-columns"><label>主图<input type="file" name="mainImage" accept="image/jpeg,image/png,image/webp" /><small>JPG、PNG 或 WebP，单张不超过 10 MB。</small></label><label>相册图（最多 8 张）<input type="file" name="galleryImages" accept="image/jpeg,image/png,image/webp" multiple /></label><label>厂商官网（可选）<input type="url" name="manufacturerUrl" defaultValue={String(robot?.manufacturer_url ?? "")} /></label></div></section>
      <section className="admin-panel editor-section publish-section"><h2>发布设置</h2><div className="admin-form publish-controls"><label>状态<select name="status" defaultValue={String(robot?.status ?? "draft")}><option value="draft">草稿</option><option value="published">已发布</option></select></label><label className="admin-check"><input type="checkbox" name="featured" defaultChecked={Boolean(robot?.featured)} /><span>首页精选</span></label><label>精选顺序<input type="number" min="0" name="featuredOrder" defaultValue={Number(robot?.featured_order ?? 0)} /></label></div><div className="editor-actions"><button className="admin-primary" type="submit">保存</button>{id ? <><Link className="admin-secondary" href={`/preview/robots/${id}?locale=zh`} target="_blank">中文预览<ExternalLink size={15} /></Link><Link className="admin-secondary" href={`/preview/robots/${id}?locale=en`} target="_blank">英文预览<ExternalLink size={15} /></Link></> : null}</div></section>
    </form>
    {id ? <form className="danger-zone" action={deleteRobotAction}><input type="hidden" name="id" value={id} /><div><strong>永久删除机器人</strong><span>不会删除历史询价；询价保留提交时的产品名称与型号。</span></div><button type="submit"><Trash2 size={16} />直接删除</button></form> : null}
  </>;
}
