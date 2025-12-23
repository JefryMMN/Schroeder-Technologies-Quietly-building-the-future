
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { CommerceSolution, JournalArticle } from './types';

export const BRAND_NAME = 'Schroeder Technologies';

export const GLOSSARY: Record<string, string> = {
  "ShopSmart": "A business intelligence tool that turns scattered sales data into clear, actionable insights.",
  "Storefront": "A friction-less digital presence platform for businesses to launch and manage online stores.",
  "Simplicity": "The core philosophy of Schroeder: removing the unnecessary to focus on what drives value.",
  "Invisible Tech": "Technology that works so seamlessly it doesn't demand the user's attention.",
  "Ecosystem": "The integrated environment where ShopSmart and Storefront work together as one.",
  "Operators": "The people who run businesses and need tools that respect their time and intelligence.",
  "The Laboratory": "An interactive environment where users experiment with data to see how AI algorithms adapt.",
  "The Newsroom": "A simulation focusing on information verification, fact-checking, and digital literacy.",
  "The City": "A virtual scenario focusing on digital citizenship and respectful online interactions.",
  "Clarity": "The state of having a clear, unambiguous understanding of business performance and goals.",
  "Confidence": "The assurance and certainty business owners feel when making data-backed decisions."
};

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 1,
    title: 'Commerce has become unnecessarily complex',
    date: 'The Problem',
    excerpt: 'Selling online today means juggling platforms, tools, and dashboards that were never designed to work together.',
    content: React.createElement('p', null, 'Most commerce platforms are built for scale first and people second. We think that’s backwards. Businesses don’t need more features; they need clarity, speed, and confidence.')
  },
  {
    id: 2,
    title: 'Materials that age with grace',
    date: 'Philosophy',
    excerpt: 'We reject the disposable. Products should develop value over time through intentional design.',
    content: React.createElement('p', null, 'Our design philosophy prioritizes function over trends. If something adds friction, it doesn’t ship. We build for the long term, not the news cycle.')
  }
];

export const getPublisherInfo = (category: string = '') => {
    const safeCategory = category || '';
    const map: Record<string, { logo: string, desc: string, color: string }> = {
       "Intelligence": { logo: "SS", desc: "ShopSmart Data", color: "#F7931A" },
       "Presence": { logo: "SF", desc: "Storefront Web", color: "#627EEA" },
       "Growth": { logo: "GR", desc: "Scalable Systems", color: "#14F195" },
       "Education": { logo: "ED", desc: "Learning Lab", color: "#2AB9A9" },
       "Safety": { logo: "SH", desc: "Security First", color: "#FFD447" }
    };

    const entry = map[safeCategory];
    if (entry) return entry;

    return { 
        logo: safeCategory.length > 0 ? safeCategory.substring(0, 2).toUpperCase() : 'ST', 
        desc: "Commerce Solution",
        color: "#6A4FBF"
    };
};

