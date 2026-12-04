import type { Metadata } from "next";
import Link from "next/link";
import PlantStudio from "@/components/product/PlantStudio";
import s from "../../editorial.module.css";

export const metadata: Metadata = { title:"PlantIQ | WSTAR engineering projects", description:"Explore the PlantIQ Pot, Core and Expander in exterior illustrations. WSTAR is designing a soil-responsive watering system for container gardens." };

export default function PlantIQPage() {
  return <article className={s.page}>
    <header><p className={s.eyebrow}>PlantIQ / Hardware in development</p><h1>Watering starts in the soil.</h1><p className={s.lead}>A pot for the windowsill, a controller for a plant you already own, and an extension for a larger garden. Explore the three forms taking shape at WSTAR.</p></header>
    <PlantStudio/>
    <section className={s.section} id="features"><div><p className={s.eyebrow}>The first design question</p><h2>When does one plant need water?</h2></div><div><p>PlantIQ starts with a single container. A probe would read the soil, a controller would decide when to water, and a pump would deliver water from a reservoir. The first engineering milestone is to test that sequence on the bench.</p><p>These are interactive industrial-design concepts. Enclosure finishes, controls, power and the final multi-zone configuration are still under development.</p></div></section>
    <section className={s.section} id="reserve"><h2>From EcoSprinkle to PlantIQ</h2><div><p>Team EcoSprinkle placed fourth in the 2025 Project Genius competition. The design continues under the PlantIQ name.</p><div className={s.actions}><Link className={s.link} href="/publications">Visit the newsroom</Link><Link className={s.link} href="/contact">Contact the team</Link></div></div></section>
  </article>;
}
