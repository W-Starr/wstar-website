import type { Metadata } from "next";
import Link from "next/link";
import AiSolutionsIntakeForm from "@/components/ai-solutions/AiSolutionsIntakeForm";
import { contactEmails } from "@/lib/siteConfig";
import s from "../editorial.module.css";

export const metadata: Metadata = {
  title: "Document review and procurement pilots | WSTAR AI Solutions",
  description: "See how WSTAR approaches project revisions and supplier exceptions, then scope a fixed-fee pilot for one workflow.",
};

export default function AiSolutionsPage() {
  return (
    <div className={s.page}>
      <section className={s.hero} id="about-initiative">
        <div>
          <p className={s.eyebrow}>WSTAR AI Solutions</p>
          <h1>Find the change before it reaches the order.</h1>
          <p className={s.lead}>For cost consultants, project teams and procurement leads who reconcile documents by hand. We build review tools that point to the source of a discrepancy and leave the decision with your team.</p>
          <div className={s.actions}><a className={s.button} href="#intake-form">Discuss a paid pilot</a><a className={s.link} href="#gallery">Watch the procurement demo</a></div>
        </div>
        <aside className={s.sheet}><p className={s.eyebrow}>Worked example / Project controls</p><h2>A finish revision with a cost consequence.</h2><p>Two meeting rooms change from carpet tile to vinyl. A reviewer traces the change to two cost-plan lines and an unresolved threshold detail.</p><Link href="/ai-solutions/document-review" className={s.link}>Inspect the source comparison</Link></aside>
      </section>
      <section className={s.section} id="gallery">
        <div><p className={s.eyebrow}>Procurement / Recorded demo</p><h2>From a request for quotation to a draft reply.</h2><p>Follow a sample industrial RFQ through the procurement demo. The workflow checks requested items against inventory, identifies a possible substitute and prepares a reply for review.</p></div>
        <figure><video className={s.video} controls preload="metadata" playsInline aria-label="Recorded procurement workflow demonstration" src="/videos/procurement-agent-demo.mp4" /><figcaption className={s.caption}>WSTAR demonstration using sample data. <a className={s.link} href="/videos/procurement-agent-demo.mp4">Open video</a></figcaption></figure>
      </section>
      <section className={s.section} id="sprint">
        <div><p className={s.eyebrow}>Working with WSTAR</p><h2>One workflow. A fixed-fee pilot.</h2></div>
        <div>
          <div className={s.entry}><h3>Agree on the test</h3><p>Choose one recurring document check and someone who owns its outcome. Together we agree on sample inputs, exceptions to catch, acceptance criteria, fee and delivery date.</p></div>
          <div className={s.entry}><h3>Review the evidence</h3><p>We use agreed sample or redacted records to build a prototype. Your reviewer checks the results against the source documents and records missed or incorrect flags.</p></div>
          <div className={s.entry}><h3>Decide whether to roll it out</h3><p>You receive the findings and a delivery estimate. Integrations, access controls, support and any production work are scoped separately.</p></div>
        </div>
      </section>
      <section className={s.section} id="intake-form">
        <div><p className={s.eyebrow}>Project enquiries</p><h2>What are you comparing by hand?</h2><p>Tell us which documents your team receives and what decision depends on them. A short description is enough.</p><p>Prefer email? <a className={s.link} href={"mailto:" + contactEmails.aiSolutions}>{contactEmails.aiSolutions}</a></p></div>
        <AiSolutionsIntakeForm />
      </section>
    </div>
  );
}
