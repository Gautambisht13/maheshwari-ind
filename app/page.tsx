import Navbar from "@/components/Navbar";
import ImageSlider from "@/components/ImageSlider";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WorkShowcase from "@/components/WorkShowcase";
import ClientMarquee from "@/components/ClientMarquee";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ImageSlider />
        <Hero />
        <Services />
        <WorkShowcase />
        <ClientMarquee />
      </main>
      <Footer />
    </div>
  );
}