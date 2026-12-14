import HeroSection from "@/components/HeroSection";
import CTAButton from "@/components/CTAButton";
import FeatureCard from "@/components/FeatureCard";
import { productLinks } from "@/lib/siteConfig";
import AceAcadFAQ from "./AceAcadFAQ";
import Image from "next/image";
import { BookOpen, Target, Layers, BarChart } from "lucide-react";
import styles from "./aceacad.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Ace-Acad — Offline-First Study App for Nigerian Students | WSTAR",
    description:
        "Ace-Acad is an offline-first study app for Nigerian undergraduates — curriculum-aligned quizzes, study guides, and a GPA calculator, available on Android and the web.",
};

export default function AceAcadPage() {
    return (
        <>
            {/* ===== Hero ===== */}
            <HeroSection
                label="EdTech Product"
                title={
                    <>
                        Smarter Studying,{" "}
                        <span>Simplified for Nigerian Students.</span>
                    </>
                }
                description="Ace-Acad is an intelligent learning app that personalizes your reading, quizzes, and study reminders — built for the Nigerian university curriculum. Open the web app or download Ace-Acad for Android."
                visual={
                    <Image src="/images/ace-acad/feature.webp" alt="Ace-Acad home and Ask Ace on Android" width={1024} height={500} sizes="(max-width: 900px) 92vw, 42vw" style={{ width:"100%", height:"auto", borderRadius:"var(--radius-lg)" }} priority />
                }
            >
                <CTAButton href={productLinks.aceAcadPlay} variant="primary" external>Get it on Google Play</CTAButton>
                <CTAButton href={productLinks.aceAcadWeb} variant="secondary" external>Open the web app</CTAButton>
                <CTAButton href="/events/ace-acad-study-webinar" variant="secondary">December 12 webinar</CTAButton>
            </HeroSection>

            {/* ===== Problem vs Solution ===== */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2>Ditch the Scattered Notes and Exam Stress.</h2>
                    </div>
                    <div className={styles.problemSolution}>
                        <div className={styles.problemSide}>
                            <p className={`${styles.psLabel} ${styles.psLabelProblem}`}>
                                The Problem
                            </p>
                            <h3>What students face today</h3>
                            <p>
                                Weak offline access, disorganized course materials, scattered
                                notes across multiple platforms, and a complete lack of
                                structured academic guidance — all fueling exam stress.
                            </p>
                        </div>
                        <div className={styles.solutionSide}>
                            <p className={`${styles.psLabel} ${styles.psLabelSolution}`}>
                                The Solution
                            </p>
                            <h3>How Ace-Acad helps</h3>
                            <p>
                                Ace-Acad replaces chaos with proven, highly efficient study
                                methods like Active Recall, Spaced Repetition, and Microlearning
                                — all accessible offline and aligned to your local curriculum.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== Core Features ===== */}
            <section className="section section--light">
                <div className="container">
                    <div className="section-header">
                        <h2>Everything You Need to Ace Your Academics.</h2>
                        <p>
                            Powerful features designed around how students actually learn.
                        </p>
                    </div>
                    <div className={styles.featuresGrid}>
                        <FeatureCard
                            icon={<BookOpen size={32} />}
                            title="Offline-First E-Library"
                            description="Access recommended textbooks and course materials anytime, anywhere — no data required."
                            light
                        />
                        <FeatureCard
                            icon={<Target size={32} />}
                            title="Smart Study Guides"
                            description="Section-targeted reading and study plans directly aligned with your local curriculum."
                            light
                        />
                        <FeatureCard
                            icon={<Layers size={32} />}
                            title="Flashcard Quizzes & Mock Tests"
                            description="Quick self-assessment tools to fast-track your exam revision using Active Recall."
                            light
                        />
                        <FeatureCard
                            icon={<BarChart size={32} />}
                            title="Dashboard Analytics & GPA Calculator"
                            description="Track your performance, calculate your grades, and get automated study reminders."
                            light
                        />
                    </div>

                    {/* Real Ace-Acad screenshots, from the current Android artwork */}
                    <div className={styles.screenshotGrid}>
                        {[
                            { src: "/images/ace-acad/tutor.webp", label: "Ask Ace tutor" },
                            { src: "/images/ace-acad/guide.webp", label: "Study guide" },
                            { src: "/images/ace-acad/mock.webp", label: "Timed mock exam" },
                        ].map(({ src, label }) => (
                            <a key={label} className={styles.screenshotSlot} href={src} target="_blank" rel="noreferrer" aria-label={`Enlarge ${label} screenshot`}>
                                <Image
                                    src={src}
                                    alt={`Ace-Acad ${label} screen`}
                                    width={270}
                                    height={480}
                                    style={{ objectFit: "contain", width: "100%", height: "100%", borderRadius: "inherit" }}
                                />
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section" id="student-voices" aria-labelledby="voices-title">
                <div className="container">
                    <div className="section-header">
                        <h2 id="voices-title">What students took away from the webinar</h2>
                        <p>How ABU’s Best Students Study · 12 December 2026</p>
                    </div>
                    <div style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 21rem), 1fr))" }}>
                        {[
                            { quote: "“Their stories taught me a valuable lesson: I should not copy other people's ways of learning and living, but instead discover what works best for me.”", name: "Hayatuddeen Muhammad Waziri", department: "Computer Engineering" },
                            { quote: "“I learnt a lot is all I can say and I'm very grateful that I attended the webinar.”", name: "Shifa Luqman Salati", department: "Medicine and Surgery" },
                        ].map(({ quote, name, department }) => (
                            <figure key={name} style={{ display: "flex", flexDirection: "column", margin: 0, padding: "clamp(1.25rem, 3vw, 2rem)", background: "#f2f8f7", color: "#123448", borderRadius: "1.25rem", borderTop: "4px solid #087a70" }}>
                                <blockquote style={{ margin: "0 0 1.5rem", fontSize: "clamp(1.1rem, 2vw, 1.35rem)", lineHeight: 1.55 }}>{quote}</blockquote>
                                <figcaption style={{ marginTop: "auto" }}><strong>{name}</strong><br />{department}</figcaption>
                            </figure>
                        ))}
                    </div>
                    <div style={{ marginTop: "2rem", textAlign: "center" }}>
                        <CTAButton href="https://www.youtube.com/live/5lyAQPc-qIc" variant="secondary" external>Watch the webinar replay</CTAButton>
                    </div>
                </div>
            </section>

            <section className="section section--dark" id="early-access">
                <div className="container">
                    <div className={styles.earlyAccess}>
                        <h2>Start a study session</h2>
                        <p>Choose Android or open Ace-Acad in your browser.</p>
                        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem" }}>
                <CTAButton href={productLinks.aceAcadPlay} variant="primary" external>Get it on Google Play</CTAButton>
                <CTAButton href={productLinks.aceAcadWeb} variant="secondary" external>Open the web app</CTAButton>
                        </div>
                        <a href="/products/ace-acad/privacy">Read the Ace-Acad privacy policy</a>
                    </div>
                </div>
            </section>

            {/* ===== FAQ ===== */}
            <section className="section section--light">
                <div className="container">
                    <div className="section-header">
                        <h2>Frequently Asked Questions</h2>
                    </div>
                    <AceAcadFAQ />
                </div>
            </section>
        </>
    );
}
