import { contactEmails } from "@/lib/siteConfig";
import HeroSection from "@/components/HeroSection";
import ContactForm from "@/components/ContactForm";
import { MapPin, Mail, Globe } from "lucide-react";
import styles from "./contact.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us — WSTAR",
    description:
        "Get in touch with the WSTAR team. We're seeking partners, collaborators, investors, and institutions to build the future of African tech.",
};

export default async function ContactPage({
    searchParams,
}: {
    searchParams: Promise<{ topic?: string | string[] }>;
}) {
    const roboticsEnquiry = (await searchParams).topic === "robotics";
    return (
        <>
            {/* ===== Hero ===== */}
            <HeroSection
                label="Get In Touch"
                title={
                    <>
                        Get in Touch with <span>WSTAR.</span>
                    </>
                }
                description="Contact WSTAR about a workflow pilot, product, media enquiry or partnership. Tell us what you’re working on and who should hear back."
                compact
            />

            {/* ===== Direct Contact Info ===== */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2>Reach Out Directly</h2>
                    </div>
                    <div className={styles.contactInfoGrid}>
                        <div className={styles.contactCard}>
                            <div className={styles.contactIcon} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <MapPin size={40} color="var(--bright-blue)" />
                            </div>
                            <h3>Location</h3>
                            <p>Based in Zaria, Nigeria. Remote meetings by appointment.</p>
                        </div>
                        <div className={styles.contactCard}>
                            <div className={styles.contactIcon} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Mail size={40} color="var(--bright-blue)" />
                            </div>
                            <h3>Email</h3>
                            <p>
                                <a href={"mailto:" + contactEmails.general}>{contactEmails.general}</a>
                            </p>
                        </div>
                        <div className={styles.contactCard}>
                            <div className={styles.contactIcon} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Globe size={40} color="var(--bright-blue)" />
                            </div>
                            <h3>Website</h3>
                            <p>
                                <a href="https://www.wstartech.ng" target="_blank" rel="noopener noreferrer">
                                    www.wstartech.ng
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== Contact Form ===== */}
            <section className="section section--dark" id="enquiry">
                <div className="container">
                    <div className="section-header">
                        <h2>{roboticsEnquiry ? "Discuss a robotics project" : "Send us a message"}</h2>
                        {roboticsEnquiry && <p>Tell us your organisation, site or city, the task you want to see and your intended timing.</p>}
                    </div>
                    <ContactForm key={roboticsEnquiry ? "robotics" : "general"} initialCategory={roboticsEnquiry ? "robotics" : ""} showContext={!roboticsEnquiry} />
                </div>
            </section>
        </>
    );
}
