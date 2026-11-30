import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import Image from "next/image";
import {
  Flame,
  BellRing,
  PackageCheck,
  Wind,
  Gauge,
  Snowflake,
  Factory,
  Warehouse,
  Droplets,
  RefreshCw,
  ArrowRight,
  LucideIcon,
} from "lucide-react";

interface ServiceItem {
  title: string;
  category: string;
  description: string;
  icon: LucideIcon;
  mediaType?: "image" | "video";
  mediaSrc?: string;
}

const companyServices: ServiceItem[] = [
  {
    title: "Fire Line Installation",
    category: "Fire Safety & Protection",
    description:
      "End-to-end design, fabrication, and installation of heavy-duty hydrant and sprinkler fire-fighting pipelines compliant with industrial safety norms.",
    icon: Flame,
    mediaType: "image",
    mediaSrc: "/img2.jpg",
  },
  {
    title: "Fire Alarm System Installation",
    category: "Fire Safety & Protection",
    description:
      "Complete setup of addressable and conventional fire detection panels, smoke/heat sensors, manual call points, and hooters for rapid emergency alerts.",
    icon: BellRing,
    mediaType: "image",
    mediaSrc: "/img2.jpg",
  },
  {
    title: "Supply of Fire Alarm & Fire Line Material",
    category: "Industrial Supply",
    description:
      "Bulk and project-based supply of certified MS/GI pipes, hydrant valves, hose reels, sprinklers, control panels, and detection devices.",
    icon: PackageCheck,
    mediaType: "image",
    mediaSrc: "/img3.jpg",
  },
  {
    title: "Refilling of Fire Extinguisher",
    category: "Fire Safety & Maintenance",
    description:
      "Authorized refilling, hydro-testing, pressure gauge calibration, and scheduled maintenance for ABC, CO2, Foam, and Clean Agent fire extinguishers.",
    icon: RefreshCw,
    mediaType: "image",
    mediaSrc: "/img4.jpg",
  },
  {
    title: "Installation of Cooling Tower",
    category: "Thermal & HVAC Systems",
    description:
      "Assembly, alignment, and piping integration of induced-draft and natural-draft industrial cooling towers for efficient heat rejection.",
    icon: Wind,
    mediaType: "video",
    mediaSrc: "/vid1.mp4",
  },
  {
    title: "Installation of Non-IBR Boiler Line",
    category: "Process Piping",
    description:
      "Precision steam and condensate pipeline fabrication, insulation, and pressure testing for Non-IBR steam boilers and thermal fluid heaters.",
    icon: Gauge,
    mediaType: "video",
    mediaSrc: "/vid2.mp4",
  },
  {
    title: "Installation of Chiller System",
    category: "Thermal & HVAC Systems",
    description:
      "Turnkey mechanical and chilled-water piping installation for air-cooled and water-cooled industrial process chillers.",
    icon: Snowflake,
    mediaType: "video",
    mediaSrc: "/vid3.mp4",
  },
  {
    title: "Installation of Industrial Chimney",
    category: "Structural & Exhaust",
    description:
      "Fabrication, structural foundation anchoring, and erection of self-supporting MS/SS industrial exhaust chimneys for boilers and DG sets.",
    icon: Factory,
    mediaType: "video",
    mediaSrc: "/vid5.mp4",
  },
  {
    title: "Installation of Industrial Tin Shed",
    category: "Civil & Structural",
    description:
      "Heavy structural steel truss fabrication and weather-resistant color-coated roofing sheet installation for factories and warehouses.",
    icon: Warehouse,
    mediaType: "video",
    mediaSrc: "/vid4.mp4",
  },
  {
    title: "Installation of Boiler Water Tank",
    category: "Process Utilities",
    description:
      "Fabrication, mounting, level-indicator fitting, and feed-water pipeline hookup for insulated boiler feed water and condensate recovery tanks.",
    icon: Droplets,
    mediaType: "image",
    mediaSrc: "/img1.jpg",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
        {/* Page Header */}
        <ScrollReveal>
          <div className="max-w-3xl mb-16">
            <span className="text-amber-400 text-xs font-semibold tracking-widest uppercase">
              Industrial &amp; Fire Safety Solutions
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mt-3 mb-6">
              Our Services
            </h1>
            <p className="text-zinc-400 text-lg font-light leading-relaxed">
              Maheshwari ind. delivers turnkey mechanical, structural, and fire-protection engineering—from certified material supply to precision on-site installation and maintenance.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyServices.map((service, index) => (
            <ScrollReveal key={service.title} delay={(index % 3) * 0.1}>
              <div className="group relative overflow-hidden p-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between h-full">
                
                {/* Background Media Layer */}
                {service.mediaType === "video" && service.mediaSrc ? (
                  <video
                    src={service.mediaSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                  />
                ) : service.mediaSrc ? (
                  <Image
                    src={service.mediaSrc}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover opacity-35 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                  />
                ) : null}

                {/* Dark Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/75 to-zinc-950/60" />

                {/* Foreground Content */}
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="p-3 rounded-xl bg-zinc-950/90 border border-zinc-800 text-amber-400 group-hover:border-amber-400/40 transition-colors">
                        <service.icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-medium text-zinc-300 bg-zinc-950/70 backdrop-blur-sm border border-zinc-800/80 px-3 py-1 rounded-full">
                        {service.category}
                      </span>
                    </div>

                    <h2 className="text-xl font-semibold text-zinc-100 mb-3 group-hover:text-white">
                      {service.title}
                    </h2>

                    <p className="text-sm text-zinc-300 font-light leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 group-hover:text-amber-400 transition-colors pt-4 border-t border-zinc-800/80"
                  >
                    Request Quote <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Call-to-Action Banner */}
        <ScrollReveal delay={0.2}>
          <div className="mt-20 p-8 md:p-12 rounded-3xl border border-zinc-800 bg-zinc-900/30 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                Need a custom plant installation or material quote?
              </h3>
              <p className="text-zinc-400 font-light">
                Contact our engineering team for site inspections, BOQ estimates, and turnkey execution.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 bg-zinc-100 text-zinc-950 px-6 py-3.5 rounded-full font-medium hover:bg-zinc-200 transition-all"
            >
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}