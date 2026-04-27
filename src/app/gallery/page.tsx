"use client";
import React from 'react';


export default function Page() {
  return (
    <main className="flex-grow pt-20">
      <header className="bg-gradient-to-br from-slate-900 to-blue-900 pt-20 pb-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">Project Gallery</h1>
            <div className="w-16 h-1 bg-slate-400 mx-auto rounded-full"></div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 w-full mb-24 relative -mt-20 z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-16 border border-slate-100">
            
    <div className="text-center mb-16">
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">See the difference precision execution makes. High-resolution shots of our most requested style lines.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 group overflow-hidden rounded-3xl h-[400px] mb-4 relative shadow-md">
            <img src="/assets/hero_landscape_curbing_1777283975883.png" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Landscape" />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-slate-900/80 to-transparent">
                <p className="text-white font-bold text-xl">Full Front Yard Landscape</p>
                <p className="text-slate-300 text-sm">Curbing, Rock, and Planting Integration</p>
            </div>
        </div>
        <div className="group overflow-hidden rounded-3xl h-[400px] mb-4 relative shadow-md">
            <img src="/assets/standard_curb_detail_1777283992616.png" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Standard Curb" />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-slate-900/80 to-transparent">
                <p className="text-white font-bold text-xl">Standard Pour</p>
                <p className="text-slate-300 text-sm">Crisp edge separation</p>
            </div>
        </div>
        <div className="lg:col-span-3 group overflow-hidden rounded-3xl h-[500px] mb-4 relative shadow-md">
            <img src="/assets/carved_custom_curb_1777284009817.png" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Carved Custom" />
            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-slate-900/90 to-transparent">
                <p className="text-white font-bold text-3xl mb-1">Hand-Carved Stone Simulation</p>
                <p className="text-slate-300">The peak of high-end landscape borders, intricately shaped by the owner's hand.</p>
            </div>
        </div>
    </div>

        </div>
      </div>
    </main>
  );
}