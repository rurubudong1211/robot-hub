"use client";

import { FormEvent, useId, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, LoaderCircle, X } from "lucide-react";
import { countries } from "@/lib/countries";
import { pathFor } from "@/lib/i18n";
import type { Locale, Robot } from "@/lib/types";

type State = "idle" | "submitting" | "success" | "error";

export function InquiryDialog({ robot, locale }: { robot: Robot; locale: Locale }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const listId = useId();
  const zh = locale === "zh";

  const open = () => {
    setState("idle");
    setMessage("");
    dialogRef.current?.showModal();
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setState("submitting");
    setMessage("");

    const payload = {
      robotId: robot.id,
      robotName: zh ? robot.nameZh : robot.nameEn,
      robotModel: robot.model,
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      country: formData.get("country"),
      quantityRange: formData.get("quantityRange"),
      requirements: formData.get("requirements"),
      privacyAccepted: formData.get("privacyAccepted") === "on",
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || (zh ? "提交失败，请稍后重试。" : "Submission failed. Please try again."));
      form.reset();
      setState("success");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : zh ? "提交失败，请稍后重试。" : "Submission failed. Please try again.");
    }
  }

  return (
    <>
      <button className="button button-primary button-wide" type="button" onClick={open}>
        {zh ? "联系询价" : "Request pricing"}
      </button>
      <dialog className="inquiry-dialog" ref={dialogRef} onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}>
        <button className="dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label={zh ? "关闭" : "Close"}>
          <X aria-hidden="true" />
        </button>
        {state === "success" ? (
          <div className="success-panel" role="status">
            <CheckCircle2 size={44} aria-hidden="true" />
            <h2>{zh ? "询价已收到" : "Inquiry received"}</h2>
            <p>{zh ? "我们将在 3 个工作日内联系你。" : "We will contact you within 3 business days."}</p>
            <button className="button button-secondary" type="button" onClick={() => dialogRef.current?.close()}>{zh ? "完成" : "Done"}</button>
          </div>
        ) : (
          <form className="inquiry-form" onSubmit={submit}>
            <div className="dialog-heading">
              <span>{robot.brand}</span>
              <h2>{zh ? `询价：${robot.nameZh}` : `Request pricing for ${robot.nameEn}`}</h2>
              <p>{zh ? "请说明你的采购需求，我们将在 3 个工作日内联系你。" : "Tell us about your requirement. We will respond within 3 business days."}</p>
            </div>
            {state === "error" ? <div className="form-alert" role="alert">{message}</div> : null}
            <div className="form-grid">
              <label>{zh ? "姓名" : "Name"}<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
              <label>{zh ? "公司" : "Company"}<input name="company" autoComplete="organization" required minLength={2} maxLength={160} /></label>
              <label>{zh ? "电子邮件" : "Email"}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              <label>{zh ? "电话（可选）" : "Phone (optional)"}<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
              <label>{zh ? "国家/地区" : "Country / region"}
                <input name="country" list={listId} required autoComplete="country-name" />
                <datalist id={listId}>{countries.map((country) => <option key={country} value={country} />)}</datalist>
              </label>
              <label>{zh ? "意向购买数量" : "Intended quantity"}
                <select name="quantityRange" defaultValue="1" required>
                  <option value="1">{zh ? "1 台" : "1 unit"}</option>
                  <option value="2-5">{zh ? "2–5 台" : "2–5 units"}</option>
                  <option value="6-20">{zh ? "6–20 台" : "6–20 units"}</option>
                  <option value="21-50">{zh ? "21–50 台" : "21–50 units"}</option>
                  <option value="50+">{zh ? "50 台以上" : "50+ units"}</option>
                </select>
              </label>
            </div>
            <label>{zh ? "需求" : "Requirements"}
              <textarea name="requirements" required minLength={10} maxLength={3000} rows={5} placeholder={zh ? "请描述应用场景、部署环境或希望解决的问题。" : "Describe the use case, deployment environment or problem you want to solve."} />
            </label>
            <label className="checkbox-label">
              <input name="privacyAccepted" type="checkbox" required />
              <span>{zh ? "我同意 Robot Hub 按照" : "I agree that Robot Hub may process this information according to the"} <Link href={pathFor(locale, "/privacy")} target="_blank">{zh ? "隐私政策" : "Privacy Policy"}</Link>{zh ? "处理以上信息，并就本次询价联系我。" : " and contact me about this inquiry."}</span>
            </label>
            <button className="button button-primary button-wide" type="submit" disabled={state === "submitting"}>
              {state === "submitting" ? <><LoaderCircle className="spin" size={18} />{zh ? "正在提交" : "Submitting"}</> : zh ? "提交询价" : "Submit inquiry"}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
