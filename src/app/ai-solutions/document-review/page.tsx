import Link from "next/link";
import type { Metadata } from "next";
import s from "../../editorial.module.css";

export const metadata: Metadata = { title: "A finish revision across two meeting rooms | WSTAR worked example", description: "Follow a fictional finishes revision from a room schedule to a cost-plan query." };

export default function DocumentReviewPage() {
  return (
    <article className={s.page}>
      <header className={s.hero}>
        <div><p className={s.eyebrow}>AI Solutions / Illustrative review</p><h1>Two rooms, one finish revision.</h1><p className={s.lead}>A cost consultant receives a revised finishes schedule just before a package goes out to tender. What needs to change in the estimate?</p></div>
        <aside className={s.sheet}><p className={s.eyebrow}>Reviewer’s brief</p><h2>Meeting rooms 2 and 3</h2><p>Compare revisions B and C with the current cost plan. The documents and identifiers in this example are fictional.</p></aside>
      </header>
      <section className={s.section}><div><p className={s.eyebrow}>Source comparison</p><h2>What changed?</h2></div>
        <div><div className={s.entry}><h3>Finishes schedule · Revision B</h3><p>Meeting rooms 2 and 3 specify CT-01, carpet tile.</p></div><div className={s.entry}><h3>Finishes schedule · Revision C</h3><p>Both rooms now specify V-04, vinyl. The revision gives no finish for the doorway thresholds.</p></div><div className={s.entry}><h3>Cost plan · Lines 41 and 42</h3><p>Line 41 covers meeting room 2. Line 42 covers meeting room 3. Both still carry the carpet tile allowance.</p></div></div>
      </section>
      <section className={s.section}><div><p className={s.eyebrow}>Review output</p><h2>Two flags and an open question.</h2></div><div><p><strong>For the cost consultant.</strong> Review the vinyl allowance on lines 41 and 42 against revision C. Confirm quantities and rates before changing either line.</p><p><strong>For the designer.</strong> Which threshold finish applies where each room meets the corridor? Leave the detail open until the designer replies.</p><p><strong>Decision record.</strong> Attach the schedule references and the reviewer’s decision. The cost consultant approves any adjustment to the estimate.</p></div></section>
      <section className={s.section}><h2>The same check in procurement</h2><div><p>A fictional purchase order requests 40 units for 18 June. The supplier acknowledges 36 for that date. Flag the four-unit shortfall, link the order and acknowledgement lines, and ask the buyer whether to accept a split delivery.</p><div className={s.actions}><Link className={s.button} href="/ai-solutions#intake-form">Discuss your workflow</Link><Link className={s.link} href="/ai-solutions#gallery">Watch the procurement demo</Link></div></div></section>
    </article>
  );
}
