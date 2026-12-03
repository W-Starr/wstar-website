import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CalendarDays, ChevronDown, Clock, Video } from "lucide-react";
import styles from "./webinar.module.css";

const eventUrl = "https://www.wstartech.ng/events/ace-acad-study-webinar";
const registrationUrl = "https://forms.gle/JfS6jkhmsj4uuAVJ6";
const title = "How ABU’s Best Students Study";
const description = "Four ABU speakers share how they plan, practise and prepare for exams. Join this free Ace-Acad webinar on 12 December 2026.";

export const metadata: Metadata = {
    title: title + " | Ace-Acad Webinar",
    description,
    alternates: { canonical: eventUrl },
    openGraph: { title, description, url: eventUrl },
};

const speakers = [
    {
        name: "Muazu Fareedah Sani",
        field: "Law",
        highlight: "Overall Best Graduating Student, ABU Faculty of Law, 2026",
        photo: "/images/ace-acad-webinar/fareedah.webp",
        bio: "Fareedah graduated with First Class honours in Law and was named a 2025 NHEF Scholar. She co-founded LawCraft Mentorship and launched Advocates In Training to support student advocates.",
    },
    {
        name: "Ibrahim Aminu Abubakar",
        field: "Civil Engineering",
        highlight: "2026 NHEF Scholar",
        photo: "/images/ace-acad-webinar/ibrahim.webp",
        bio: "Ibrahim studies Civil Engineering at ABU and mentors fellow students. He received the Katsina State Scholarship Board’s Award of Academic Excellence and helped build the SmartSite Safety System that won the 2025 NICE Young Engineers Innovation Challenge.",
    },
    {
        name: "Moses Mshelia Gaskiya",
        field: "Soil Science",
        highlight: "First Class graduate in Soil Science, ABU",
        photo: "/images/ace-acad-webinar/moses.webp",
        bio: "Moses served as a faculty tutorial coordinator and academic director of NACA while founding EcoBloom Farms. He mentored students and balanced university study with building an agriculture venture.",
    },
    {
        name: "Morgan Ufuoma",
        field: "Mechatronics Engineering",
        highlight: "Best Graduating Student, ABU Mechatronics Engineering, 2025",
        photo: "/images/ace-acad-webinar/morgan.webp",
        bio: "Morgan earned First Class honours in Mechatronics Engineering and was a 2024 NHEF Scholar. He founded Project GENIUS, an engineering design mentorship programme and contest.",
    },
];

const programme = [
    { time: "4:00–4:06", title: "Welcome", detail: "Meet the hosts and get set for the session." },
    { time: "4:06–4:14", title: "From Study Group to Ace-Acad", detail: "How a 100-level study group helped shape the app." },
    { time: "4:14–4:54", title: "Four speaker talks", detail: "Hear study routines and lessons from Law, Civil Engineering, Soil Science and Mechatronics Engineering." },
    { time: "4:54–5:04", title: "Ace-Acad demo", detail: "See how the app organises course materials and study practice." },
    { time: "5:04–5:24", title: "Live audience Q&A", detail: "Bring a question about revision, consistency or exam prep." },
    { time: "5:24–5:30", title: "Closing and next steps" },
];

const faqs = [
    { question: "Who is it for?", answer: "The session is designed for Ahmadu Bello University undergraduates across all faculties. Students at other universities can also register." },
    { question: "Is it free?", answer: "Yes. Use the registration form to sign up for free." },
    { question: "How do I join?", answer: "The webinar takes place on Google Meet. Use the joining details in your registration confirmation." },
    { question: "Can I ask a question?", answer: "Yes. There is a live audience Q&A. Bring a question about a part of studying you find difficult." },
];

function RegisterLink() {
    return <a className={styles.register} href={registrationUrl}>Register free <ArrowUpRight size={18} aria-hidden /></a>;
}

