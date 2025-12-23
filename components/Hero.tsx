
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

interface HeroProps {
    onBegin?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBegin }) => {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-32 md:pb-40 px-6 perspective-[1000px] z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-[#fde2c8] to-[#f9c1d2] -z-20"></div>
      
      <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[900px] h-[900px] ring-3d-container pointer-events-none -z-10 opacity-50 hidden md:block">
         <div className="w-full h-full ring-3d border-[#ffffff] border-opacity-30 blur-[2px]"></div>
      </div>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        
        <div className="flex flex-col items-start z-10 mt-12 md:mt-0">
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#4A4A4A] leading-tight mb-8 drop-shadow-sm">
                Commerce <br/>
                <span className="text-[#6A4FBF] relative">
                    Made Simple.
                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#FFD447]" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                    </svg>
                </span>
            </h1>
            <p className="text-lg md:text-xl text-[#666] mb-10 max-w-lg leading-relaxed font-light">
                We build commerce tools that stay out of the way. Technology should feel invisible when it works well. We design products that simplify selling, not complicate it.
                <br/><br/>
                <strong className="text-[#6A4FBF]">Schroeder Technologies: Quietly building the future.</strong>
            </p>
            
            <div className="flex gap-4">
                <button 
                    onClick={onBegin}
                    className="clay-button px-10 py-4 text-lg font-bold bg-[#6A4FBF] text-white hover:text-white"
                >
                    Explore Our Tools
                </button>
                <button 
                    onClick={() => {
                        const el = document.getElementById('story');
                        el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-8 py-4 rounded-full font-bold text-[#4A4A4A] bg-white/50 hover:bg-white transition-all shadow-sm"
                >
                    Learn Our Story
                </button>
            </div>
        </div>

        <div className="relative h-[400px] md:h-[500px] flex items-center justify-center perspective-[1200px]">
            <div className="relative w-[340px] h-[460px] bg-[#F8E9DD] border border-white/60 rounded-[40px] shadow-[20px_20px_60px_rgba(0,0,0,0.1),-20px_-20px_60px_rgba(255,255,255,0.8)] z-20 flex flex-col p-6 animate-float transform-style-3d rotate-y-6">
                 
                 <div className="w-full flex justify-between items-center mb-6">
                     <div className="w-8 h-8 rounded-full bg-[#2AB9A9] shadow-inner flex items-center justify-center text-white font-bold text-xs">ST</div>
                     <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                     </div>
                 </div>
                 
                 <div className="w-full h-40 bg-white/40 rounded-2xl mb-6 border border-white/40 shadow-inner flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#6A4FBF]/10 to-transparent"></div>
                    <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center relative z-10 text-[#6A4FBF]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75m0 1.5v.75m0 1.5v.75m0 1.5V15m1.5 1.5h15m-15-1.5a1.5 1.5 0 00-1.5 1.5v6a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-6a1.5 1.5 0 00-1.5-1.5H5.25z" />
                        </svg>
                    </div>
                 </div>

                 <div className="space-y-3">
                     <div className="p-3 bg-white/60 rounded-xl shadow-sm border border-white/20">
                        <div className="h-2 w-24 bg-gray-200 rounded-full mb-2"></div>
                        <div className="h-2 w-full bg-gray-200 rounded-full"></div>
                     </div>
                     <div className="p-3 bg-white/60 rounded-xl shadow-sm border border-white/20 flex gap-3 items-center">
                        <div className="w-8 h-8 rounded-full bg-[#FFB673] flex items-center justify-center text-white font-bold">
                           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                             <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.172-.879-1.172-2.303 0-3.182 1.171-.879 3.07-.879 4.242 0l.879.659M12 6V3.75M12 18V21" />
                           </svg>
                        </div>
                        <div className="text-xs text-gray-500 font-bold">Launch Storefront...</div>
                     </div>
                     <div className="flex gap-2 mt-2">
                        <button className="flex-1 py-2 bg-[#2AB9A9] text-white text-xs font-bold rounded-lg shadow-md">Insights</button>
                        <button className="flex-1 py-2 bg-[#FFD447] text-[#4A4A4A] text-xs font-bold rounded-lg shadow-md">Analysis</button>
                     </div>
                 </div>
            </div>

            <div className="absolute top-20 right-0 w-16 h-16 rounded-[20px] bg-[#6A4FBF] flex items-center justify-center shadow-xl rotate-12 z-30 animate-float-delayed clay-bevel text-white text-xl font-bold">
                $
            </div>
            <div className="absolute bottom-20 left-0 w-20 h-20 rounded-full bg-[#FFB673] flex items-center justify-center shadow-xl -rotate-6 z-30 animate-float clay-bevel text-white text-2xl font-bold">
                %
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
