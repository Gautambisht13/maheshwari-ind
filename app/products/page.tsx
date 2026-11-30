"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../components/ScrollReveal";

interface Product {
  id: number;
  name: string;
  category: "Fire Safety" | "Industrial Equipment" | "Automation & Control";
  shortDesc: string;
  fullDesc: string;
  image: string;
  specs: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: "Industrial Fire Hydrant & Sprinkler System",
    category: "Fire Safety",
    shortDesc: "High-pressure fire suppression network engineered for warehouses and factories.",
    fullDesc:
      "Complete turnkey hydrant and automatic sprinkler installation compliant with NBC and NFPA standards. Built with corrosion-resistant piping and automated pressure-boosting pumps.",
    image: "/img1.jpg",
    specs: [
      "Working Pressure: Up to 16 Bar",
      "ISI & UL Listed Valves and Nozzles",
      "Automatic Jockey & Diesel Pump Integration",
    ],
  },
  {
    id: 2,
    name: "Addressable Fire Alarm & Smoke Detection Panel",
    category: "Fire Safety",
    shortDesc: "Multi-zone intelligent fire detection with instant pinpoint alert diagnostics.",
    fullDesc:
      "Microprocessor-based addressable fire alarm control panel capable of monitoring hundreds of optical smoke, heat, and gas detectors with real-time fault isolation.",
    image: "/img2.jpg",
    specs: [
      "Supports up to 250 addressable devices per loop",
      "72-hour battery backup with auto-charging",
      "LCD backlit event log & mobile alert relay",
    ],
  },
  {
    id: 3,
    name: "Heavy-Duty Precision CNC & Assembly Units",
    category: "Industrial Equipment",
    shortDesc: "High-tolerance industrial machinery built for continuous 24/7 production.",
    fullDesc:
      "Engineered for high-throughput manufacturing lines, delivering consistent accuracy, reduced vibration, and low maintenance downtime.",
    image: "/img3.jpg",
    specs: [
      "Hardened alloy steel frame construction",
      "Energy-efficient IE4 motor drive",
      "Integrated emergency stop & safety interlocks",
    ],
  },
  {
    id: 4,
    name: "Clean Agent Gas Suppression System (FM-200 / Novec)",
    category: "Fire Safety",
    shortDesc: "Residue-free rapid fire extinguishing for server rooms and electrical panels.",
    fullDesc:
      "Designed to protect critical electronics, data centers, and control rooms by extinguishing fires within 10 seconds without damaging sensitive hardware.",
    image: "/img4.jpg",
    specs: [
      "Discharge time under 10 seconds",
      "Zero ozone depletion & safe for occupied spaces",
      "Automated solenoid & manual release actuators",
    ],
  },
  {
    id: 5,
    name: "PLC & SCADA Industrial Control Panels",
    category: "Automation & Control",
    shortDesc: "Custom-built electrical and PLC automation panels for smart plant operations.",
    fullDesc:
      "Fully wired and tested control panels offering real-time telemetry, remote monitoring, and automated fault protection for industrial workflows.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
    specs: [
      "IP65 dust and moisture protected enclosure",
      "Siemens / Allen-Bradley PLC compatibility",
      "Built-in surge & short-circuit protection",
    ],
  },
  {
    id: 6,
    name: "Smart Factory Telemetry & Monitoring Suite",
    category: "Automation & Control",
    shortDesc: "Real-time IoT dashboard tracking equipment health, energy load, and safety.",
    fullDesc:
      "Centralized industrial monitoring software connecting floor sensors and safety alarms into a single live analytics interface.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    specs: [
      "Live sensor & alarm status visualization",
      "Automated predictive maintenance alerts",
      "Exportable compliance & audit reports",
    ],
  },
];

const categories = ["All", "Fire Safety", "Industrial Equipment", "Automation & Control"] as const;

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 pt-28 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Header */}
        <ScrollReveal>
          <div className="max-w-3xl mb-12">
            <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase block mb-3">
              Our Catalog
            </span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Industrial &amp; Fire Safety Products
            </h1>
            <p className="text-zinc-400 text-lg font-light leading-relaxed">
              Explore our range of certified fire suppression systems, precision machinery, and
              smart automation hardware engineered for maximum reliability.
            </p>
          </div>
        </ScrollReveal>

        {/* Animated Category Filter Tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-amber-400 text-zinc-950 shadow-lg shadow-amber-400/20 scale-105"
                      : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 0.08}>
              <div className="group flex flex-col justify-between h-full rounded-2xl bg-zinc-900/80 border border-zinc-800/80 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-400/5">
                
                <div>
                  {/* Product Image with Smooth Hover Zoom */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-950/80 backdrop-blur-md text-amber-400 border border-zinc-800">
                      {product.category}
                    </span>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">
                      {product.name}
                    </h2>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed">
                      {product.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Know More Button */}
                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={() => setActiveProduct(product)}
                    className="w-full py-3 px-4 rounded-xl bg-zinc-800/80 hover:bg-amber-400 text-zinc-100 hover:text-zinc-950 font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
                  >
                    <span>Know More</span>
                    <span className="transform transition-transform duration-300 group-hover/btn:translate-x-1">
                      →
                    </span>
                  </button>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Animated "Know More" Product Details Modal */}
      {activeProduct && (
        <div
          onClick={() => setActiveProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden shadow-2xl transform transition-all duration-300 scale-100"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveProduct(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-zinc-950/80 text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* Modal Banner Image */}
            <div className="relative h-64 w-full bg-zinc-950">
              <Image
                src={activeProduct.image}
                alt={activeProduct.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/30 to-transparent" />
              <span className="absolute bottom-4 left-6 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400 text-zinc-950">
                {activeProduct.category}
              </span>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-white mb-3">
                {activeProduct.name}
              </h3>
              <p className="text-zinc-300 font-light leading-relaxed mb-6">
                {activeProduct.fullDesc}
              </p>

              <div className="mb-8">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                  Key Specifications
                </h4>
                <ul className="space-y-2">
                  {activeProduct.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2.5 text-sm text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/Contact"
                  className="flex-1 py-3 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-sm text-center transition-colors"
                >
                  Request a Quote
                </Link>
                <button
                  onClick={() => setActiveProduct(null)}
                  className="py-3 px-6 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-medium text-sm transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}