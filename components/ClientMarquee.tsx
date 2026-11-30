"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const clients = [
  { name: "Dixon Technologies", logo: "/clients/img5.jpg" },
  { name: "Sharon Bio-Medicine Ltd.", logo: "/clients/img6.jpg" },
  { name: "HAB Pharmaceuticals & Research Ltd.", logo: "/clients/img7.jpg" },
  { name: "Hema Labs", logo: "/clients/img12.png" },
  { name: "Oasis Laboratories Pvt Ltd", logo: "/clients/img13.jpg" },
  { name: "Rydburg Pharmaceuticals Ltd", logo: "/clients/img14.jpg" },
  { name: "EPACK Durable Ltd", logo: "/clients/img15.png" },
  { name: "Numero Uno Clothing Ltd", logo: "/clients/img16.jpg" },
  { name: "Balmer Lawrie", logo: "/clients/img9.jpg" },
  { name: "Coral Laboratories Limited", logo: "/clients/img8.jpg" },
  { name: "Hype", logo: "/clients/img10.png" },
  { name: "PNPL", logo: "/clients/img11.webp" },
  { name: "EAST AFRICAN", logo: "/clients/img17.jpeg" },
  { name: "beehive ayurveda medical college", logo: "/clients/img18.jpeg" },
  { name: "sushila institute of medical sciences", logo: "/clients/img19.jpeg" },
  { name: "Trunut", logo: "/clients/img20.jpeg" },
  { name: "KERON", logo: "/clients/img21.jpeg" },
  { name: "CU-V-KAR", logo: "/clients/img22.jpeg" },
];

export default function ClientMarquee() {
  const trackItems = [...clients, ...clients];

  return (
    <section className="py-20 border-t border-slate-200 bg-slate-50/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <ScrollReveal>
          <span className="text-red-600 text-xs font-bold tracking-widest uppercase block mb-2">
            Trusted By Industry Leaders
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Our Esteemed Clients
          </h2>
        </ScrollReveal>
      </div>

      {/* Marquee Wrapper with Left & Right Edge Fade Mask */}
      <div
        className="relative w-full overflow-hidden flex"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <motion.div
          className="flex items-center gap-6 shrink-0 pr-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 45,
          }}
        >
          {[...trackItems, ...trackItems].map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="group flex flex-col items-center justify-center w-60 h-32 px-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-red-300 hover:shadow-md transition-all duration-300 shrink-0"
            >
              <div className="relative w-44 h-16 bg-white rounded-xl overflow-hidden">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                  sizes="176px"
                />
              </div>
              <span className="text-xs text-slate-600 group-hover:text-slate-900 mt-3 truncate max-w-full font-medium transition-colors">
                {client.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}