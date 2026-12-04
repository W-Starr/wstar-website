import type { Metadata } from "next";
import Link from "next/link";
import GardenDemo from "@/components/product/garden/GardenDemo";
import PlantStudio from "@/components/product/PlantStudio";
import s from "../../editorial.module.css";

export const metadata: Metadata = { title:"PlantIQ | WSTAR engineering projects", description:"Try a simulated month of balcony care. Explore the self-refilling central unit, individual Smart Pot and PlantIQ companion app." };

export default function PlantIQPage() {
  return <article className={s.page}>
    <header><p className={s.eyebrow}>PlantIQ / Connected plant care</p><h1>Your garden, from your phone.</h1><p className={s.lead}>Leave for the day or explore a month away. Choose the plants on a balcony, watch the central unit water them, and follow the readings on the companion app. Switch to Smart Pot to care for one plant.</p></header>
    <GardenDemo/>
    <section className={s.section} id="features"><div><p className={s.eyebrow}>PlantIQ design archive</p><h2>Earlier exterior studies.</h2></div><p>These Pot, Core and Expander studies trace the form of the controls and enclosures. The garden illustration above shows the current direction for single-plant and balcony care.</p></section>
    <PlantStudio/>
    <section className={s.section} id="reserve"><h2>From EcoSprinkle to PlantIQ</h2><div><p>Team EcoSprinkle placed fourth in the 2025 Project Genius competition. The design continues under the PlantIQ name.</p><div className={s.actions}><Link className={s.link} href="/publications">Visit the newsroom</Link><Link className={s.link} href="/contact">Contact the team</Link></div></div></section>
  </article>;
}
