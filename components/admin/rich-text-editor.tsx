"use client";

import { useRef } from "react";
import { Bold, Heading2, Heading3, List, ListOrdered, Link as LinkIcon } from "lucide-react";

export function RichTextEditor({ name, defaultValue = "", label }: { name: string; defaultValue?: string; label: string }) {
  const editor = useRef<HTMLDivElement>(null);
  const hidden = useRef<HTMLInputElement>(null);
  function command(action: string, value?: string) { editor.current?.focus(); document.execCommand(action, false, value); sync(); }
  function sync() { if (hidden.current && editor.current) hidden.current.value = editor.current.innerHTML; }
  return <div className="rich-field"><span className="field-label">{label}</span><div className="rich-toolbar" aria-label={`${label}工具栏`}>
    <button type="button" onClick={() => command("formatBlock", "h2")} aria-label="二级标题"><Heading2 size={17} /></button>
    <button type="button" onClick={() => command("formatBlock", "h3")} aria-label="三级标题"><Heading3 size={17} /></button>
    <button type="button" onClick={() => command("bold")} aria-label="粗体"><Bold size={17} /></button>
    <button type="button" onClick={() => command("insertUnorderedList")} aria-label="无序列表"><List size={17} /></button>
    <button type="button" onClick={() => command("insertOrderedList")} aria-label="有序列表"><ListOrdered size={17} /></button>
    <button type="button" onClick={() => { const url = window.prompt("输入链接地址"); if (url) command("createLink", url); }} aria-label="链接"><LinkIcon size={17} /></button>
  </div><div ref={editor} className="rich-editor" contentEditable suppressContentEditableWarning onInput={sync} dangerouslySetInnerHTML={{ __html: defaultValue }} /><input ref={hidden} type="hidden" name={name} defaultValue={defaultValue} /></div>;
}
