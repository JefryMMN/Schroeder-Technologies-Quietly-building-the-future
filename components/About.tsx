
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

const About: React.FC = () => {
  return (
    <div id="story" className="py-32 px-6 max-w-[1200px] mx-auto relative animate-fade-in-up">
       <div className="absolute top-0 left-0 w-64 h-64 bg-[#FFB673] opacity-10 rounded-full blur-3xl pointer-events-none -z-10"></div>
       
       <div className="flex flex-col gap-32">
          {/* The Problem Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
             <div className="relative">
                 <span className="clay-text-convex text-xs font-bold uppercase tracking-widest text-[#6A4FBF] mb-8">The Problem</span>
                 <h2 className="text-3xl md:text-5xl font-extrabold text-[#4A4A4A] mb-8 drop-shadow-sm leading-tight">
                   Commerce has become <br/> unnecessarily complex.
                 </h2>
                 <div className="prose prose-lg text-gray-600 leading-loose font-light">
                   <p className="mb-6">
                       Selling online today means juggling platforms, tools, and dashboards that were never designed to work together. Businesses spend more time managing systems than serving customers. 
                   </p>
                 </div>
             </div>
             <div className="hidden md:block h-64 bg-gradient-to-br from-[#F8E9DD] to-[#fff] rounded-[3rem] border border-white/40 shadow-inner flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full opacity-30 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center"></div>
             </div>
          </div>

          {/* Why We Exist Section - Pronounced separation with different styling */}
          <div className="relative py-16">
              <div className="absolute inset-x-[-2rem] inset-y-0 bg-[#fff] rounded-[5rem] -z-10 shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] border border-[#F8E9DD]"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center px-8">
                  <div className="order-2 md:order-1">
                      <div className="clay-card p-12 bg-white/80 border-white relative overflow-hidden shadow-[30px_30px_60px_#d3c6bc,-30px_-30px_60px_#ffffff]">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB673]/10 rounded-full blur-xl"></div>
                          <span className="clay-text-convex text-xs font-bold uppercase tracking-widest text-[#2AB9A9] mb-8">Why We Exist</span>
                          <h3 className="text-3xl font-black text-[#4A4A4A] mb-6">Built for people, not just scale.</h3>
                          <p className="text-gray-600 leading-relaxed font-light mb-6 text-lg">
                              Most commerce platforms are built for scale first and people second. We believe that’s backwards. Businesses don’t need more features. They need clarity, speed, and confidence.
                          </p>
                          <p className="text-gray-600 leading-relaxed font-light text-lg">
                              Schroeder Technologies was founded with a simple belief: when technology feels effortless, businesses grow naturally.
                          </p>
                      </div>
                  </div>
                  <div className="order-1 md:order-2">
                      <h3 className="text-4xl md:text-5xl font-extrabold text-[#4A4A4A] mb-6">A New Way to <span className="text-[#6A4FBF]">Operate.</span></h3>
                      <p className="text-xl text-gray-500 font-light leading-relaxed">
                          We didn't just build another tool. We built a philosophy for how modern commerce should feel: quiet, capable, and always in your corner.
                      </p>
                      <div className="mt-8 flex gap-4">
                        <div className="w-12 h-1 text-[#6A4FBF] bg-current rounded-full"></div>
                        <div className="w-8 h-1 text-[#FFB673] bg-current rounded-full"></div>
                        <div className="w-4 h-1 text-[#2AB9A9] bg-current rounded-full"></div>
                      </div>
                  </div>
              </div>
          </div>
       </div>

       {/* How We Think Section - New Distinct Section */}
       <div id="philosophy" className="relative py-32 px-12 bg-gradient-to-br from-[#F8E9DD] to-[#fff7ed] rounded-[4rem] border border-white/60 shadow-[20px_20px_40px_rgba(211,198,188,0.4)] my-32 overflow-hidden">
          <div className="absolute inset-4 rounded-[3rem] border border-white/30 pointer-events-none"></div>
          
          <div className="text-center mb-20 relative z-10">
            <span className="clay-text-convex text-xs font-bold uppercase tracking-widest text-[#6A4FBF] mb-6">How We Think</span>
            <h3 className="text-4xl md:text-6xl font-extrabold text-[#4A4A4A] drop-shadow-sm">Core Principles.</h3>
            <p className="mt-6 text-gray-500 font-light text-xl max-w-2xl mx-auto">Four beliefs that define every pixel we design and every line of code we write.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
              {[
                { 
                  title: "Simplicity over complexity", 
                  desc: "We remove every unnecessary step so you can focus on what matters most.", 
                  icon: "M12 4v16m8-8H4",
                  color: "#6A4FBF"
                },
                { 
                  title: "Function before flash", 
                  desc: "Our tools are built to work reliably, not just look impressive.", 
                  icon: "M13 10V3L4 14h7v7l9-11h-7z",
                  color: "#FFB673"
                },
                { 
                  title: "Respect for your time", 
                  desc: "Technology should answer your questions, not demand your constant attention.", 
                  icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                  color: "#2AB9A9"
                },
                { 
                  title: "Stay out of the way", 
                  desc: "Great technology is quiet and supports you invisibly from the background.", 
                  icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z",
                  color: "#FFD447"
                }
              ].map((p, i) => (
                <div key={i} className="flex flex-col items-center text-center p-8 group transition-all duration-300">
                    <div 
                        className="w-24 h-24 rounded-[30%] bg-white flex items-center justify-center shadow-[10px_10px_20px_rgba(0,0,0,0.05),-10px_-10px_20px_#ffffff] mb-8 group-hover:scale-110 transition-transform duration-500 relative"
                        style={{ color: p.color }}
                    >
                        <div className="absolute inset-2 rounded-2xl border border-dashed border-current opacity-20"></div>
                        <svg className="w-12 h-12 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={p.icon} />
                        </svg>
                    </div>
                    <h4 className="font-black text-[#4A4A4A] text-xl mb-4 group-hover:text-[#6A4FBF] transition-colors">{p.title}</h4>
                    <p className="text-sm text-gray-500 leading-loose font-medium">{p.desc}</p>
                </div>
              ))}
          </div>
       </div>
    </div>
  );
};

export default About;
