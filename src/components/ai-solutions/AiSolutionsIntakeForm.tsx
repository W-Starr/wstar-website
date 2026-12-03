"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import s from "@/app/editorial.module.css";

export default function AiSolutionsIntakeForm() {
  const [state, setState] = useState<"ready" | "sending" | "sent">("ready");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const fields = new FormData(event.currentTarget);
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "ai-solutions-intake",
          name: fields.get("name"), email: fields.get("email"), website: fields.get("website"),
          details: {
            company: fields.get("company"), bottleneckDescription: fields.get("workflow"),
            erpInfrastructure: fields.get("software"), documentVolume: fields.get("volume"),
          },
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(data?.error || "Your enquiry could not be submitted. Please retry or email us directly.");
      }
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please retry or email us directly.");
      setState("ready");
    }
  }

  if (state === "sent") return <div role="status" className={s.sheet}><h3>Thank you for sharing your workflow.</h3><p>WSTAR has received your enquiry. We’ll use the email you supplied to discuss the next step.</p></div>;

  return (
    <form className={s.form} onSubmit={submit}>
      <label className={s.trap} aria-hidden="true">Website<input name="website" autoComplete="off" tabIndex={-1} /></label>
      <label>Name<input name="name" autoComplete="name" required maxLength={200} /></label>
      <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={320} /></label>
      <label>Company<input name="company" autoComplete="organization" required maxLength={500} /></label>
      <label>Workflow to review<textarea name="workflow" required maxLength={5000} placeholder="Which documents arrive, who compares them and what can go wrong?" /></label>
      <label>Software used (optional)<input name="software" maxLength={500} /></label>
      <label>Document volume (optional)<input name="volume" maxLength={200} placeholder="For example, 60 supplier acknowledgements a week" /></label>
      <p>Use a general description. Keep client records, drawings and credentials out of this form. <Link className={s.link} href="/ai-solutions/privacy">How we handle enquiries</Link></p>
      {error && <p role="alert">{error}</p>}
      <button className={s.button} disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send pilot enquiry"}</button>
    </form>
  );
}
