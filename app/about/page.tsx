import Link from "next/link";
import ScrollReveal from "../../components/ScrollReveal";
import { Quote, Award, HardHat, Calendar, ShieldCheck, Building2 } from "lucide-react";

export const metadata = {
  title: "About Us | Maheshwari Ind.",
  description: "Vision, leadership, site engineers, and company history of Maheshwari Ind.",
};

// 1. Company Vision Data
const companyVision = {
  quote:
    "To be the benchmark in industrial safety and mechanical engineering—delivering zero-compromise fire protection, thermal piping, and structural infrastructure that keeps industries running safely and efficiently.",
  subtext:
    "We envision a future where every industrial facility operates with certified fire safety, precision-engineered utility lines, and sustainable, long-lasting infrastructure.",
};

// 2. Board Members Data (Replace with actual names & details)
const boardMembers = [
  {
    name: "Mr.Himanshu Negi [Founder / Chairman]",
    role: "Chairman & Managing Director",
    experience: "10+ Years in Industrial Engineering",
    bio: "Spearheading corporate strategy, client partnerships, and industrial safety compliance across North India.",
  },
];

// 3. Top Management / Site Engineers Data (Replace with actual names & specialties)
const siteEngineers = [
  {
    name: "Er.Tej Singh Negi [Lead Engineer]",
    role: "Head Site Engineer — Fire & Hydrant Systems",
    specialty: "Fire Line Installation, Sprinkler Networks & Fire Alarm Integration",
    experience: "12+ Years On-Site Experience",
  },
];

// 4. Company Founding & Stats Data
const companyHistory = {
  foundingYear: "2022", // Update with your exact founding year
  headquarters: "Dehradun, Uttarakhand",
  description:
    "Founded in 2022, Maheshwar Ind. began with a clear mission: to provide pharma industries, automobile industries, aviation industres, shipping industries, institutional buildings, hospital buildings, warehouses, and commercial complexes with dependable pharma non ivr-boiler industrial cooling towers, industrial chimeny and chiller system , fire safety systems and heavy mechanical installations under one roof. Over the past decade and a half, we have grown from a specialized fire-line contractor into a full-scale industrial engineering and material supply partner.",
};

const stats = [
  { label: "Founded", value: "2022" }, // Match foundingYear above
  { label: "Projects Completed", value: "140+" },
  { label: "Industrial Clients", value: "1000+" },
  { label: "Safety Compliance", value: "100%" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 pt-28 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. COMPANY VISION SECTION */}
        <ScrollReveal>
          <div className="mb-24">
            <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase block mb-3">
              Our Vision
            </span>
            <div className="relative p-8 md:p-14 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900/80 to-zinc-950 border border-zinc-800/80 overflow-hidden">
              <Quote className="w-12 h-12 text-amber-400/20 mb-6" />
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-snug text-white max-w-4xl mb-6">
                &ldquo;{companyVision.quote}&rdquo;
              </h1>
              <p className="text-zinc-400 text-base md:text-lg font-light max-w-3xl leading-relaxed">
                {companyVision.subtext}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* 2. BOARD MEMBERS INTRODUCTION */}
        <ScrollReveal delay={0.1}>
          <div className="border-t border-zinc-900 pt-16 mb-24">
            <div className="max-w-2xl mb-12">
              <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase block mb-2">
                Leadership
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Board of Directors
              </h2>
              <p className="text-zinc-400 font-light">
                Guided by experienced industry leaders committed to quality engineering, workplace safety, and long-term client trust.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {boardMembers.map((member) => (
                <div
                  key={member.role}
                  className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-amber-400 mb-6">
                      <Award className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {member.name}
                    </h3>
                    <p className="text-amber-400 text-sm font-medium mb-4">
                      {member.role}
                    </p>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6">
                      {member.bio}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-zinc-800/60 text-xs text-zinc-500">
                    {member.experience}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* 3. TOP MANAGEMENT / SITE ENGINEERS */}
        <ScrollReveal delay={0.15}>
          <div className="border-t border-zinc-900 pt-16 mb-24">
            <div className="max-w-2xl mb-12">
              <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase block mb-2">
                Top Management & Execution
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Our Site Engineers
              </h2>
              <p className="text-zinc-400 font-light">
                Our on-ground engineering leadership ensures every pipeline, boiler line, chimney, and fire alarm system is executed with precision.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {siteEngineers.map((engineer) => (
                <div
                  key={engineer.role}
                  className="p-7 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-amber-400/30 transition-all flex items-start gap-5"
                >
                  <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-amber-400 shrink-0">
                    <HardHat className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {engineer.name}
                    </h3>
                    <p className="text-amber-400 text-sm font-medium mt-0.5 mb-2">
                      {engineer.role}
                    </p>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed mb-3">
                      <span className="text-zinc-300 font-normal">Core Expertise:</span>{" "}
                      {engineer.specialty}
                    </p>
                    <span className="inline-block text-xs text-zinc-500 bg-zinc-950 border border-zinc-800/80 px-3 py-1 rounded-full">
                      {engineer.experience}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* 4. ABOUT COMPANY & FOUNDING YEAR */}
        <ScrollReveal delay={0.2}>
          <div className="border-t border-zinc-900 pt-16 mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase block mb-2">
                  Our Story & Heritage
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                  About Maheshwar Ind.
                </h2>
                <p className="text-zinc-300 text-lg font-light leading-relaxed mb-6">
                  {companyHistory.description}
                </p>

                <div className="flex flex-wrap gap-6 pt-2">
                  <div className="flex items-center gap-3 text-sm text-zinc-400">
                    <Calendar className="w-5 h-5 text-amber-400" />
                    <span>
                      Established in <strong className="text-white">{companyHistory.foundingYear}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-zinc-400">
                    <Building2 className="w-5 h-5 text-amber-400" />
                    <span>
                      HQ: <strong className="text-white">{companyHistory.headquarters}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-zinc-400">
                    <ShieldCheck className="w-5 h-5 text-amber-400" />
                    <span>
                      Certified <strong className="text-white">ISO:9001:2015</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80"
                  >
                    <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-zinc-400 font-light">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.25}>
          <div className="p-8 md:p-12 rounded-2xl bg-zinc-900 border border-zinc-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Ready to work together?</h2>
              <p className="text-zinc-400 font-light">
                Get in touch with our engineering team to discuss your next project.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-amber-400 text-zinc-950 font-semibold hover:bg-amber-300 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </main>
  );
}