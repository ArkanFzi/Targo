import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto pt-24 pb-12 relative z-10 w-full max-w-[1440px] mx-auto px-8 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-12">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2L2 10.5V21.5L16 30L30 21.5V10.5L16 2Z" fill="white"/>
              <path d="M16 6.5L6.5 12.25V20.25L16 26L25.5 20.25V12.25L16 6.5Z" fill="black"/>
              <path d="M16 11L11 14.25V18.25L16 21.5L21 18.25V14.25L16 11Z" fill="white"/>
            </svg>
            <span className="text-xl font-bold lowercase tracking-wider">targo</span>
          </div>
          <p className="text-sm text-white/50 leading-relaxed max-w-xs">
            Revolutionizing logistics with swift, simple, and high-end transport solutions across the globe.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Services</h4>
          <ul className="flex flex-col gap-2 text-sm text-white/50">
            <li><Link href="/" className="hover:text-targo-red transition-colors">Air Freight</Link></li>
            <li><Link href="/" className="hover:text-targo-red transition-colors">Ocean Cargo</Link></li>
            <li><Link href="/" className="hover:text-targo-red transition-colors">Ground Transport</Link></li>
            <li><Link href="/" className="hover:text-targo-red transition-colors">Warehousing</Link></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Company</h4>
          <ul className="flex flex-col gap-2 text-sm text-white/50">
            <li><Link href="/about" className="hover:text-targo-red transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-targo-red transition-colors">Contact</Link></li>
            <li><Link href="/" className="hover:text-targo-red transition-colors">Careers</Link></li>
            <li><Link href="/" className="hover:text-targo-red transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Newsletter</h4>
          <p className="text-sm text-white/50 mb-2">Subscribe to our latest logistics insights.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-white/5 border border-white/10 rounded-none px-4 py-2 text-sm focus:outline-none focus:border-targo-red w-full"
            />
            <button className="bg-white text-black text-xs font-bold uppercase px-4 py-2 hover:bg-targo-red hover:text-white transition-colors">Join</button>
          </div>
        </div>
      </div>
      
      <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-white/30 font-medium">
        <span>© 2026 Targo Logistics. All rights reserved.</span>
        <div className="flex gap-8">
          <Link href="/" className="hover:text-white transition-colors">Twitter</Link>
          <Link href="/" className="hover:text-white transition-colors">LinkedIn</Link>
          <Link href="/" className="hover:text-white transition-colors">Instagram</Link>
        </div>
      </div>
    </footer>
  );
}
