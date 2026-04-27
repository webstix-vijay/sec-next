"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Layers, Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Testimonials", path: "/testimonials" },
  ];

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 bg-white/90 backdrop-blur-md border-b border-black/5 ${scrolled ? 'shadow-md h-20' : isHome ? 'h-24' : 'h-20'}`}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/" className="font-bold text-xl md:text-2xl tracking-tighter flex items-center gap-2">
            <Layers className="text-blue-800" /> SCREAMING EAGLE
          </Link>
          <div className="hidden md:flex gap-8 items-center font-medium text-sm tracking-wide">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.path} className={`hover:text-blue-800 transition-colors ${pathname === link.path ? 'text-blue-800 font-bold border-b-2 border-blue-800 pb-1' : 'text-slate-700'}`}>
                {link.name}
              </Link>
            ))}
            <Link href="/contact" className="bg-blue-800 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 transition-all hover:shadow-lg flex items-center gap-2">
              Get Estimate <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <button className="md:hidden p-2 text-slate-800" onClick={() => setMobileOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-slate-900/95 backdrop-blur-xl flex flex-col justify-center items-center gap-8 text-white">
          <button className="absolute top-8 right-8 text-white p-2" onClick={() => setMobileOpen(false)}><X className="w-8 h-8" /></button>
          <Link href="/" className="text-2xl font-medium">Home</Link>
          {navLinks.map((link) => <Link key={link.name} href={link.path} className="text-2xl font-medium">{link.name}</Link>)}
          <Link href="/contact" className="bg-white text-slate-900 px-8 py-4 rounded-full text-xl font-bold mt-4">Free Estimate</Link>
        </div>
      )}
    </>
  );
}