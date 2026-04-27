"use client";
import React from 'react';
import { Layers, Mountain, Leaf, BrickWall, Lightbulb } from 'lucide-react';

export default function Page() {
  return (
    <main className="flex-grow pt-20">
      <header className="bg-gradient-to-br from-slate-900 to-blue-900 pt-20 pb-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">Our Services</h1>
            <div className="w-16 h-1 bg-slate-400 mx-auto rounded-full"></div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 w-full mb-24 relative -mt-20 z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-16 border border-slate-100">
            
    <div className="max-w-4xl mx-auto">
        <p className="text-xl text-slate-500 font-light text-center mb-16 leading-relaxed">
            From structural concrete borders to final mulch touches, we provide a complete holistic approach to finishing your landscape. Every single service is performed under direct owner supervision.
        </p>

        <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-8 items-start pb-12 border-b border-slate-100">
                <div className="shrink-0 w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm"><Layers className="text-blue-600 w-10 h-10" /></div>
                <div>
                    <h3 className="text-2xl font-bold mb-3 text-slate-900">Concrete Curbing</h3>
                    <p className="text-slate-600 leading-relaxed mb-4">With unlimited options to choose from, curbing serves as a great tool and border to separate your landscape and your lawn. Measuring 6" wide, 5" tall in the back, and 2.5" tall in the front, it serves as a great mowing guide and virtually eliminates all weed whacking.</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start pb-12 border-b border-slate-100">
                <div className="shrink-0 w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm"><Mountain className="text-blue-600 w-10 h-10" /></div>
                <div>
                    <h3 className="text-2xl font-bold mb-3 text-slate-900">Rock and Mulch</h3>
                    <p className="text-slate-600 leading-relaxed">No landscape is complete without the addition of rock or mulch. With access to all the local quarries, there are dozens of options to choose from.</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start pb-12 border-b border-slate-100">
                <div className="shrink-0 w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm"><Leaf className="text-blue-600 w-10 h-10" /></div>
                <div>
                    <h3 className="text-2xl font-bold mb-3 text-slate-900">Hydro-Seed and Sod</h3>
                    <p className="text-slate-600 leading-relaxed">Hydro-seed and Sod both serve their purpose in different situations. Hydro-seed is perfect for large areas or projects on a budget. Sod is a great option if you're wanting a lush, green lawn right away without the wait.</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start pb-12 border-b border-slate-100">
                <div className="shrink-0 w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm"><BrickWall className="text-blue-600 w-10 h-10" /></div>
                <div>
                    <h3 className="text-2xl font-bold mb-3 text-slate-900">Retaining Walls</h3>
                    <p className="text-slate-600 leading-relaxed">Living in the Coulee Region hills and slopes can be an issue. Large Hollow Core Block retaining walls provide a way to make your area more functional.</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start pb-12">
                <div className="shrink-0 w-20 h-20 bg-amber-50 mx-auto md:mx-0 rounded-2xl flex items-center justify-center border border-amber-200 shadow-sm"><Lightbulb className="text-amber-500 w-10 h-10" /></div>
                <div>
                    <h3 className="text-2xl font-bold mb-3 text-slate-900">Christmas Lights</h3>
                    <p className="text-slate-600 leading-relaxed">Make your life easier by forgetting about the ladders and roof climbing and let us handle it. We custom fit your house, do the install and takedown, as well as store them over the summer.</p>
                </div>
            </div>
        </div>
    </div>

        </div>
      </div>
    </main>
  );
}