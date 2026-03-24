"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="flex w-full items-center justify-between mb-24 relative z-50">
      <Link href="/" className="flex items-center gap-3">
        {/* SVG Logo (Abstract Symbol) */}
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 2L2 10.5V21.5L16 30L30 21.5V10.5L16 2Z" fill="white"/>
          <path d="M16 6.5L6.5 12.25V20.25L16 26L25.5 20.25V12.25L16 6.5Z" fill="black"/>
          <path d="M16 11L11 14.25V18.25L16 21.5L21 18.25V14.25L16 11Z" fill="white"/>
        </svg>
        <span className="text-2xl font-bold lowercase tracking-wider">targo</span>
      </Link>

      <nav className="hidden md:flex items-center gap-10 text-sm font-medium">
        <Link 
          href="/" 
          className={`transition-colors hover:text-targo-red ${pathname === "/" ? "text-targo-red" : "text-white"}`}
        >
          Home
        </Link>
        <Link 
          href="/about" 
          className={`transition-colors hover:text-targo-red ${pathname === "/about" ? "text-targo-red" : "text-white"}`}
        >
          About
        </Link>
        <Link 
          href="/contact" 
          className={`transition-colors hover:text-targo-red ${pathname === "/contact" ? "text-targo-red" : "text-white"}`}
        >
          Contact Us
        </Link>
      </nav>

      <Link
        href="/contact"
        className="bg-targo-red text-white text-sm font-bold uppercase py-2.5 px-6 transition-transform hover:scale-105 active:scale-95"
        style={{ clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)" }}
      >
        Contact Us
      </Link>
    </header>
  );
}
