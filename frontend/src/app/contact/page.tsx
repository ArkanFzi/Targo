"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send, Plus, Minus } from "lucide-react";

interface IconProps {
  size?: number | string;
  className?: string;
}

// Inline SVG Brand Icons for lucide-react compatibility
const TwitterIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: "How can I track my shipment?", a: "You can track your shipment in real-time through our portal or by using the live tracking widget on our homepage." },
    { q: "Do you handle international customs?", a: "Yes, our team of experts provides full-service customs brokerage and regulatory compliance across 150+ countries." },
    { q: "What is your typical delivery timeframe?", a: "Timeframes vary by mode. Air Freight typically takes 2-5 days, while Ocean Cargo ranges from 15-45 days depending on destination." },
    { q: "Can I get a custom logistics quote?", a: "Absolutely. Use the contact form below or book a free consultation to receive a tailored logistics solution for your business." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="relative flex-1 w-full overflow-hidden bg-black font-sans text-white">
        {/* Subtle Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover z-0 opacity-20 filter blur-xl scale-110"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260227_042027_c4b2f2ea-1c7c-4d6e-9e3d-81a78063703f.mp4"
            type="video/mp4"
          />
        </video>

        <div className="relative z-10 flex flex-col p-8 md:p-16 w-full max-w-[1440px] mx-auto">
          <Header />

          {/* Contact Header */}
          <section className="mt-12 mb-16">
            <h1 className="text-[42px] md:text-[80px] font-bold uppercase leading-[0.9] tracking-[-0.05em] mb-4">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-targo-red font-bold uppercase tracking-[0.2em]">
              Connect with our logistics experts.
            </p>
          </section>

          {/* Stylized SVG Map Section */}
          <section className="mb-32 relative">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-12 text-center">Global Presence</h2>
            <div className="w-full aspect-video bg-white/[0.02] border border-white/5 relative rounded-[2rem] overflow-hidden group">
              {/* Fake SVG Map Background */}
              <svg viewBox="0 0 1000 500" className="w-full h-full opacity-20 transition-opacity group-hover:opacity-40 duration-500">
                <path d="M150,100 Q400,50 850,100 T150,300 Q400,450 850,350" stroke="white" strokeWidth="1" fill="none" strokeDasharray="5,10" />
                <path d="M200,150 Q500,250 800,150" stroke="white" strokeWidth="0.5" fill="none" opacity="0.3" />
              </svg>

              {/* HQ Pulse Markers */}
              {[
                { top: "25%", left: "20%", city: "New York" },
                { top: "35%", left: "48%", city: "London" },
                { top: "55%", left: "75%", city: "Singapore" },
                { top: "65%", left: "85%", city: "Sydney" },
              ].map((hq, idx) => (
                <div key={idx} className="absolute group/pin" style={{ top: hq.top, left: hq.left }}>
                  <div className="relative">
                    <div className="absolute -inset-4 rounded-full bg-targo-red animate-ping opacity-40"></div>
                    <div className="w-4 h-4 rounded-full bg-targo-red border-4 border-black relative z-10"></div>
                  </div>
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap bg-black/80 backdrop-blur-md border border-targo-red/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                    {hq.city} HQ
                  </div>
                </div>
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
            {/* Contact Form */}
            <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 p-8 md:p-12 relative overflow-hidden h-fit"
                 style={{ clipPath: "polygon(30px 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%, 0 30px)" }}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
              
              <form className="relative z-10 flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-targo-red transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-targo-red transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Subject</label>
                  <input type="text" className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-targo-red transition-colors" placeholder="Inquiry about Air Freight" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Message</label>
                  <textarea rows={4} className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-targo-red transition-colors resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button 
                  type="button"
                  className="mt-4 bg-targo-red text-white py-4 px-10 font-bold uppercase flex items-center justify-center gap-3 self-start transition-transform hover:scale-105 active:scale-95 group"
                  style={{ clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)" }}
                >
                  <span>Send Message</span>
                  <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>

            {/* Contact Info & FAQ Section */}
            <div className="flex flex-col gap-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {[
                  { icon: Phone, title: "Call Us", value: "+1 (888) TARGO-LOG" },
                  { icon: Mail, title: "Email Us", value: "hello@targo.com" },
                ].map((info, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-6 p-6 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all group"
                    style={{ clipPath: "polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px)" }}
                  >
                    <div className="p-4 bg-white/5 group-hover:bg-targo-red transition-colors">
                      <info.icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-targo-red mb-1">{info.title}</h4>
                      <p className="text-lg font-bold uppercase">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Glass FAQ Accordion */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-6">Frequently Requested</h3>
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border border-white/5 bg-white/[0.01] overflow-hidden transition-all duration-300">
                    <button 
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.03] transition-colors"
                    >
                      <span className="text-sm font-bold uppercase tracking-tight">{faq.q}</span>
                      {openFaq === idx ? <Minus size={16} /> : <Plus size={16} />}
                    </button>
                    {openFaq === idx && (
                      <div className="p-6 pt-0 text-sm text-white/40 leading-relaxed border-t border-white/5 bg-white/[0.02]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Social Connectivity Section */}
          <section className="mb-24 flex flex-col items-center">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/20 mb-12">Connect With The Core</h3>
            <div className="flex gap-12">
              {[
                { icon: TwitterIcon, link: "#" },
                { icon: LinkedinIcon, link: "#" },
                { icon: InstagramIcon, link: "#" }
              ].map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.link}
                  className="p-4 border border-white/10 bg-white/[0.02] hover:bg-targo-red hover:border-targo-red transition-all duration-500 hover:-translate-y-2 group"
                  style={{ clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)" }}
                >
                  <social.icon size={24} className="text-white group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
