import type { Metadata } from "next";
import Link from "next/link";
import s from "../../editorial.module.css";

export const metadata: Metadata = { title: "Pilot engagement information | WSTAR AI Solutions" };

export default function TermsPage() {
  return <article className={s.page}><div className={s.notice}>
    <p className={s.eyebrow}>WSTAR AI Solutions / Engagements</p><h1>How a pilot engagement works</h1>
    <p>Sending an enquiry starts a conversation. WSTAR Technologies Ltd and the client agree the scope and fee in writing before paid work begins.</p>
    <h2>Scope and acceptance</h2><p>The proposal identifies the workflow, permitted samples, deliverables, review criteria, delivery schedule and payment terms. The client identifies the person responsible for reviewing the results.</p>
    <h2>Project materials</h2><p>Before sharing records, both parties agree on confidentiality, storage, access and deletion. Ownership and permitted use of project inputs, software and outputs are set out in the engagement agreement.</p>
    <h2>From pilot to production</h2><p>Public examples use illustrative data. Production integrations, support, service levels and changes to live systems require a separate agreed scope.</p>
    <div className={s.actions}><Link className={s.link} href="/ai-solutions#intake-form">Discuss a pilot</Link><Link className={s.link} href="/ai-solutions/privacy">Enquiry privacy</Link></div>
  </div></article>;
}
