import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { socialLinks } from "@/lib/siteConfig";
import MarketingShell from "@/components/MarketingShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wstartech.ng"),
  title: "WSTAR — Enterprise AI, EdTech, AgriTech & CareerTech Engineering",
  description:
    "Explore WSTAR’s AI document review pilots, student study and career apps, and PlantIQ hardware design in Zaria, Nigeria.",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WSTAR TECHNOLOGIES LTD",
  alternateName: "WSTAR",
  url: "https://wstartech.ng",
  logo: "https://wstartech.ng/images/wstar-logo-light.png",
  description:
    "WSTAR builds AI workflow tools, study and career software, and connected hardware in Zaria, Nigeria.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Zaria",
    addressRegion: "Kaduna State",
    addressCountry: "NG",
  },
  sameAs: Object.values(socialLinks.wstar),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MarketingShell>{children}</MarketingShell>
      </body>
    </html>
  );
}
