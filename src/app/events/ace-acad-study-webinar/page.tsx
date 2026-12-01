import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import HeroSection from "@/components/HeroSection";

const registrationUrl = "https://forms.gle/JfS6jkhmsj4uuAVJ6";
const title = "How ABU’s Best Students Study";
const description = "A free Ace-Acad webinar for Ahmadu Bello University undergraduates in every faculty. Hear how fellow students plan their study time, revise, and prepare for exams.";

export const metadata: Metadata = {
    title: title + " | Ace-Acad Webinar",
    description,
};

export default function AceAcadWebinarPage() {
    return (
        <>
            <HeroSection label="Ace-Acad webinar" title={title} description={description} compact>
                <CTAButton href={registrationUrl} external size="large">Register for the free webinar</CTAButton>
            </HeroSection>
            <section className="section section--dark" aria-labelledby="webinar-details">
                <div className="container">
                    <div className="section-header">
                        <h2 id="webinar-details">When and where</h2>
                        <p>
                            <time dateTime="2026-12-12T16:00:00+01:00">Saturday, 12 December 2026</time>
                            {" · "}4:00–5:30 p.m. WAT
                        </p>
                        <p>Live on Google Meet. The registration form has the event privacy notice.</p>
                        <CTAButton href="/products/ace-acad" variant="secondary">Explore Ace-Acad</CTAButton>
                    </div>
                </div>
            </section>
        </>
    );
}
