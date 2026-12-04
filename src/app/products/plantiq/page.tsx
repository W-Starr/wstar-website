import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "../../editorial.module.css";

export const metadata: Metadata = { title: "PlantIQ | WSTAR engineering projects", description: "PlantIQ is a soil-responsive watering device in design and simulation." };

export default function PlantIQPage() {
  return <article className={s.page}>
    <header className={s.hero}><div><p className={s.eyebrow}>Engineering / Design and simulation</p><h1>PlantIQ</h1><p className={s.lead}>How much water does a plant need today? PlantIQ explores how a soil sensor and a small watering system could help households answer that question.</p><div className={s.actions}><a href="#features" className={s.link}>Inside the design</a></div></div>
    <figure className={s.sheet}><Image src="/images/plantiq-icon.png" alt="PlantIQ project artwork" width={220} height={220} style={{maxWidth:"100%",height:"auto",margin:"0 auto"}}/><figcaption className={s.caption}>PlantIQ · Hardware research at WSTAR</figcaption></figure></header>
    <section className={s.section} id="features"><h2>Designing for one plant first.</h2><div><p>The core design pairs a soil-moisture reading with a watering decision. The team is exploring reservoir capacity, power and how to control additional watering zones.</p><p>PlantIQ is in design and simulation. A physical prototype and field testing are later milestones.</p></div></section>
    <section className={s.section} id="reserve"><h2>From EcoSprinkle to PlantIQ</h2><div><p>Team EcoSprinkle placed fourth in the 2025 Project Genius competition. The design continues under the PlantIQ name.</p><div className={s.actions}><Link className={s.link} href="/publications">Visit the newsroom</Link><Link className={s.link} href="/contact">Contact the team</Link></div></div></section>
  </article>;
}
