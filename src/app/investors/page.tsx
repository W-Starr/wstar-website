import type { Metadata } from "next";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import CTAButton from "@/components/CTAButton";
import ContactForm from "@/components/ContactForm";
import styles from "./investors.module.css";

export const metadata: Metadata = {
  title: "Investors & Partners | WSTAR Technologies",
  description: "Explore WSTAR’s applied AI portfolio, product stages, and opportunities for investment, pilots, and distribution partnerships.",
};

const portfolio = [
  { name: "WSTAR AI Solutions", stage: "Enterprise services", href: "/ai-solutions", description: "Industrial workflow discovery, sandbox validation and implementation for procurement and technical support teams." },
  { name: "Ace-Acad", stage: "Available on web and Android", href: "/products/ace-acad", description: "Course materials, structured practice and AI-assisted study tools for university students. Launched on Google Play in August 2026." },
  { name: "Ace-Opportunity", stage: "Web app available", href: "/products/ace-opportunity", description: "Opportunity discovery and application preparation in one workflow. The original concept placed first at the 2025 RAIN/Meta AI Developer Academy Ideathon." },
  { name: "PlantIQ", stage: "Prototype", href: "/products/plantiq", description: "Sensor-guided irrigation and monitoring hardware designed for low-connectivity environments." },
];

export default function InvestorsPage() {
  return (
    <>
      <HeroSection label="Investors & partners" title={<>Applied AI with <span>clear use cases.</span></>} description="WSTAR builds software and connected hardware for industrial teams, university students, career seekers, and growers. Explore the portfolio and contact us for our current investor materials." compact>
        <CTAButton href="#contact-form" size="large">Request investor materials</CTAButton>
        <CTAButton href="/publications" variant="secondary" size="large">Read company announcements</CTAButton>
      </HeroSection>
      <section className="section" aria-labelledby="portfolio">
        <div className="container">
          <div className="section-header"><h2 id="portfolio">Portfolio and product stages</h2></div>
          <div className={styles.marketGrid}>
            {portfolio.map((item) => (
              <article className={styles.marketCard} key={item.name}>
                <span className={styles.marketStatLabel}>{item.stage}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p><Link href={item.href}>Explore {item.name} ↗</Link></p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--dark" id="contact-form">
        <div className="container">
          <div className={styles.investorForm}>
            <h2>Discuss investment or partnership</h2>
            <p>Tell us what you’re interested in, from investment and institutional pilots to product distribution.</p>
          </div>
          <ContactForm formType="investor" />
        </div>
      </section>
    </>
  );
}
