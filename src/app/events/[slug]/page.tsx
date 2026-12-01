import { notFound } from "next/navigation";
import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import CTAButton from "@/components/CTAButton";
import { events, isEventSlug } from "@/lib/events";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(events).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isEventSlug(slug)) notFound();
  const event = events[slug];
  return { title: event.name + " | WSTAR Events", description: event.description };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  if (!isEventSlug(slug)) notFound();
  const event = events[slug];

  return (
    <>
      <HeroSection compact label={event.product.name + " webinar"} title={event.name} description={event.description}>
        {event.registration && <CTAButton href={event.registration} external>Register for the webinar</CTAButton>}
        <CTAButton href={event.product.href} variant="secondary">Explore {event.product.name}</CTAButton>
      </HeroSection>
      <section className="section section--dark" aria-labelledby="event-details">
        <div className="container">
          <div className="section-header">
            <h2 id="event-details">Event details</h2>
            <p><time dateTime={event.date}>{event.label}</time> · {event.time}</p>
            <p>{event.format}</p>
            {event.registration ? <p>Use the registration form for event updates and its privacy notice.</p> : <p>Registration details will be announced closer to the event.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