export const SOLUTIONS: CommerceSolution[] = [
  {
    id: "ss-001",
    title: "ShopSmart",
    provider: "Intelligence",
    tagline: "Intelligence for Operators.",
    description: "ShopSmart transforms raw data into a clear strategic advantage, helping businesses move forward with confidence and absolute clarity by synthesizing multi-channel sales into actionable intelligence.",
    fullStory: "ShopSmart helps you move forward with confidence, not guesses. It eliminates the noise of traditional analytics by providing predictive stock alerts and demand forecasting tailored for business owners. It's built for those who need to act quickly and decisively based on real-world trends, not abstract numbers. By providing total clarity across your entire operation, ShopSmart ensures you never second-guess your inventory or strategy again.",
    benefit: "Understand your business. Move forward with absolute confidence.",
    metrics: "Clarity & Speed",
    category: "Intelligence",
    timestamp: Date.now(),
    tags: ["Insights", "Decision Support", "Forecasting"],
    complexity: "Simple Insight",
    publisherLogo: "SS"
  },
  {
    id: "sf-001",
    title: "Storefront",
    provider: "Presence",
    tagline: "Digital Presence, Simplified.",
    description: "Built for extreme ease of use, Storefront handles all technical friction and maintenance, allowing you to focus entirely on your products and your customers.",
    fullStory: "Storefront allows you to focus purely on your products and customers. We handle the zero-setup high-performance hosting and intentional design language so you can go live in minutes. It is a robust, reliable foundation that scales naturally with your growth without requiring a dedicated engineering team. We simplify your online presence so completely that it becomes invisible, leaving only your brand to shine through.",
    benefit: "Your business, online. Simplified for you and your customers.",
    metrics: "Launch Velocity",
    category: "Presence",
    timestamp: Date.now(),
    tags: ["E-commerce", "No-Code", "Mobile-First"],
    complexity: "Instant Presence",
    publisherLogo: "SF"
  },
  {
    id: "lab-001",
    title: "The Laboratory",
    provider: "Education",
    tagline: "How AI Learns.",
    description: "An interactive primer on algorithmic intelligence. Students adjust data 'ingredients' to witness how machine learning models adapt and make decisions.",
    fullStory: "Step into The Laboratory, where complex algorithms become tactile experiments. Here, we strip away the black box of machine learning. By adjusting parameters and 'data ingredients', users witness in real-time how artificial intelligence adapts, grows, and occasionally stumbles. It is the ultimate hands-on primer for understanding the logic behind the machine.",
    benefit: "Demystify AI through hands-on experimentation.",
    metrics: "Logic & Logic",
    category: "Education",
    timestamp: Date.now(),
    tags: ["Machine Learning", "Data Literacy", "Interactive"],
    complexity: "Elementary",
    publisherLogo: "ED"
  },
  {
    id: "news-001",
    title: "The Newsroom",
    provider: "Safety",
    tagline: "Information Veracity.",
    description: "Master the art of fact-checking. Students act as editors-in-chief, navigating a high-velocity digital feed to identify bias and spot deepfakes.",
    fullStory: "In an era of deepfakes and rapid-fire information, The Newsroom trains the next generation of critical thinkers. Users act as editors-in-chief, managing a digital feed and deciding what is fact and what is fiction. Through this gamified pressure test, they learn the essential skills of source verification, bias detection, and ethical reporting in a world of algorithmic noise.",
    benefit: "Build an ironclad defense against digital misinformation.",
    metrics: "Critical Analysis",
    category: "Safety",
    timestamp: Date.now(),
    tags: ["Fact Checking", "Media Literacy", "Ethics"],
    complexity: "Intermediate",
    publisherLogo: "SH"
  },
  {
    id: "city-001",
    title: "The City",
    provider: "Safety",
    tagline: "Digital Ethics.",
    description: "A social simulation of the modern web. Students navigate community interactions, learning the weight of their digital footprint and the ethics of bot-human synergy.",
    fullStory: "The City is a social simulation that mirrors the complexity of the modern internet. Users navigate digital interactions, moderate communities, and learn the weight of their digital footprint. It is a space designed to foster empathy, respect, and responsible behavior in the digital commons, ensuring everyone can coexist in the future web. Scenarios challenge students to interact respectfully with bots and humans alike.",
    benefit: "Master the art of respectful and responsible digital life.",
    metrics: "Civic Duty",
    category: "Safety",
    timestamp: Date.now(),
    tags: ["Empathy", "Citizenship", "Moderation"],
    complexity: "Social Learning",
    publisherLogo: "SH"
  },
  {
    id: "gr-001",
    title: "Integrated Ecosystem",
    provider: "Growth",
    tagline: "One system, not disconnected tools.",
    description: "The synergy between ShopSmart and Storefront creates a unified environment where insights directly inform action, removing the gap between knowing and doing.",
    fullStory: "By bridging the gap between what you see (Intelligence) and what you do (Presence), the Integrated Ecosystem ensures that every business decision is backed by live data. No manual exports, no patchwork integrations—just a seamless flow of value that respects your time and intelligence. When your tools talk to each other, you stop talking to technical support and start talking to your customers.",
    benefit: "Scale naturally and effortlessly with a unified system.",
    metrics: "Unified Growth",
    category: "Growth",
    timestamp: Date.now(),
    tags: ["Synergy", "Automation", "Scale"],
    complexity: "Zero Friction",
    publisherLogo: "GR"
  }
];
