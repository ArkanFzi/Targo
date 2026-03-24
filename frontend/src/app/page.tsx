import { Phone, ChevronRight, Globe, Shield, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="relative flex-1 w-full overflow-hidden bg-black font-sans text-white">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover z-0"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260227_042027_c4b2f2ea-1c7c-4d6e-9e3d-81a78063703f.mp4"
            type="video/mp4"
          />
        </video>

        {/* Main Content Container */}
        <div className="relative z-10 flex min-h-screen flex-col p-8 md:p-16 w-full max-w-[1440px] mx-auto overflow-hidden">
          
          <Header />

          {/* Main Hero Section */}
          <div className="flex-1 flex flex-col justify-start relative">
            <div className="max-w-3xl mb-12">
              <h1 className="text-[42px] md:text-[64px] font-bold uppercase leading-[1.1] tracking-[-0.04em] mb-8">
                Swift and Simple Transport
              </h1>
              
              <button
                className="bg-targo-red text-white text-base md:text-lg font-bold uppercase py-4 px-10 transition-transform hover:scale-105 active:scale-95"
                style={{ clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)" }}
              >
                Get Started
              </button>
            </div>

            {/* Live Tracking Mockup - Floating Glass Card */}
            <div className="hidden lg:block absolute top-[10%] right-0 w-80 p-6 backdrop-blur-3xl bg-white/5 border border-white/10 rounded-[2rem] shadow-2xl animate-pulse-slow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-targo-red">Live Tracking</span>
                <span className="flex h-2 w-2 rounded-full bg-targo-red animate-ping"></span>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                    <div className="w-0.5 h-8 border-l border-dashed border-white/30"></div>
                    <div className="w-3 h-3 rounded-full border border-white/50"></div>
                  </div>
                  <div className="space-y-4 pt-0.5">
                    <div>
                      <p className="text-[10px] text-white/40 uppercase">Origin</p>
                      <p className="text-sm font-bold">Shanghai, CN</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase">Destination</p>
                      <p className="text-sm font-bold">New York, USA</p>
                    </div>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <p className="text-[10px] text-targo-red font-bold uppercase mb-1">Status</p>
                  <p className="text-xs italic text-white/70">"Departed from International Hub"</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Left Widget - Liquid Glass Effect */}
          <div className="mt-auto mb-12">
            <div className="inline-flex flex-col gap-4 p-6 w-full max-w-sm rounded-[1.5rem] relative overflow-hidden"
                 style={{
                   backdropFilter: "blur(40px) saturate(180%)",
                   WebkitBackdropFilter: "blur(40px) saturate(180%)",
                   backgroundColor: "rgba(255, 255, 255, 0.03)",
                   border: "1px solid rgba(255, 255, 255, 0.12)",
                   boxShadow: "inset 0 0 20px rgba(255, 255, 255, 0.05)",
                 }}>
              
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 pointer-events-none"></div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">Book a Free Consultation</h3>
                <p className="text-sm text-white/70 mb-6">Discuss your logistics needs with our core expert team today.</p>
                
                <button
                  className="group flex items-center justify-between w-full bg-white text-black font-bold uppercase py-3 px-5 transition-transform hover:scale-[1.02] active:scale-95"
                  style={{ clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)" }}
                >
                  <span>Book a Call</span>
                  <span className="bg-black/10 p-1.5 rounded-full group-hover:bg-targo-red group-hover:text-white transition-colors duration-300">
                    <Phone size={18} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Service Marquee - Large Scrolling Text */}
        <div className="relative py-12 border-y border-white/5 bg-white/[0.02] overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee">
            {[1, 2].map((_, idx) => (
              <div key={idx} className="flex gap-12 items-center px-6">
                <span className="text-6xl md:text-8xl font-black uppercase text-white tracking-tighter">Air Freight</span>
                <span className="text-6xl md:text-8xl font-black uppercase text-outline tracking-tighter">Ocean Cargo</span>
                <span className="text-6xl md:text-8xl font-black uppercase text-white tracking-tighter">Ground Transport</span>
                <span className="text-6xl md:text-8xl font-black uppercase text-outline tracking-tighter">Warehousing</span>
                <span className="text-6xl md:text-8xl font-black uppercase text-targo-red tracking-tighter">Global Logistics</span>
              </div>
            ))}
          </div>
        </div>

        {/* Global Stats Section */}
        <section className="py-24 px-8 md:px-16 w-full max-w-[1440px] mx-auto overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <Globe className="text-targo-red mb-2" size={32} />
              <h4 className="text-5xl font-black uppercase tracking-tighter">150+</h4>
              <p className="text-white/40 font-bold uppercase tracking-widest text-xs">Countries Covered</p>
              <p className="text-sm text-white/60 leading-relaxed">Scaling your business globally with seamless border transitions and local regulatory expertise.</p>
            </div>
            <div className="flex flex-col gap-4">
              <Shield className="text-targo-red mb-2" size={32} />
              <h4 className="text-5xl font-black uppercase tracking-tighter">99.9%</h4>
              <p className="text-white/40 font-bold uppercase tracking-widest text-xs">Safety Record</p>
              <p className="text-sm text-white/60 leading-relaxed">Providing ultimate peace of mind with military-grade asset security and comprehensive insurance.</p>
            </div>
            <div className="flex flex-col gap-4">
              <Zap className="text-targo-red mb-2" size={32} />
              <h4 className="text-5xl font-black uppercase tracking-tighter">24Hrs</h4>
              <p className="text-white/40 font-bold uppercase tracking-widest text-xs">Average Clearing</p>
              <p className="text-sm text-white/60 leading-relaxed">Rapid customs clearance and last-mile optimization to ensure your cargo never stops moving.</p>
            </div>
          </div>
        </section>

        {/* Partner Logo Wall */}
        <section className="pb-32 px-8 md:px-16 w-full max-w-[1440px] mx-auto border-t border-white/5 pt-20">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-white/20 mb-12">Trusted by Global Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {["AEROFLOW", "SHIPWAVE", "GLOBEX", "VELOCITY", "ECHO"].map((brand) => (
              <span key={brand} className="text-2xl md:text-3xl font-black italic tracking-tighter hover:text-outline transition-all cursor-default">{brand}</span>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
