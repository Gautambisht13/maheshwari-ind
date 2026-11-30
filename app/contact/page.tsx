import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Navbar />      
      <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-[85vh]">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Get in Touch</h1>
            <p className="text-zinc-400 font-light max-w-xl mx-auto">
              Ready to elevate your industrial and digital infrastructure? Reach out to our team to discuss your next project.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Information */}
          <ScrollReveal delay={0.1}>
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-amber-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium">Email Us</h3>
                  <p className="text-zinc-400 font-light mt-1">fireenderuk@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-amber-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium">Call Us</h3>
                  <p className="text-zinc-400 font-light mt-1">+91 7017389787</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium">Office</h3>
                  <p className="text-zinc-400 font-light mt-1">
                    F 53 Industrial Area, <br />
                    Dehradun, Uttarakhand, india- 248197
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal delay={0.2}>
            <form className="bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-8 space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-zinc-300">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-zinc-300">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                  placeholder="fireenderuk@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-zinc-300">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all resize-none"
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-zinc-100 text-zinc-950 font-medium py-3 rounded-lg hover:bg-zinc-200 transition-all"
              >
                Send Message
              </button>
            </form>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </>
  );
}