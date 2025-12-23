
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef, MouseEvent } from 'react';
import { SOLUTIONS } from '../constants';
import { CommerceSolution } from '../types';

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = "", onClick }) => {
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateY = ((x - centerX) / centerX) * 5;
        const rotateX = ((centerY - y) / centerY) * 5;
        setRotation({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotation({ x: 0, y: 0 });
    };

    return (
        <div 
            ref={cardRef}
            className={`relative preserve-3d transition-all duration-300 ease-out transform-gpu ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            style={{
                transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            }}
        >
            {children}
        </div>
    );
};

interface ExchangeProps {
  onAdventureClick: (solution: CommerceSolution) => void;
}

const Exchange: React.FC<ExchangeProps> = ({ onAdventureClick }) => {
  const lab = SOLUTIONS.find(s => s.id === 'lab-001')!;
  const news = SOLUTIONS.find(s => s.id === 'news-001')!;
  const city = SOLUTIONS.find(s => s.id === 'city-001')!;

  return (
    <div className="min-h-screen py-24 px-6 flex flex-col items-center justify-center relative overflow-hidden bg-[#F8E9DD]">
      
      {/* The Platform */}
      <div className="max-w-[1000px] mx-auto mb-24 z-10">
          <div className="text-center mb-12">
            <span className="clay-text-convex text-xs font-bold uppercase tracking-widest text-[#6A4FBF] mb-6">The Platform</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#4A4A4A] mb-8">Exploration over Explanation.</h2>
          </div>
          <div className="prose prose-xl mx-auto text-gray-600 leading-loose text-center">
            <p className="mb-6 font-light">
                Instead of teaching through long text or heavy lessons, our platform creates a world children can explore. 
                Every part of it is built on interaction, movement, and discovery. 
            </p>
          </div>
      </div>

      {/* The Experience (Adventures) */}
      <div className="max-w-[1400px] w-full z-10 px-4 md:px-12">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - Laboratory */}
            <TiltCard 
              onClick={() => onAdventureClick(lab)}
              className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] cursor-pointer group flex flex-col h-full hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-all"
            >
                <div className="aspect-[4/3] bg-[#E1F3FF] rounded-[30px] mb-8 flex items-center justify-center text-[#2775CA] transition-transform duration-500 group-hover:scale-[0.98]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-20 h-20 opacity-80">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                    </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-[#4A4A4A] mb-4">The Laboratory</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{lab.description}</p>
            </TiltCard>

            {/* Card 2 - Newsroom */}
            <TiltCard 
              onClick={() => onAdventureClick(news)}
              className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] cursor-pointer group flex flex-col h-full hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-all"
            >
                <div className="aspect-[4/3] bg-[#FFF8D6] rounded-[30px] mb-8 flex items-center justify-center text-[#D97706] transition-transform duration-500 group-hover:scale-[0.98]">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-20 h-20 opacity-80">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
                     </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-[#4A4A4A] mb-4">The Newsroom</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{news.description}</p>
            </TiltCard>

            {/* Card 3 - City */}
            <TiltCard 
              onClick={() => onAdventureClick(city)}
              className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] cursor-pointer group flex flex-col h-full hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-all"
            >
                <div className="aspect-[4/3] bg-[#E2FBE9] rounded-[30px] mb-8 flex items-center justify-center text-[#059669] transition-transform duration-500 group-hover:scale-[0.98]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-20 h-20 opacity-80">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                    </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-[#4A4A4A] mb-4">The City</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{city.description}</p>
            </TiltCard>
         </div>
      </div>
      
      <div className="absolute top-20 left-10 w-32 h-32 shape-sphere opacity-40 animate-float-delayed"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 shape-sphere opacity-20 animate-float"></div>
    </div>
  );
};

export default Exchange;
