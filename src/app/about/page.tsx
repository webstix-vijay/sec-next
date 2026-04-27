"use client";
import React from 'react';


export default function Page() {
  return (
    <main className="flex-grow pt-20">
      <header className="bg-gradient-to-br from-slate-900 to-blue-900 pt-20 pb-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">About Us</h1>
            <div className="w-16 h-1 bg-slate-400 mx-auto rounded-full"></div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 w-full mb-24 relative -mt-20 z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-16 border border-slate-100">
            
    <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
            <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-2 block">Our Origin Story</span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-slate-900 leading-tight">Grounded in the Coulee Region.</h2>
            <div className="text-lg text-slate-600 space-y-4">
                <p>Screaming Eagle Curbing, formally known as Custom Curbing and Concrete, was founded in the Spring of 2019 and we have not looked back. We strive on improving as a business every year.</p>
                <p>Customer relations is of the upmost importance to me and the company. Every business owner knows word of mouth is the best advertising tool, and I will do everything in my power to make sure you love the product and have a good experience along the way!</p>
                <div className="mt-8 p-6 bg-blue-50 border-l-4 border-blue-600 italic rounded-r-xl text-slate-800">
                    "None of this would have been possible without the support of my loving wife who has been there every step of the way!"
                </div>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="h-64 rounded-3xl mt-12 overflow-hidden shadow-lg"><img src="/assets/standard_curb_detail_1777283992616.png" className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" alt="Standard Curb"/></div>
            <div className="h-80 rounded-3xl overflow-hidden shadow-lg"><img src="/assets/carved_custom_curb_1777284009817.png" className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" alt="Carved Curb"/></div>
        </div>
    </div>

        </div>
      </div>
    </main>
  );
}