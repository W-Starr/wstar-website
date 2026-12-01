import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, CalendarDays, GraduationCap, Sprout } from "lucide-react";
import Workbench from "@/components/Workbench";
import styles from "./refresh.module.css";

const products = [
  { name: "Ace-Acad", label: "Higher education", detail: "Course materials, study paths, quizzes and AI study tools for university students.", href: "/products/ace-acad", icon: GraduationCap, status: "Web and Android" },
  { name: "Ace-Opportunity", label: "Career intelligence", detail: "Discover opportunities that fit your profile and prepare for the application in the same place.", href: "/products/ace-opportunity", icon: BriefcaseBusiness, status: "Web app" },
  { name: "PlantIQ", label: "Agriculture", detail: "A prototype for sensor-guided irrigation and remote monitoring, designed for low-connectivity environments.", href: "/products/plantiq", icon: Sprout, status: "Prototype" },
];

export default function Home() {
  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div>
          <p className={styles.kicker}>WSTAR TECHNOLOGIES / APPLIED AI</p>
          <h1>AI built for <em>the work itself.</em></h1>
          <p className={styles.intro}>We build software that helps industrial teams handle complex requests, students study their courses, and opportunity seekers prepare for their next step.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/ai-solutions#intake-form">Discuss a workflow <ArrowUpRight size={18} /></Link>
            <Link className={styles.secondary} href="#products">Explore our products <ArrowDownRight size={18} /></Link>
          </div>
        </div>
        <Workbench />
      </section>

      <section className={styles.events} aria-label="Upcoming events">
        <CalendarDays size={22} aria-hidden />
        <div><p className={styles.kicker}>DECEMBER 2026</p><h2>Upcoming webinars</h2></div>
        <Link href="/events/ace-acad-study-webinar"><time dateTime="2026-12-12">12 Dec</time> How ABU’s Best Students Study <ArrowUpRight size={16} /></Link>
        <Link href="/events/opportunity-nexus"><time dateTime="2026-12-19">19 Dec</time> Opportunity Nexus <ArrowUpRight size={16} /></Link>
      </section>

      <section id="products" className={styles.section}>
        <p className={styles.kicker}>PRODUCT PORTFOLIO</p>
        <h2>See what we’re building.</h2>
        <div className={styles.cards}>
          {products.map(({ name, label, detail, href, icon: Icon, status }) => (
            <Link key={name} href={href} className={styles.card}>
              <Icon size={26} aria-hidden />
              <span className={styles.status}>{status}</span>
              <p className={styles.kicker}>{label}</p>
              <h3>{name}</h3>
              <p>{detail}</p>
              <span className={styles.cardLink}>Explore {name} <ArrowUpRight size={16} aria-hidden /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.kicker}>WORK WITH WSTAR</p>
        <h2>From a workflow to a working prototype.</h2>
        <div className={styles.paths}>
          <article>
            <h3>For industrial teams</h3>
            <p>Bring an RFQ, product catalogue, or support workflow. We’ll discuss the inputs, where human approval belongs, and what a sandbox can validate.</p>
            <Link className={styles.cardLink} href="/ai-solutions">Explore enterprise AI <ArrowUpRight size={16} aria-hidden /></Link>
          </article>
          <article>
            <h3>For investors and partners</h3>
            <p>See which products are available today, what we’re validating, and where investment or distribution partnerships can help.</p>
            <Link className={styles.cardLink} href="/investors">Investor overview <ArrowUpRight size={16} aria-hidden /></Link>
          </article>
        </div>
      </section>
    </div>
  );
}
