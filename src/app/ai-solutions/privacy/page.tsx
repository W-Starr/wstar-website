import type { Metadata } from "next";
import { contactEmails } from "@/lib/siteConfig";
import s from "../../editorial.module.css";

export const metadata: Metadata = { title: "How we handle pilot enquiries | WSTAR AI Solutions" };

export default function PrivacyPage() {
  return <article className={s.page}><div className={s.notice}>
    <p className={s.eyebrow}>WSTAR AI Solutions / Privacy</p><h1>How we handle pilot enquiries</h1>
    <p>WSTAR Technologies Ltd uses information submitted through the pilot form to assess the workflow you describe and contact you about your enquiry.</p>
    <h2>What the form records</h2><p>We collect your name, work email, company and workflow description, along with optional software and volume details. The submission includes a timestamp and the source IP address available to the server. The site uses IP information to limit repeated submissions.</p>
    <h2>Where your enquiry goes</h2><p>We store the enquiry in Sanity for follow-up. When email notifications are enabled, Resend delivers a copy of the contact and workflow details to WSTAR’s designated enquiry recipient.</p>
    <h2>Before sharing project documents</h2><p>Keep confidential records, personal data about other people and credentials out of the form. For a pilot, we agree the permitted data, access, transfer and retention arrangements with you before receiving project material.</p>
    <h2>Questions about your record</h2><p>To ask about access, correction or deletion, email <a className={s.link} href={"mailto:" + contactEmails.aiSolutions}>{contactEmails.aiSolutions}</a> from the address you used for the enquiry.</p>
  </div></article>;
}
