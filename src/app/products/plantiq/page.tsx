import type { Metadata } from "next";
import Link from "next/link";
import GardenDemo from "@/components/product/garden/GardenDemo";
import PlantStudio from "@/components/product/PlantStudio";
import hero from "./plantiq.module.css";
import s from "../../editorial.module.css";

export const metadata: Metadata = { title:"PlantIQ | WSTAR engineering projects", description:"Try a simulated month of balcony care. Explore the self-refilling central unit, individual Smart Pot and PlantIQ companion app." };

export default function PlantIQPage() {
  return <article className={s.page}>
    <header className={hero.cover}>
      <img className={hero.image} src="/images/plantiq/garden/balcony-setting.webp"
        srcSet="/images/plantiq/garden/balcony-setting-small.webp 864w, /images/plantiq/garden/balcony-setting.webp 1536w"
        sizes="(max-width: 650px) 100vw, (max-width: 1250px) 76vw, 940px"
        width={1536} height={1024} fetchPriority="high"
        alt="Concept illustration of the PlantIQ unit beside basil, mint and aloe on a sunlit balcony." />
      <div className={hero.copy}>
        <p className={hero.eyebrow}>PlantIQ · Design concept</p>
        <h1>Your garden, from your phone.</h1>
        <p className={hero.summary}>Care for one plant in the Smart Pot or a whole balcony from one self-refilling unit.</p>
        <a className={hero.explore} href="#models">Explore the garden <span aria-hidden="true">↓</span></a>
      </div>
    </header>
    <GardenDemo/>
    <section className={s.section} id="features"><div><p className={s.eyebrow}>PlantIQ design archive</p><h2>Earlier exterior studies.</h2></div><p>These Pot, Core and Expander studies trace the form of the controls and enclosures. The garden illustration above shows the current direction for single-plant and balcony care.</p></section>
    <PlantStudio/>
    <section className={s.section} id="reserve"><h2>From EcoSprinkle to PlantIQ</h2><div><p>Team EcoSprinkle placed fourth in the 2025 Project Genius competition. The design continues under the PlantIQ name.</p><div className={s.actions}><Link className={s.link} href="/publications">Visit the newsroom</Link><Link className={s.link} href="/contact">Contact the team</Link></div></div></section>
  </article>;
}
