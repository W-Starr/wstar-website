"use client";

import { useId, useState } from "react";
import { ArrowDown, Braces, CircleCheck, Inbox } from "lucide-react";
import styles from "@/app/refresh.module.css";

const workflows = [
  { label: "Procurement", steps: ["Read an incoming RFQ", "Compare parts and specifications", "Draft a reply for approval"] },
  { label: "Technical support", steps: ["Read a technical question", "Retrieve relevant manual passages", "Draft an answer with references"] },
];
const icons = [Inbox, Braces, CircleCheck];

export default function Workbench() {
  const [active, setActive] = useState(0);
  const workflow = workflows[active];
  const panelId = useId();

  return (
    <section className={styles.workbench} aria-label="Interactive workflow example">
      <div className={styles.workbenchHeader}><span>WORKFLOW SANDBOX</span><span>Illustrative example</span></div>
      <div className={styles.switcher} role="group" aria-label="Choose a workflow">
        {workflows.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={active === index} aria-controls={panelId} onClick={() => setActive(index)}>{label}</button>
        ))}
      </div>
      <div id={panelId} aria-live="polite">
        <ol className={styles.pipeline} key={workflow.label}>
          {workflow.steps.map((step, index) => {
            const Icon = icons[index];
            return <li key={step}><Icon size={20} aria-hidden /><span>{step}</span>{index < 2 && <ArrowDown className={styles.flowArrow} size={14} aria-hidden />}</li>;
          })}
        </ol>
      </div>
    </section>
  );
}
