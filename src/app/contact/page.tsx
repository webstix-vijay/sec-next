"use client";
import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Page() {
  return (
    <main className="flex-grow pt-20">
      <header className="bg-gradient-to-br from-slate-900 to-blue-900 pt-20 pb-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">Contact Us</h1>
            <div className="w-16 h-1 bg-slate-400 mx-auto rounded-full"></div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 w-full mb-24 relative -mt-20 z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-16 border border-slate-100">
            
    <div className="grid lg:grid-cols-5 gap-16">
        <div className="lg:col-span-2 space-y-10">
            <div>
                <h2 className="text-3xl font-bold mb-4 text-slate-900">Let's Talk Projects.</h2>
                <p className="text-slate-500 font-light text-lg">Interested in a free, no-pressure estimate? Contact us and we will be in touch shortly to assist you.</p>
            </div>
            <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-800 p-3 rounded-xl shrink-0"><MapPin /></div>
                    <div><p className="font-bold text-slate-900">Operations Center</p><p className="text-slate-500 text-sm mt-1">Holmen, WI 54636<br/>Serving the La Crosse area</p></div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-800 p-3 rounded-xl shrink-0"><Phone /></div>
                    <div><p className="font-bold text-slate-900">Call or Text directly</p><p className="text-slate-500 text-sm mt-1">(715) 896-7448</p></div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-800 p-3 rounded-xl shrink-0"><Mail /></div>
                    <div><p className="font-bold text-slate-900">Email Support</p><p className="text-slate-500 text-sm mt-1">Screamingeaglecurbing@outlook.com</p></div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="bg-blue-50 text-blue-800 p-3 rounded-xl shrink-0"><Clock /></div>
                    <div><p className="font-bold text-slate-900">Operating Hours</p><p className="text-slate-500 text-sm mt-1">Mon – Sat: 7:00 A.M - 4:00 P.M</p></div>
                </div>
            </div>
        </div>

        <div className="lg:col-span-3">
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
                <h3 className="text-2xl font-bold text-slate-900 mb-8 relative z-10">Request Free Estimate</h3>
                <form className="space-y-6 relative z-10" onSubmit={(e) => { e.preventDefault(); alert('Form submitted! (Simulation)'); }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-900 mb-2">First Name</label>
                            <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-900 mb-2">Last Name</label>
                            <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-900 mb-2">Phone</label>
                            <input type="tel" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-900 mb-2">Email</label>
                            <input type="email" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-900 mb-2">Primary Service of Interest</label>
                        <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white">
                            <option>Concrete Curbing</option>
                            <option>Rock and Mulch</option>
                            <option>Hydro-Seed / Sod</option>
                            <option>Retaining Walls</option>
                            <option>Christmas Lights</option>
                        </select>
                    </div>
                    <button type="submit" className="w-full bg-slate-900 text-white rounded-xl py-4 font-bold hover:bg-blue-600 transition-colors shadow-lg mt-4 flex justify-center items-center gap-2">
                        Send Message <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </div>
    </div>

        </div>
      </div>
    </main>
  );
}