export default function AceAcadWebinarPage() {
    const whatsappUrl = "https://wa.me/?text=" + encodeURIComponent(title + " · Free Ace-Acad webinar · 12 December, 4:00 p.m. WAT\n" + eventUrl);

    return (
        <div className={styles.event}>
            <section className={styles.hero} aria-labelledby="webinar-title">
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>Ace-Acad Academic Excellence Webinar</p>
                    <h1 id="webinar-title">How ABU’s Best <em>Students Study.</em></h1>
                    <p className={styles.lead}>Four speakers from Ahmadu Bello University share how they plan their weeks, practise for exams and stay consistent when coursework piles up.</p>
                    <p>Organised by Ace-Acad. Official media partners: <strong>ABUInsight</strong> and <strong>ABU Kings &amp; Queens TV</strong>.</p>
                    <div className={styles.actions}>
                        <RegisterLink />
                        <a className={styles.secondary} href="#speakers">Meet the speakers <ArrowDown size={17} aria-hidden /></a>
                    </div>
                </div>
                <aside className={styles.ticket} aria-label="Event details">
                    <div className={styles.ticketDate}>
                        <span>Saturday</span>
                        <time dateTime="2026-12-12">12 <span>December<br />2026</span></time>
                    </div>
                    <div className={styles.ticketDetails}>
                        <p><Clock size={18} aria-hidden /> <time dateTime="2026-12-12T16:00:00+01:00">4:00–5:30 p.m. WAT</time></p>
                        <p><Video size={18} aria-hidden /> Live on Google Meet</p>
                        <a href="/events/ace-acad-study-webinar.ics" download><CalendarDays size={18} aria-hidden /> Add to calendar</a>
                    </div>
                </aside>
            </section>

            <nav className={styles.jumpLinks} aria-label="On this page">
                <a href="#speakers">Speakers</a><a href="#programme">Programme</a><a href="#faq">FAQs</a>
            </nav>

            <section id="speakers" className={styles.section} aria-labelledby="speaker-title">
                <h2 id="speaker-title">Meet the speakers</h2>
                <p className={styles.sectionIntro}>Four perspectives on making a study routine work at ABU.</p>
                <div className={styles.speakerGrid}>
                    {speakers.map((speaker) => (
                        <article className={styles.speaker} key={speaker.name}>
                            <div className={styles.portrait}>
                                <Image src={speaker.photo} alt="" fill sizes="(max-width: 520px) 90vw, (max-width: 870px) 45vw, 270px" />
                            </div>
                            <div className={styles.speakerCopy}>
                                <p className={styles.eyebrow}>{speaker.field}</p>
                                <h3>{speaker.name}</h3>
                                <p>{speaker.highlight}</p>
                                <details>
                                    <summary aria-label={"Read bio for " + speaker.name}>Read bio <ChevronDown size={16} aria-hidden /></summary>
                                    <p>{speaker.bio}</p>
                                </details>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section id="programme" className={styles.section} aria-labelledby="programme-title">
                <div className={styles.split}>
                    <div>
                        <h2 id="programme-title">What’s on</h2>
                        <p className={styles.sectionIntro}>Four talks, an Ace-Acad demo and time for your questions. All times are in WAT.</p>
                    </div>
                    <ol className={styles.programme}>
                        {programme.map((slot) => (
                            <li key={slot.time}>
                                <span className={styles.slotTime}>{slot.time} p.m.</span>
                                <div><h3>{slot.title}</h3>{slot.detail && <p>{slot.detail}</p>}</div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section id="faq" className={styles.section} aria-labelledby="faq-title">
                <div className={styles.split}>
                    <h2 id="faq-title">Good to know</h2>
                    <div className={styles.faq}>
                        {faqs.map(({ question, answer }) => (
                            <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden /></summary><p>{answer}</p></details>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.closing} aria-labelledby="register-title">
                <div><h2 id="register-title">See you on 12 December.</h2><p>The registration form includes the event privacy notice.</p></div>
                <div className={styles.actions}>
                    <RegisterLink />
                    <a className={styles.secondary} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Share on WhatsApp <ArrowUpRight size={17} aria-hidden /></a>
                </div>
                <Link className={styles.back} href="/products/ace-acad">Explore Ace-Acad</Link>
            </section>
        </div>
    );
}
