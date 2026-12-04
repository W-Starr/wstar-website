import MediaExplorer from "@/components/product/MediaExplorer";
import type { Metadata } from "next";
import Link from "next/link";
import s from "../../editorial.module.css";

export const metadata: Metadata = {
  title: "AiMOGA Robotics in Nigeria | WSTAR Technologies",
  description: "Meet WSTAR, AiMOGA Robotics’ business-development partner in Nigeria. Discuss a showroom application, a Lagos demonstration or a supplier quotation.",
};

const showroomPost = "https://www.linkedin.com/posts/wstartech_wstartechnologies-aimoga-robotics-activity-7507008314061381632-5Try";
const enquiry = "/contact?topic=robotics#enquiry";

export default function AiMogaPartnershipPage() {
  return (
    <article className={s.page}>
      <header className={s.hero}>
        <div>
          <p className={s.eyebrow}>Partnerships / Robotics in Nigeria</p>
          <h1>WSTAR and AiMOGA Robotics</h1>
          <p className={s.lead}>WSTAR is a business-development partner for AiMOGA in Nigeria. We help businesses and institutions evaluate the robots, arrange a demonstration and take a specific requirement to the supplier.</p>
          <div className={s.actions}>
            <Link className={s.button} href={enquiry}>Discuss a robotics project</Link>
            <a className={s.link} href="#visit">Plan a showroom visit</a>
          </div>
        </div>
        <MediaExplorer photography label="Explore the AiMOGA robots" products={[
          {name:"Mornine",views:[
            {label:"Portrait",src:"/images/aimoga/mornine-portrait.webp",alt:"Mornine humanoid robot with a blue visor",caption:"Mornine is AiMOGA’s humanoid for visitor-facing interactions. Image courtesy of AiMOGA Robotics."},
            {label:"Visor detail",src:"/images/aimoga/mornine-portrait.webp",alt:"Close view of Mornine’s face and visor",focus:"51% 21%",caption:"Inspect the visor and head assembly in the supplier’s photograph."},
            {label:"Showroom",src:"/images/aimoga/mornine-showroom.webp",alt:"Mornine in a supplier showroom demonstration",caption:"A sales-assistant scenario from AiMOGA’s product material."}]},
          {name:"Argos",views:[
            {label:"Profile",src:"/images/aimoga/argos-portrait.webp",alt:"AiMOGA Argos quadruped seen from the side",caption:"Argos is AiMOGA’s four-legged robot. Image courtesy of AiMOGA Robotics."},
            {label:"Leg detail",src:"/images/aimoga/argos-portrait.webp",alt:"Closer view of the Argos articulated legs",focus:"48% 74%",caption:"Inspect the articulated legs beneath the body."},
            {label:"In motion",src:"/images/aimoga/argos-outdoors.webp",alt:"Supplier photograph of Argos outdoors",caption:"Argos outdoors in AiMOGA’s product material."}]},
        ]}/>
      </header>
      <section className={s.section}><div><p className={s.eyebrow}>Lagos / Showroom visit</p><h2>What we saw in person</h2></div><div><p>WSTAR’s team saw Argos demonstrated in Lagos. We also shared a look at Mornine, the humanoid designed for interactions such as welcoming visitors.</p><a className={s.link} href={showroomPost}>See WSTAR’s showroom visit on LinkedIn</a></div></section>
      <section className={s.section} id="visit">
        <div><p className={s.eyebrow}>For prospective buyers</p><h2>Bring a use case to the showroom.</h2></div>
        <div>
          <div className={s.entry}>
            <h3>Choose the interaction you want to see</h3>
            <p>For a dealership, that might be greeting a visitor and handing them over to a sales adviser. For an event team, it might be a short, staffed product introduction. Tell us the site, the audience and what would make the demonstration useful to you.</p>
          </div>
          <div className={s.entry}>
            <h3>Arrange a visit at Carloha in Lagos</h3>
            <p>WSTAR coordinates the visit by appointment. We agree the date, model and demonstration with you before you travel.</p>
          </div>
          <div className={s.entry}>
            <h3>Take a requirement to the supplier</h3>
            <p>If the demonstration fits, WSTAR can coordinate a supplier quotation. The quotation identifies the model, configuration, availability and delivery terms. Local installation, operator training and support can be scoped for the site.</p>
          </div>
          <div className={s.actions}><Link className={s.button} href={enquiry}>Ask about a visit or quotation</Link><a className={s.link} href="https://www.aimoga-robot.com/">AiMOGA’s product catalogue</a></div>
        </div>
      </section>
    </article>
  );
}
