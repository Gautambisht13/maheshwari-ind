import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.maheshwarindustries.com"),
  title: {
    default: "Maheshwar Industries | Fire Hydrant, Boiler & Industrial Piping",
    template: "%s | Maheshwar Industries",
  },
  description:
    "Turnkey fire hydrant lines, addressable fire alarm systems, Non-IBR boiler piping, cooling towers, chillers, and heavy structural steel fabrication in Dehradun & North India.",
  keywords: [
    "Maheshwar Industries",
    "Fire hydrant system installation Dehradun",
    "Fire fighting contractors Uttarakhand",
    "Addressable fire alarm installation",
    "Non-IBR boiler piping",
    "Cooling tower and chiller installation",
    "Industrial chimney fabrication",
    "Industrial piping contractors North India",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Maheshwar Industries | Fire Protection & Industrial Engineering",
    description:
      "End-to-end fire safety systems, thermal utility piping, HVAC chillers, and heavy structural steel fabrication.",
    url: "https://www.maheshwarindustries.com",
    siteName: "Maheshwar Industries",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Maheshwar Industries",
  url: "https://www.maheshwarindustries.com",
  description:
    "Turnkey industrial fire protection systems, Non-IBR boiler piping, cooling towers, chiller plants, and heavy structural steel fabrication.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dehradun",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  areaServed: [
    "Dehradun",
    "Haridwar",
    "SIDCUL",
    "Uttarakhand",
    "Himachal Pradesh",
    "Uttar Pradesh",
    "North India",
  ],
  knowsAbout: [
    "Fire Hydrant and Sprinkler Line Installation",
    "Addressable and Conventional Fire Alarm Systems",
    "Non-IBR Steam and Condensate Boiler Piping",
    "Cooling Towers and Chiller Plant Commissioning",
    "Self-Supporting Industrial Chimneys and Structural Fabrication",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-slate-900 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
