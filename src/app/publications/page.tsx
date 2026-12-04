import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublishedAnnouncements } from "@/lib/sanity";
import { productLinks } from "@/lib/siteConfig";
import s from "../editorial.module.css";

export const revalidate = 60;
export const metadata: Metadata = { title: "Newsroom | WSTAR Technologies", description: "Product releases, campus events and milestones from WSTAR’s teams in Zaria." };

const milestones = [
  { label: "Product availability", title: "Ace-Acad is on Android and the web", body: "Students can open Ace-Acad in a browser or install the Android app from Google Play. The study library and practice tools bring course materials and revision into one place.", href: productLinks.aceAcadPlay, link: "Google Play listing", second: productLinks.aceAcadWeb },
  { label: "Partnership · September 2026", title: "WSTAR signs a partnership with AiMOGA Robotics", body: "WSTAR is a business-development partner for AiMOGA in Nigeria. The team got hands-on with Argos during a Lagos showroom visit and shared a look at the Mornine humanoid.", href: "/partnerships/aimoga", link: "Read about the partnership" },
  { label: "Campus · 2026", title: "Ace-Acad at the NiMechE Business Summit", body: "The team introduced Ace-Acad at the NiMechE Business Summit 3.0 at Ahmadu Bello University. The unveiling put the study app in front of the engineering students it was designed to serve.", href: "https://www.linkedin.com/posts/ace-acad_building-beyond-the-degree-unveiling-ace-acad-activity-7495232238297616384-nnVf", link: "Read the team’s announcement" },
  { label: "Education · Class of 2026", title: "Ibrahim Abdulwahab joins the Millennium Fellowship", body: "WSTAR’s founder joined the Ahmadu Bello University cohort with Ace-Acad as his Fellowship project, focusing on access to study resources for undergraduates.", href: "https://www.linkedin.com/posts/ibrahim-abdulwahab-24b277246_millenniumfellowship-millenniumfellow-activity-7495061205577875456-M7Jp", link: "Read Ibrahim’s announcement" },
  { label: "Recognition · 2025", title: "The idea behind Ace-Opportunity takes first place", body: "The original Ace-Opportunity Agent concept won first place at the RAIN/Meta AI Developer Academy Ideathon. The project grew into a web app for finding opportunities and preparing applications.", href: productLinks.aceOpportunity, link: "Explore Ace-Opportunity" },
  { label: "Engineering · 2025", title: "Team EcoSprinkle places fourth at Project Genius", body: "The student engineering project that became PlantIQ competed under its original name, EcoSprinkle. The team is now working through design and simulation for a soil-responsive watering device.", href: "/products/plantiq", link: "Explore PlantIQ" },
];

const speakers = [
  ["Muazu Fareedah Sani", "fareedah"], ["Ibrahim Aminu Abubakar", "ibrahim"],
  ["Moses Mshelia Gaskiya", "moses"], ["Morgan Ufuoma", "morgan"],
];

export default async function NewsroomPage() {
  const publications = await getPublishedAnnouncements();
  return (
    <div className={s.page}>
      <header><p className={s.eyebrow}>WSTAR Technologies</p><h1>Newsroom</h1><p className={s.lead}>Product releases, campus collaborations and milestones from our teams in Zaria.</p></header>
      <section className={s.story}>
        <div><p className={s.eyebrow}>Webinar · December 2026</p><h2>Four ABU speakers share how they study.</h2><p>Ace-Acad is bringing together speakers from Law, Civil Engineering, Soil Science and Mechatronics for <em>How ABU’s Best Students Study</em>. ABUInsight and ABU Kings &amp; Queens TV are the official media partners for the free webinar.</p><p><strong>12 December 2026 · 4:00–5:30 p.m. WAT</strong></p><Link className={s.link} href="/events/ace-acad-study-webinar">Meet the speakers and see the programme</Link></div>
        <div className={s.portraits}>{speakers.map(([name, photo]) => <figure key={photo}><Image src={"/images/ace-acad-webinar/" + photo + ".webp"} alt="" width={320} height={240} sizes="(max-width:760px) 42vw, 20vw" /><figcaption>{name}</figcaption></figure>)}</div>
      </section>
      <section className={s.section}><h2>Company milestones</h2><div>{milestones.map(item => <article className={s.entry} key={item.title}><p className={s.eyebrow}>{item.label}</p><h3>{item.title}</h3><p>{item.body}</p><Link className={s.link} href={item.href}>{item.link}</Link>{item.second && <> · <a className={s.link} href={item.second}>Open web app</a></>}</article>)}</div></section>
      {publications.length > 0 && <section className={s.section}><h2>Publications and statements</h2><div>{publications.map(item => (
        <article key={item._id} className={s.entry}>
          <p className={s.eyebrow}>{item.category?.replaceAll("-", " ")} · <time dateTime={item.publishedAt}>{new Date(item.publishedAt).toLocaleDateString("en-GB", {day:"numeric", month:"long", year:"numeric", timeZone:"UTC"})}</time></p>
          <h3>{item.title}</h3>{item.excerpt && <p>{item.excerpt}</p>}
          <p>{item.author || "WSTAR Technologies"}</p>
          {item.pdfUrl && <a className={s.link} href={item.pdfUrl}>Read PDF{item.pdfSize ? " (" + Math.max(1, Math.round(item.pdfSize / 1024)) + " KB)" : ""}</a>}
        </article>
      ))}</div></section>}
    </div>
  );
}
