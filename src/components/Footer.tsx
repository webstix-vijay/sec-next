import Link from "next/link";
import { Layers, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white border-t border-white/10 py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Layers className="text-blue-500 w-8 h-8" />
            <span className="font-bold text-xl tracking-wider">SCREAMING EAGLE</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-400">
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <div className="flex gap-4">
            <a href="https://facebook.com/lacrossecustomcurbing" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-slate-500 font-light">
          &copy; 2026 Screaming Eagle Curbing. All boundaries clearly defined.
        </div>
      </div>
    </footer>
  );
}