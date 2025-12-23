
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

interface InfoPageProps {
  pageId: string;
}

const InfoPage: React.FC<InfoPageProps> = ({ pageId }) => {
  const contentMap: Record<string, { title: string, content: string, details?: string[] }> = {
    help: { 
        title: "Support Center", 
        content: "How can we assist you today? Our support team is dedicated to ensuring your Schroeder experience is seamless.",
        details: [
            "Integration Guides: Step-by-step documentation for ShopSmart and Storefront.",
            "Live Technical Support: 24/7 assistance for platform subscribers.",
            "Community Forums: Connect with other business operators.",
            "Feature Requests: Help us shape the future of our tools."
        ]
    },
    careers: { 
        title: "Careers", 
        content: "We're always looking for individuals who believe technology should be intentional, simple, and respectful.",
        details: [
            "Engineering: Focused on invisible tech and high-performance commerce systems.",
            "Design: Prioritizing function, clarity, and tactile digital experiences.",
            "Operations: Building the foundations for our early onboarded users.",
            "Philosophy: We value curiosity and a rejection of the unnecessarily complex."
        ]
    },
    privacy: { 
        title: "Privacy Policy", 
        content: "Your data privacy is the bedrock of trust. We treat your information with the same respect we want for our own.",
        details: [
            "Data Sovereignty: You own your business data; we only help you see it.",
            "Zero Selling: We never sell user data to third-party advertisers.",
            "Encryption: Industry-leading standards protect every byte in our ecosystem.",
            "Transparency: We are open about what we collect and why: purely to serve you better."
        ]
    },
    terms: { 
        title: "Terms of Service", 
        content: "Clear, simple terms for a clear, simple platform. We value fair play and shared success.",
        details: [
            "Platform Usage: Respectful and lawful use of our commerce tools.",
            "Intellectual Property: Ownership of the content you create with our products.",
            "Subscription Fairness: Transparent billing and simple cancellation.",
            "System Integrity: Commitment to high uptime and reliable service."
        ]
    },
    compliance: { 
        title: "Compliance", 
        content: "Meeting the highest standards of international commerce regulation and safety.",
        details: [
            "GDPR & Regional Alignment: Full compliance with global privacy mandates.",
            "Financial Standards: Adhering to strict e-commerce transaction security.",
            "Regional Context: Specialized compliance for Dubai and the UAE market.",
            "Audit Readiness: Regularly reviewed protocols for maximum safety."
        ]
    }
  };

  const data = contentMap[pageId] || { title: "Page Not Found", content: "The requested page does not exist." };

  return (
    <div className="min-h-screen py-32 px-6 max-w-[800px] mx-auto animate-fade-in-up">
       <div className="clay-card p-12 bg-white/80 backdrop-blur-sm relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#6A4FBF] to-[#2AB9A9]"></div>
           <h1 className="text-4xl font-extrabold text-[#4A4A4A] mb-8 text-center">{data.title}</h1>
           <div className="w-16 h-1 bg-[#FFB673] mx-auto mb-8 rounded-full"></div>
           <p className="text-lg text-gray-600 leading-relaxed mb-12 text-center">
               {data.content}
           </p>
           
           {data.details && (
               <div className="space-y-4">
                   {data.details.map((detail, i) => (
                       <div key={i} className="p-6 rounded-2xl bg-[#F8E9DD] border border-white/40 shadow-sm flex items-start gap-4">
                           <div className="w-6 h-6 rounded-full bg-[#6A4FBF] text-white flex items-center justify-center font-bold text-[10px] mt-1 shrink-0">
                               {i+1}
                           </div>
                           <p className="text-[#4A4A4A] font-medium leading-relaxed">{detail}</p>
                       </div>
                   ))}
               </div>
           )}

           <div className="mt-16 text-center">
                <button 
                    onClick={() => window.history.back()}
                    className="clay-button px-10 py-3 text-sm font-bold"
                >
                    Return Back
                </button>
           </div>
       </div>
    </div>
  );
};

export default InfoPage;
