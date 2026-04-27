"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck, Palette, Hammer, ChevronRight, Phone,
  MapPin, Check, Mountain, Leaf, BrickWall, Lightbulb,
  Layers, Star, Mail, Send
} from 'lucide-react';

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  return (
    <main className="flex-grow">
      {/* Background Blobs */}
      <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-blue-100 rounded-full blur-[80px] -z-10 opacity-50" />
      <div className="absolute top-[40%] right-0 w-[30rem] h-[30rem] bg-indigo-100 rounded-full blur-[80px] -z-10 opacity-50" />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-slate-900">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 to-blue-900/50 z-10" />
          <img
            src="/assets/hero_landscape_curbing_1777283975883.png"
            alt="Hero Background"
            className="w-full h-full object-cover object-center opacity-80"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 text-white text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Serving the La Crosse & Coulee Region
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Redefine Your Lawn.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">Zero Maintenance.</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 font-light mb-10 max-w-2xl leading-relaxed">
              Permanent decorative concrete curbing that elevates your property value and ends the chore of weed whacking forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Link
                href="/contact"
                className="w-full sm:w-auto bg-white text-slate-900 px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-slate-100 transition-all shadow-xl text-center flex items-center justify-center gap-2"
              >
                Request Free Estimate <ChevronRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:7158967448"
                className="w-full sm:w-auto px-8 py-4 text-white font-medium hover:text-blue-200 transition-colors flex items-center justify-center gap-2"
              >
                <Phone /> (715) 896-7448
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-white flex items-start gap-4">
              <div className="bg-blue-500/20 p-3 rounded-full"><ShieldCheck className="text-blue-300" /></div>
              <div>
                <h3 className="font-bold mb-1">Owner-Operated Quality</h3>
                <p className="text-sm text-blue-200 font-light">Direct interaction with the expert pouring your concrete.</p>
              </div>
            </div>
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-white flex items-start gap-4">
              <div className="bg-blue-500/20 p-3 rounded-full"><Palette className="text-blue-300" /></div>
              <div>
                <h3 className="font-bold mb-1">Unlimited Customization</h3>
                <p className="text-sm text-blue-200 font-light">3 distinct styles with unlimited color and stamp combinations.</p>
              </div>
            </div>
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-white flex items-start gap-4">
              <div className="bg-blue-500/20 p-3 rounded-full"><Hammer className="text-blue-300" /></div>
              <div>
                <h3 className="font-bold mb-1">Complete Landscaping</h3>
                <p className="text-sm text-blue-200 font-light">Your one-stop-shop for curbing, rock/mulch, and lighting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-blue-800 font-bold tracking-wider uppercase text-sm mb-4">Our Story</div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Locally Rooted.<br />Expertly Crafted.
            </h2>
            <div className="w-20 h-1.5 bg-blue-800 rounded-full mb-8"></div>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed font-light">
              Founded in 2019, Screaming Eagle Curbing represents 7 years of relentless dedication to outdoor aesthetics. As a fully owner-operated business serving Holmen and the broader La Crosse area, we believe in doing it right the first time.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
              We purchased the business to bring unmatched craftsmanship directly to homeowners. Quality and tight customer relations aren't just buzzwords for us—they are the foundation of everything we build.
            </p>
            <div className="flex gap-8 border-t border-slate-200 pt-8 mt-8">
              <div>
                <div className="text-4xl font-black text-slate-900 mb-1">7+</div>
                <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Years Exp.</div>
              </div>
              <div>
                <div className="text-4xl font-black text-slate-900 mb-1">100%</div>
                <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Owner Run</div>
              </div>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[600px] [&>img]:transition-transform [&>img]:duration-700 hover:[&>img]:scale-105">
            <img src="/assets/standard_curb_detail_1777283992616.png" className="absolute w-full h-full object-cover" alt="Screaming Eagle Quality" />
            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-slate-900/90 to-transparent">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 text-slate-900">
                <p className="font-bold flex items-center gap-2"><MapPin className="text-blue-800" /> Serving Holmen, WI</p>
                <p className="text-sm text-slate-600 mt-1">and the surrounding La Crosse area.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-900 relative z-10 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="text-blue-400 font-bold tracking-wider uppercase text-sm mb-4">What We Do</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Core Expertise</h2>
            <p className="text-blue-100 max-w-2xl mx-auto text-lg font-light">
              From structural borders to final mulch touches, we provide a complete holistic approach to finishing your landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service Cards */}
            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-blue-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                <Layers className="text-white w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Concrete Curbing</h3>
              <p className="text-blue-100 font-light leading-relaxed mb-6">Permanent structural borders that lock weed fabric in place, retain mulch perfectly, and eliminate trimming.</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-blue-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                <Mountain className="text-white w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Rock & Mulch</h3>
              <p className="text-blue-100 font-light leading-relaxed mb-6">Fill those distinct curbing borders with zero-hassle premium stone sourced from local quarries, or opt for fresh annual mulch.</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-blue-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                <Leaf className="text-white w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Hydro-Seed & Sod</h3>
              <p className="text-blue-100 font-light leading-relaxed mb-6">Restore or create entire beautiful green canvases inside your new borders using fast-sprouting hydro-seed or instant sod rolls.</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-blue-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                <BrickWall className="text-white w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Retaining Walls</h3>
              <p className="text-blue-100 font-light leading-relaxed mb-6">Heavy-duty structural walls for complex Coulee Region slopes, executed with precision engineering and high aesthetics.</p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 md:col-span-2 lg:col-span-2 flex flex-col sm:flex-row gap-6 items-center">
              <div className="bg-amber-500/20 w-24 h-24 shrink-0 rounded-2xl flex items-center justify-center shadow-lg border border-amber-500/30">
                <Lightbulb className="text-amber-400 w-10 h-10" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">Christmas Lights <span className="bg-blue-800 text-xs uppercase px-2 py-1 rounded">Seasonal</span></h3>
                <p className="text-blue-100 font-light leading-relaxed">Turn holiday hassle into a luxury experience. We custom-fit commercial grade lights, install them safely, take them down in January, and store them through the summer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-blue-800 w-full relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Client Experiences</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="text-yellow-400 flex gap-1 mb-6">
                <Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" />
              </div>
              <p className="text-lg text-slate-700 italic leading-relaxed mb-8">"It completely transformed our front yard. Dealing directly with the owner meant there was absolutely no miscommunication. Clean lines, fast execution."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-900">ML</div>
                <div><p className="font-bold text-slate-900">Mike L.</p><p className="text-sm text-slate-500">La Crosse, WI</p></div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="text-yellow-400 flex gap-1 mb-6">
                <Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" />
              </div>
              <p className="text-lg text-slate-700 italic leading-relaxed mb-8">"The carved curb looks exactly like real stone. I'm exhausted from weed whacking the garden bed edges every week, and this solved it completely."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-900">SR</div>
                <div><p className="font-bold text-slate-900">Sarah R.</p><p className="text-sm text-slate-500">Holmen, WI</p></div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="text-yellow-400 flex gap-1 mb-6">
                <Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" /><Star className="fill-current w-5 h-5" />
              </div>
              <p className="text-lg text-slate-700 italic leading-relaxed mb-8">"Professional, hard-working, and honest. They did my retaining wall and followed up with custom curbing around the patio. True experts."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-900">DK</div>
                <div><p className="font-bold text-slate-900">Dave K.</p><p className="text-sm text-slate-500">Onalaska, WI</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white w-full border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Ready to Elevate Your Landscape?</h2>
            <p className="text-lg text-slate-600 mb-12 max-w-md">Reach out for a free, no-pressure estimate. Let's discuss colors, stamps, and layout to match your home optimally.</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
                <div className="bg-slate-100 p-4 rounded-full text-blue-800"><MapPin /></div>
                <div><p className="text-sm text-slate-500">Location</p><p className="text-xl font-bold">Holmen, WI 54636</p></div>
              </div>
              <div className="flex items-center gap-4 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
                <div className="bg-slate-100 p-4 rounded-full text-blue-800"><Phone /></div>
                <div><p className="text-sm text-slate-500">Call Us</p><p className="text-xl font-bold">(715) 896-7448</p></div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
            {!formSubmitted ? (
              <form onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }} className="space-y-6 relative z-10">
                <h3 className="text-2xl font-bold text-slate-900 mb-8">Request Free Estimate</h3>
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-800" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input type="tel" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-800" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-800" />
                  </div>
                </div>
                <button type="submit" className="w-full bg-blue-800 text-white rounded-xl py-4 font-bold hover:bg-blue-700 transition-all shadow-md mt-4">
                  Submit Request
                </button>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6"><Check className="w-10 h-10" /></div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Estimate Requested!</h4>
                <p className="text-slate-600">The owner will contact you shortly to follow up.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
