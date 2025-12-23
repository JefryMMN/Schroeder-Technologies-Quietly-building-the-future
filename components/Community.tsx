
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useMemo, useState } from 'react';
import { SOLUTIONS, GLOSSARY } from '../constants';
import { CommerceSolution } from '../types';

interface CommunityProps {
  onProductClick: (solution: CommerceSolution) => void;
}

const TextWithTooltips: React.FC<{ text: string }> = ({ text }) => {
  const processedContent = useMemo(() => {
    const escapeRegExp = (string: string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const keys = ["clarity", "confidence", "Clarity", "Confidence"];
    const pattern = new RegExp(`\\b(${keys.map(escapeRegExp).join('|')})\\b`, 'gi');

    const parts = text.split(pattern);
    
    return parts.map((part, index) => {
      const matchedKey = Object.keys(GLOSSARY).find(key => key.toLowerCase() === part.toLowerCase());
      
      if (matchedKey) {
        return (
          <span key={index} className="tooltip-trigger inline-block relative z-20 font-bold text-[#6A4FBF] cursor-help border-b-2 border-[#6A4FBF]/30 hover:border-[#6A4FBF] transition-colors">
            {part}
            <span className="tooltip-content">
              {GLOSSARY[matchedKey]}
            </span>
          </span>
        );
      }
      return part;
    });
  }, [text]);

  return <p>{processedContent}</p>;
};

const Community: React.FC<CommunityProps> = ({ onProductClick }) => {
  const [shopSmartTilt, setShopSmartTilt] = useState({ x: 0, y: 0 });
  const [storefrontTilt, setStorefrontTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, setter: (val: {x: number, y: number}) => void) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
    setter({ x, y });
  };

  const handleMouseLeave = (setter: (val: {x: number, y: number}) => void) => {
    setter({ x: 0, y: 0 });
  };

  const shopSmartObj = SOLUTIONS.find(s => s.id === 'ss-001')!;
  const storefrontObj = SOLUTIONS.find(s => s.id === 'sf-001')!;

  return (
    <div className="py-24 px-6 max-w-[1200px] mx-auto flex flex-col gap-32">
      
      {/* Product Section: ShopSmart */}
      <div id="shopsmart" className="flex flex-col md:flex-row gap-16 items-center scroll-mt-32">
          <div className="flex-1">
              <span className="clay-text-convex text-xs font-bold uppercase tracking-widest text-[#2AB9A9] mb-6">Intelligence for Operators</span>
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#4A4A4A] mb-4 leading-tight">ShopSmart</h3>
              
              <div className="mb-8 p-8 bg-white/40 rounded-[2rem] border border-white shadow-inner">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Why It Exists</span>
                <p className="text-gray-500 italic leading-relaxed font-medium">
                  Most commerce platforms are built for scale first and people second. We think that’s backwards. Businesses don’t need more features; they need clarity, speed, and confidence. <span className="font-bold text-[#6A4FBF]">Our focus is building fewer tools, but building them well.</span>
                </p>
              </div>

              <div className="text-xl text-gray-600 leading-loose font-light mb-8">
                <TextWithTooltips text="ShopSmart brings your commerce operations into focus. It automatically synthesizes multi-channel data into clear performance summaries, helping you move forward with confidence and absolute clarity." />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  {[
                      { title: "Real Insight", desc: "No more analytics for analysts. Pure business intelligence.", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" },
                      { title: "Decision Confidence", desc: "Predictive stock alerts and demand forecasting.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
                  ].map((f, i) => (
                      <div key={i} className="group p-6 bg-white/60 rounded-2xl border border-white/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default">
                          <div className="w-10 h-10 rounded-xl bg-[#e6fffa] flex items-center justify-center text-[#2AB9A9] mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={f.icon} />
                             </svg>
                          </div>
                          <h4 className="font-bold text-[#4A4A4A] mb-2 group-hover:text-[#6A4FBF] transition-colors">{f.title}</h4>
                          <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                      </div>
                  ))}
              </div>

              <button 
                onClick={() => onProductClick(shopSmartObj)}
                className="clay-button w-full sm:w-auto px-12 py-5 text-lg font-black bg-white shadow-[10px_10px_20px_#d3c6bc,-10px_-10px_20px_#ffffff] hover:scale-105 active:scale-95 transition-all"
              >
                  Discover ShopSmart
              </button>
          </div>

          <div 
            className="flex-1 flex justify-center perspective-[1000px]"
            onMouseMove={(e) => handleMouseMove(e, setShopSmartTilt)}
            onMouseLeave={() => handleMouseLeave(setShopSmartTilt)}
            style={{
                transform: `rotateY(${shopSmartTilt.x}deg) rotateX(${shopSmartTilt.y}deg)`,
                transition: 'transform 0.1s ease-out'
            }}
          >
               <div className="w-80 h-80 bg-[#e0f2fe] rounded-[3rem] shadow-inner border-2 border-white/40 flex items-center justify-center text-[#2775CA] rotate-3 animate-float relative overflow-hidden group">
                   <div className="absolute inset-0 bg-gradient-to-tr from-[#2775CA]/10 to-transparent"></div>
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-48 h-48 drop-shadow-lg group-hover:scale-110 transition-transform duration-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
                   </svg>
               </div>
          </div>
      </div>

      {/* Product Section: Storefront */}
      <div id="storefront" className="flex flex-col md:flex-row-reverse gap-16 items-center scroll-mt-32">
          <div className="flex-1">
              <span className="clay-text-convex text-xs font-bold uppercase tracking-widest text-[#FFB673] mb-6">Digital Presence, Simplified</span>
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#4A4A4A] mb-4 leading-tight">Storefront</h3>

              <div className="mb-8 p-8 bg-white/40 rounded-[2rem] border border-white shadow-inner">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Why It Exists</span>
                <p className="text-gray-500 italic leading-relaxed font-medium">
                   Schroeder Technologies was founded with a simple belief: when technology feels effortless, businesses grow naturally. Storefront is built to remove the technical middle-man.
                </p>
              </div>

              <p className="text-xl text-gray-600 leading-loose font-light mb-8">
                Your business, online. Without complexity. Built for ease of use, Storefront handles the technical friction so you can <strong>focus entirely on your products and your customers.</strong>
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  {[
                      { title: "Simple Launch", desc: "Go live in minutes with zero-setup hosting." },
                      { title: "Customer Focused", desc: "Every design choice prioritizes the shopping experience." },
                  ].map((f, i) => (
                      <div key={i} className="group p-5 bg-white/60 rounded-2xl border border-white/50 shadow-sm hover:shadow-md hover:bg-white transition-all duration-300">
                          <h4 className="font-bold text-[#d97706] mb-2 group-hover:text-[#6A4FBF] transition-colors">{f.title}</h4>
                          <p className="text-sm text-gray-500">{f.desc}</p>
                      </div>
                  ))}
              </div>

              <button 
                onClick={() => onProductClick(storefrontObj)}
                className="clay-button w-full sm:w-auto px-12 py-5 text-lg font-black bg-white shadow-[10px_10px_20px_#d3c6bc,-10px_-10px_20px_#ffffff] hover:scale-105 active:scale-95 transition-all"
              >
                  Launch Storefront
              </button>
          </div>

          <div 
            className="flex-1 flex justify-center perspective-[1000px]"
            onMouseMove={(e) => handleMouseMove(e, setStorefrontTilt)}
            onMouseLeave={() => handleMouseLeave(setStorefrontTilt)}
            style={{
                transform: `rotateY(${storefrontTilt.x}deg) rotateX(${storefrontTilt.y}deg)`,
                transition: 'transform 0.1s ease-out'
            }}
          >
               <div className="relative w-full max-w-sm h-96 group transform-style-3d">
                   <div className="absolute inset-0 bg-[#fff7ed] rounded-[3rem] shadow-inner border-2 border-white/40 overflow-hidden transform-style-3d transition-transform duration-700">
                        <img 
                          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop" 
                          alt="Modern Storefront Design" 
                          className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-[2s]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#d97706]/40 to-transparent"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            <span className="text-xs font-bold uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-1 rounded-full mb-2 inline-block border border-white/30">Live Now</span>
                            <h4 className="text-2xl font-black">Your Brand, Everywhere.</h4>
                        </div>
                   </div>
                   <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#FFB673] rounded-3xl shadow-xl flex items-center justify-center text-white animate-float rotate-12 group-hover:rotate-0 transition-transform">
                       <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                   </div>
               </div>
          </div>
      </div>

      {/* Designed to Work Together Section - Refined Visual Synergy Diagram */}
      <div id="ecosystem" className="py-24 px-12 bg-white rounded-[4rem] border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] scroll-mt-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F8E9DD] opacity-20 rounded-full blur-3xl"></div>
          
          <div className="text-center mb-20 relative z-10">
              <span className="clay-text-convex text-xs font-bold uppercase tracking-widest text-[#6A4FBF] mb-6">Synergy in Motion</span>
              <h3 className="text-3xl md:text-5xl font-extrabold text-[#4A4A4A] mb-6 drop-shadow-sm">Designed to Work Together.</h3>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                ShopSmart and Storefront integrate to form a complete commerce experience, creating a seamless loop between <strong>insights</strong> and <strong>action</strong>.
              </p>
          </div>

          <div className="flex flex-col md:flex-row gap-0 items-center justify-center relative z-10 border border-gray-100 rounded-[3rem] bg-gray-50/50 overflow-hidden shadow-sm">
              <div className="flex-1 text-center md:text-right p-12 bg-white border-r border-gray-100 group">
                  <div className="mb-6 inline-flex w-16 h-16 rounded-2xl bg-[#e6fffa] items-center justify-center text-[#2AB9A9] shadow-inner animate-[pulse_3s_ease-in-out_infinite] group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  </div>
                  <h4 className="font-extrabold text-2xl text-[#4A4A4A] mb-4">Unified Insights</h4>
                  <p className="text-gray-500 font-medium leading-loose">ShopSmart synthesizes every customer interaction from Storefront, feeding live intelligence back into your system to predict your next growth move.</p>
              </div>

              {/* Visual Diagram - Animated Synergy Center */}
              <div className="w-64 h-64 relative flex items-center justify-center bg-gray-50 -mx-32 z-20 rounded-full border-8 border-white shadow-lg group">
                  <div className="absolute inset-0 border-4 border-dashed border-[#F8E9DD] rounded-full animate-[spin_30s_linear_infinite]"></div>
                  <div className="absolute inset-8 border-2 border-[#6A4FBF]/20 rounded-full animate-[spin_20s_linear_infinite_reverse]"></div>
                  <div className="w-28 h-28 bg-[#6A4FBF] rounded-3xl flex items-center justify-center text-white shadow-[0_20px_40px_rgba(106,79,191,0.3)] z-10 rotate-12 transition-transform hover:rotate-0 duration-500 cursor-pointer">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12 group-hover:scale-110 transition-transform">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
                      </svg>
                  </div>
                  
                  {/* Synergy Connecting Elements - Animated Flow Lines */}
                  <div className="absolute top-1/2 left-[-100%] w-[100%] h-[2px] bg-gradient-to-r from-transparent via-[#2AB9A9] to-transparent animate-[shimmer_2s_infinite]"></div>
                  <div className="absolute top-1/2 right-[-100%] w-[100%] h-[2px] bg-gradient-to-l from-transparent via-[#FFB673] to-transparent animate-[shimmer_2.5s_infinite]"></div>
                  
                  <style>{`
                    @keyframes shimmer {
                      0% { transform: translateX(-100%); opacity: 0; }
                      50% { opacity: 1; }
                      100% { transform: translateX(100%); opacity: 0; }
                    }
                  `}</style>
              </div>

              <div className="flex-1 text-center md:text-left p-12 bg-white group">
                  <div className="mb-6 inline-flex w-16 h-16 rounded-2xl bg-[#fff7ed] items-center justify-center text-[#FFB673] shadow-inner animate-[pulse_3.5s_ease-in-out_infinite] group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" /></svg>
                  </div>
                  <h4 className="font-extrabold text-2xl text-[#4A4A4A] mb-4">Immediate Action</h4>
                  <p className="text-gray-500 font-medium leading-loose">Insights are useless without execution. Storefront makes updates as easy as a single click, ensuring your presence is always optimized for your customers' needs.</p>
              </div>
          </div>
      </div>

      {/* Work With Us Section */}
      <div id="contact" className="py-24 px-8 bg-white/60 rounded-[4rem] border border-white shadow-xl text-center relative overflow-hidden scroll-mt-32">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#FFB673] via-[#FFD447] to-[#2AB9A9]"></div>
          <span className="clay-text-convex text-xs font-bold uppercase tracking-widest text-[#6A4FBF] mb-8">Work With Us</span>
          <h3 className="text-3xl md:text-5xl font-extrabold text-[#4A4A4A] mb-8">Be part of the early journey.</h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 font-light">
              We are currently <strong>building, refining, and onboarding early users</strong>. 
              If you’re a business owner, partner, or investor interested in practical, well-designed commerce technology, we’d like to talk.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-12 items-center mb-12">
              <div className="flex flex-col items-center">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Primary Location</span>
                  <span className="text-lg font-bold text-[#4A4A4A]">Dubai, United Arab Emirates</span>
              </div>
              <div className="w-px h-12 bg-gray-200 hidden sm:block"></div>
              <div className="flex flex-col items-center">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Direct Contact</span>
                  <a href="mailto:info@schroedertechnologies.com" className="text-lg font-bold text-[#6A4FBF] hover:underline decoration-2 transition-all">
                    info@schroedertechnologies.com
                  </a>
              </div>
          </div>
          
          <button 
              onClick={() => {
                  window.location.href = 'mailto:info@schroedertechnologies.com';
              }}
              className="px-12 py-5 rounded-full bg-[#4A4A4A] text-white font-bold text-lg hover:bg-[#6A4FBF] transition-all shadow-xl active:scale-95"
          >
              Contact Our Team
          </button>
      </div>

    </div>
  );
};

export default Community;
