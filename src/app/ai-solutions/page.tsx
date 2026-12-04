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
          <h1>Catch document changes before you commit to a cost.</h1>
          <p className={s.lead}>WSTAR builds AI-assisted document checks for estimating and procurement teams. We compare the records, cite the lines that disagree and give the reviewer a short list of decisions.</p>
          <div className={s.actions}><a className={s.button} href="#intake-form">Discuss a paid pilot</a><a className={s.link} href="#gallery">Watch the procurement demo</a></div>
        </div>
        <aside className={s.sheet}><p className={s.eyebrow}>Worked example / Project controls</p><h2>A finish revision with a cost consequence.</h2><p>Two meeting rooms change from carpet tile to vinyl. A reviewer traces the change to two cost-plan lines and an unresolved threshold detail.</p><Link href="/ai-solutions/document-review" className={s.link}>Inspect the source comparison</Link></aside>
      </section>
      <section className={s.section} id="services">
        <div>
          <p className={s.eyebrow}>Where to start</p>
          <h2>Two workflows we can pilot.</h2>
        </div>
        <div>
          <article className={s.entry}>
            <h3>Revision checks for cost consultants</h3>
            <p>Start with two revisions of a schedule and the current estimate. The output is a change register that identifies affected rooms or items, the corresponding cost-plan lines and questions to return to the designer.</p>
            <Link className={s.link} href="/ai-solutions/document-review">Follow a finish change through the estimate</Link>
          </article>
          <article className={s.entry}>
            <h3>Order exceptions for purchasing teams</h3>
            <p>Start with a purchase order and a supplier acknowledgement. The output pairs the source lines, flags differences in quantity, date or item, and identifies the decision the buyer needs to make.</p>
            <div className={s.extract}>
              <p className={s.eyebrow}>Illustrative buyer review · Line 07</p>
              <dl>
                <div><dt>Purchase order</dt><dd>40 units due 18 June</dd></div>
                <div><dt>Supplier response</dt><dd>36 units due 18 June</dd></div>
                <div><dt>Buyer decision</dt><dd>Ask when the remaining four can ship before accepting a split delivery.</dd></div>
              </dl>
            </div>
          </article>
        </div>
      </section>
      <section className={s.section} id="gallery">
        <div><p className={s.eyebrow}>Procurement / Recorded demo</p><h2>From a request for quotation to a draft reply.</h2><p>Follow a sample industrial RFQ through the procurement demo. The workflow checks requested items against inventory, identifies a possible substitute and prepares a reply for review.</p></div>
        <figure><video className={s.video} controls preload="metadata" playsInline aria-label="Recorded procurement workflow demonstration" src="/videos/procurement-agent-demo.mp4" /><figcaption className={s.caption}>WSTAR demonstration using sample data. <a className={s.link} href="/videos/procurement-agent-demo.mp4">Open video</a></figcaption></figure>
      </section>
      <section className={s.section} id="sprint">
        <div><p className={s.eyebrow}>Working with WSTAR</p><h2>One workflow. A fixed-fee pilot.</h2></div>
        <div>
          <div className={s.entry}>
            <h3>Set the baseline together</h3>
            <p>Your reviewer brings a representative sample, including clean records and known exceptions. We agree what counts as a material exception, how long the current check takes, the pilot fee and the delivery date.</p>
          </div>
          <div className={s.entry}>
            <h3>Test on records set aside for review</h3>
            <p>Your reviewer labels a separate sample. We compare the prototype with that reference and count missed exceptions and incorrect flags. We also measure review time, including the time spent dismissing false alarms.</p>
          </div>
          <div className={s.entry}>
            <h3>Take a decision back to your team</h3>
            <p>You receive the working prototype, a source-linked exception register and the results against the agreed criteria. We document where it failed, which decisions still need a person and what a production integration would cost.</p>
          </div>
        </div>
      </section>
      <section className={s.section} id="intake-form">
        <div><p className={s.eyebrow}>Project enquiries</p><h2>What are you comparing by hand?</h2><p>Tell us which documents your team receives and what decision depends on them. A short description is enough.</p><p>Prefer email? <a className={s.link} href={"mailto:" + contactEmails.aiSolutions}>{contactEmails.aiSolutions}</a></p></div>
        <AiSolutionsIntakeForm />
      </section>
    </div>
  );
}
