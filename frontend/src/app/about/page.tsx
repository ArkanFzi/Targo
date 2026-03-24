import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Leaf, Award, Target, Users, Shield } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="relative flex-1 w-full overflow-hidden bg-black font-sans text-white">
        {/* Subtle Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover z-0 opacity-40 grayscale"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260227_042027_c4b2f2ea-1c7c-4d6e-9e3d-81a78063703f.mp4"
            type="video/mp4"
          />
        </video>

        <div className="relative z-10 flex flex-col p-8 md:p-16 w-full max-w-[1440px] mx-auto">
          <Header />

          {/* About Hero */}
          <section className="mt-12 mb-24">
            <h1 className="text-[42px] md:text-[80px] font-bold uppercase leading-[0.9] tracking-[-0.05em] mb-8 max-w-4xl">
              Who We Are
            </h1>
            <p className="text-lg md:text-2xl text-white/70 max-w-2xl font-light leading-relaxed">
              Targo is a global logistics leader dedicated to simplifying the complex world of transport through innovation, speed, and premium service.
            </p>
          </section>

          {/* Mission Section with Glass Card */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-center">
            <div className="p-10 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-3xl relative overflow-hidden h-full flex flex-col justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
              <h2 className="text-2xl font-bold uppercase tracking-widest text-targo-red mb-6 relative z-10">Our Mission</h2>
              <p className="text-white/80 leading-relaxed text-lg relative z-10">
                To provide a seamless, high-end logistics experience that empowers businesses to move their products across the globe with zero friction and absolute reliability.
              </p>
            </div>
            <div className="flex flex-col gap-8">
              <div className="space-y-4">
                <h3 className="text-4xl font-bold uppercase tracking-tighter">Global Reach.</h3>
                <h3 className="text-4xl font-bold uppercase tracking-tighter text-white/30">Local Expertise.</h3>
                <h3 className="text-4xl font-bold uppercase tracking-tighter text-targo-red">Swift Results.</h3>
              </div>
              <p className="text-white/60">
                With a network spanning over 150 countries, we combine global infrastructure with deep local knowledge to deliver your cargo faster than anyone else.
              </p>
            </div>
          </section>

          {/* Our Journey - Vertical Timeline */}
          <section className="mb-32">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-16 text-center">Our Journey</h2>
            <div className="max-w-4xl mx-auto relative px-4">
              <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-white/10"></div>
              
              {[
                { year: "2018", title: "The Foundation", desc: "Targo was born in a small hub in Singapore with a vision to automate freight." },
                { year: "2020", title: "Global Expansion", desc: "Scaled operations to 50+ countries during the peak of global demand." },
                { year: "2022", title: "Tech Breakthrough", desc: "Launched our AI-driven route optimization engine, TargoFlow." },
                { year: "2026", title: "Premium Pioneer", desc: "The new standard in high-end, boutique logistics and transport." },
              ].map((milestone, idx) => (
                <div key={idx} className={`relative flex items-center justify-between mb-20 ${idx % 2 === 0 ? "flex-row-reverse" : "flex-row"}`}>
                  <div className="w-[45%]">
                    <div className="p-6 border border-white/5 bg-white/[0.02] backdrop-blur-sm" style={{ clipPath: "polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px)" }}>
                      <span className="text-targo-red font-black text-2xl mb-2 block">{milestone.year}</span>
                      <h4 className="text-lg font-bold mb-2 uppercase">{milestone.title}</h4>
                      <p className="text-sm text-white/50">{milestone.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-targo-red border-4 border-black z-10 shadow-[0_0_15px_rgba(238,63,44,0.5)]"></div>
                  <div className="w-[45%]"></div>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership Team Grid */}
          <section className="mb-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-4">Leadership Team</h2>
                <h3 className="text-4xl font-bold uppercase tracking-tighter">The Minds Behind</h3>
              </div>
              <p className="text-white/40 text-sm max-w-xs md:text-right font-medium">Combining decades of experience in supply chain, tech, and aviation.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Julian Vance", role: "CEO & Founder", init: "JV" },
                { name: "Elena Rossi", role: "Chief Logistics Officer", init: "ER" },
                { name: "Marcus Chen", role: "CTO", init: "MC" },
                { name: "Sarah Jenkins", role: "Head of Operations", init: "SJ" }
              ].map((member, idx) => (
                <div key={idx} className="group relative">
                  <div className="aspect-[3/4] bg-white/[0.03] border border-white/10 transition-all duration-500 overflow-hidden flex items-center justify-center text-6xl font-black text-white/10 group-hover:text-targo-red/40 group-hover:bg-white/[0.08]"
                       style={{ clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)" }}>
                    {member.init}
                    {/* Mock Image Overlay */}
                    <div className="absolute inset-0 flex items-end p-6 bg-gradient-to-t from-black to-transparent opacity-100">
                      <div>
                        <p className="text-lg font-bold uppercase group-hover:text-targo-red transition-colors">{member.name}</p>
                        <p className="text-[10px] font-medium uppercase tracking-widest text-white/40">{member.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Sustainability Commitment */}
          <section className="mb-24 py-16 px-8 md:px-12 backdrop-blur-3xl bg-targo-red/[0.03] border border-targo-red/10 rounded-[2.5rem] relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-targo-red/10 rounded-full blur-[100px]"></div>
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
              <div className="md:col-span-2">
                <div className="flex items-center gap-3 text-targo-red mb-6">
                  <Leaf size={24} />
                  <span className="text-sm font-bold uppercase tracking-[0.3em]">Eco-Logistics 2030</span>
                </div>
                <h2 className="text-[32px] md:text-[54px] font-bold uppercase leading-tight tracking-tighter mb-8">
                  Commitment to a <span className="text-targo-red">Carbon Neutral</span> Future.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><div className="w-1.5 h-1.5 bg-targo-red"></div>Electric Fleet</h4>
                    <p className="text-sm text-white/50">Transitioning 100% of our last-mile delivery vehicles to electric by 2028.</p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2"><div className="w-1.5 h-1.5 bg-targo-red"></div>Green Warehousing</h4>
                    <p className="text-sm text-white/50">Solar-powered storage hubs reduce our operational footprint by over 60%.</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-12 border border-white/10 bg-white/5 rounded-full aspect-square text-center">
                <span className="text-5xl font-black text-targo-red mb-2">0%</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 leading-tight">Net Emissions Goal</span>
              </div>
            </div>
          </section>

          {/* Core Values Minimalist Wall */}
          <section className="mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-12">Core Foundations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Integrity", icon: Shield, desc: "Unwavering commitment to honesty and transparency in every shipment." },
                { title: "Precision", icon: Target, desc: "Leveraging cutting-edge technology to redefine logistics efficiency." },
                { title: "Excellence", icon: Award, desc: "Setting the gold standard for premium transport and customer care." }
              ].map((value, idx) => (
                <div 
                  key={idx}
                  className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors group"
                  style={{ clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)" }}
                >
                  <value.icon className="text-targo-red mb-6" size={24} />
                  <h4 className="text-xl font-bold uppercase mb-4 group-hover:text-targo-red transition-colors">{value.title}</h4>
                  <p className="text-sm text-white/50 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
