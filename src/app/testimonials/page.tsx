"use client";
import React from 'react';


export default function Page() {
  return (
    <main className="flex-grow pt-20">
      <header className="bg-gradient-to-br from-slate-900 to-blue-900 pt-20 pb-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">Client Reviews</h1>
            <div className="w-16 h-1 bg-slate-400 mx-auto rounded-full"></div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 w-full mb-24 relative -mt-20 z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-16 border border-slate-100">
            
    <div className="text-center mb-16">
        <p className="text-xl text-slate-500 font-light italic max-w-2xl mx-auto">"Every business owner knows word of mouth is the best advertising tool. I will do everything in my power to make sure you love the product."</p>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-900 text-xl">ML</div>
                    <div><div className="font-bold text-slate-900">Mike L.</div><div className="text-sm text-slate-400">La Crosse, WI</div></div>
                </div>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed">"It completely transformed our front yard. Dealing directly with the owner meant there was absolutely no miscommunication. Clean lines, fast execution."</p>
        </div>
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-900 text-xl">SR</div>
                    <div><div className="font-bold text-slate-900">Sarah R.</div><div className="text-sm text-slate-400">Holmen, WI</div></div>
                </div>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed">"The carved curb looks exactly like real stone. I'm exhausted from weed whacking the garden bed edges every week, and this solved it completely."</p>
        </div>
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-900 text-xl">DK</div>
                    <div><div className="font-bold text-slate-900">Dave K.</div><div className="text-sm text-slate-400">Onalaska, WI</div></div>
                </div>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed">"Professional, hard-working, and honest. They did my retaining wall and followed up with custom curbing around the patio. True experts."</p>
        </div>
    </div>

        </div>
      </div>
    </main>
  );
}