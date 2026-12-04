import Image from "next/image";
import Link from "next/link";
import GalaxyScene from "@/components/galaxy/GalaxyScene";
import { productLinks } from "@/lib/siteConfig";
import s from "./editorial.module.css";

export default function HomePage() {
  return (
    <div className={s.page}>
      <section className={`${s.hero} ${s.homeHero}`}>
        <div>
          <p className={s.eyebrow}>WSTAR Technologies · Zaria, Nigeria</p>
          <h1>Software for the work between documents.</h1>
          <p className={s.lead}>We help project and procurement teams compare revisions, catch order discrepancies and put the evidence in front of the person who can act on it.</p>
          <div className={s.actions}>
            <Link className={s.button} href="/ai-solutions">Explore AI Solutions <span aria-hidden>→</span></Link>
            <a className={s.link} href="#ecosystem">Meet our products</a>
          </div>
        </div>
        <GalaxyScene />
      </section>
      <section className={s.section} aria-label="Document review example">
        <div>
          <p className={s.eyebrow}>From the document review example</p>
          <h2>One finish changed. Two rooms affected.</h2>
        </div>
        <div>
          <div className={s.change}><del>CT-01</del><span aria-hidden>→</span><ins>V-04</ins></div>
          <p>The revised schedule specifies vinyl. The cost plan still allows for carpet tile. See what a reviewer can resolve and what needs a question.</p>
          <Link className={s.link} href="/ai-solutions/document-review">Read the worked example</Link>
        </div>
      </section>
      <section className={s.section} aria-labelledby="robotics-partnership">
        <div><p className={s.eyebrow}>Partnerships / Nigeria</p><h2 id="robotics-partnership">AiMOGA Robotics</h2></div>
        <div><p>As AiMOGA’s business-development partner in Nigeria, WSTAR connects buyers with the robotics team. We can arrange a showroom visit at Carloha in Lagos and help scope a supplier quotation.</p>
          <Link className={s.link} href="/partnerships/aimoga">Explore the partnership and demonstrations</Link>
        </div>
      </section>
      <section className={s.story} id="ecosystem">
        <div>
          <p className={s.eyebrow}>Our products / Education</p>
          <h2>Ace-Acad</h2>
          <p>For university students moving between lecture notes, revision and practice questions. Pick a course, open a study session and test what you remember.</p>
          <div className={s.actions}><a className={s.button} href={productLinks.aceAcadPlay}>Get it on Google Play</a><a className={s.link} href={productLinks.aceAcadWeb}>Open the web app</a></div>
          <div className={s.actions}><Link className={s.link} href="/products/ace-acad">Inside Ace-Acad</Link></div>
        </div>
        <figure>
          <div className={s.gallery}>
            <Image src="/images/ace-acad/home.webp" width={270} height={480} alt="Ace-Acad home with the next class and assignment" sizes="(max-width: 760px) 32vw, 15vw" />
            <Image src="/images/ace-acad/tutor.webp" width={270} height={480} alt="Ask Ace explaining a feedback-control question" sizes="(max-width: 760px) 32vw, 15vw" />
          </div>
          <figcaption className={s.caption}>Inside Ace-Acad · Home and Ask Ace</figcaption>
        </figure>
      </section>
      <section className={s.spread} aria-label="More WSTAR products">
        <article><Link className={s.productArt} href="/products/ace-opportunity" aria-label="Explore Ace-Opportunity"><Image src="/images/ace-opportunity/board.webp" alt="Ace-Opportunity search and category filters" width={740} height={624}/></Link><p className={s.eyebrow}>Careers</p><h2>Ace-Opportunity</h2><p>Find scholarships, internships and jobs, then work through your application and practise interview questions.</p><div className={s.actions}><a className={s.link} href={productLinks.aceOpportunity}>Open Ace-Opportunity</a><Link className={s.link} href="/products/ace-opportunity">Product details</Link></div></article>
        <article><Link className={s.productArt} href="/products/plantiq#models" aria-label="Try the PlantIQ garden"><Image src="/images/plantiq/garden/balcony-poster.webp" alt="PlantIQ balcony concept with a central watering unit and three plants" width={1100} height={688}/></Link><p className={s.eyebrow}>Agriculture / In development</p><h2>PlantIQ</h2><p>Explore how a self-refilling balcony unit or an individual Smart Pot could care for your plants. Follow the simulated garden from the companion app.</p><Link className={s.link} href="/products/plantiq">Try the garden demo</Link></article>
      </section>
      <section className={s.section}><h2>Inside WSTAR</h2><div><p>Ibrahim Abdulwahab founded WSTAR in Zaria. Meet the people behind our products and follow what the team is building.</p><div className={s.actions}><Link className={s.link} href="/about">Meet the team</Link><Link className={s.link} href="/publications">Read the newsroom</Link></div></div></section>
    </div>
  );
}
