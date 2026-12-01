export const events = {
  "ace-acad-study-webinar": {
    name: "How ABU’s Best Students Study",
    date: "2026-12-12",
    label: "Saturday, 12 December 2026",
    time: "4:00–5:30 p.m. WAT",
    description: "A free Ace-Acad webinar for Ahmadu Bello University undergraduates in every faculty. Hear how fellow students plan their study time, revise, and prepare for exams.",
    format: "Live on Google Meet",
    product: { name: "Ace-Acad", href: "/products/ace-acad" },
    registration: "https://forms.gle/JfS6jkhmsj4uuAVJ6",
  },
  "opportunity-nexus": {
    name: "Opportunity Nexus 2026",
    date: "2026-12-19",
    label: "Saturday, 19 December 2026",
    time: "Planned start at 3:00 p.m. WAT",
    description: "An Ace-Opportunity webinar for students, graduates, and job seekers. Explore practical ways to find opportunities and prepare for applications.",
    format: "Online event",
    product: { name: "Ace-Opportunity", href: "/products/ace-opportunity" },
    registration: null,
  },
} as const;

export type EventSlug = keyof typeof events;

export function isEventSlug(slug: string): slug is EventSlug {
  return Object.hasOwn(events, slug);
}
