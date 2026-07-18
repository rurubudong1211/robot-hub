"use client";

import { Trash2 } from "lucide-react";
import { deleteInquiryAction } from "@/app/admin/actions";

export function DeleteInquiryButton({ id, company }: { id: string; company: string }) {
  return (
    <form
      className="inquiry-delete"
      action={deleteInquiryAction}
      onSubmit={(event) => {
        if (!window.confirm(`确定永久删除“${company}”的询价吗？此操作无法撤销。`)) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" aria-label={`删除 ${company} 的询价`}>
        <Trash2 size={15} />
        删除
      </button>
    </form>
  );
}