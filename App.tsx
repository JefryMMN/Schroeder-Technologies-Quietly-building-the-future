
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Exchange from './components/Exchange'; 
import Learn from './components/Learn'; 
import Community from './components/Community'; 
import About from './components/About'; 
import Footer from './components/Footer';
import InfoPage from './components/InfoPage';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import NewsletterModal from './components/NewsletterModal';
import { SOLUTIONS } from './constants';
import { CommerceSolution } from './types';

const Toast: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[10002] bg-[#4A4A4A] text-white px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.2)] flex items-center gap-3 animate-fade-in-up font-bold text-sm border-2 border-[#F8E9DD]">
       <div className="w-3 h-3 bg-[#FFD447] rounded-full animate-pulse shadow-[0_0_10px_#FFD447]"></div>
       <span>{message}</span>
    </div>
  );
};

const App: React.FC = () => {
  const [viewState, setViewState] = useState<{type: string, pageId?: string}>({ type: 'home' });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedSolution, setSelectedSolution] = useState<CommerceSolution | null>(null);
  const [savedSolutionIds, setSavedSolutionIds] = useState<string[]>([]);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);

  const handleScrollToSection = (targetId: string) => {
    if (targetId === 'newsletter') {
      setIsNewsletterOpen(true);
      return;
    }

    if (viewState.type !== 'home') {
      setViewState({ type: 'home' });
      setTimeout(() => {
        if (targetId === 'hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const el = document.getElementById(targetId);
            el?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
        if (targetId === 'hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const el = document.getElementById(targetId);
            el?.scrollIntoView({ behavior: 'smooth' });
        }
    }
  };

  const handleBeginJourney = () => {
    handleScrollToSection('solutions');
  };

  const handleProductClick = (solution: CommerceSolution) => {
      setSelectedSolution(solution);
      setViewState({ type: 'solution' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromDetail = () => {
      setViewState({ type: 'home' });
      // If we came from home, we might want to return to a specific section.
      // For now, returning to top of home or solutions grid is standard.
  };

  const handleToggleSave = (solution: CommerceSolution) => {
      setSavedSolutionIds(prev => {
          const isSaved = prev.includes(solution.id);
          const newSaved = isSaved ? prev.filter(id => id !== solution.id) : [...prev, solution.id];
          setToastMessage(isSaved ? "Module removed from watchlist" : "Module added to library");
          return newSaved;
      });
  };

  const handleNewsletterSubmit = (data: { firstName: string; lastName: string; email: string }) => {
     setToastMessage(`Information request received for ${data.email}.`);
  };

  const handleFooterLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    
    const infoPages = ['privacy', 'terms', 'careers', 'help', 'compliance'];
    
    if (infoPages.includes(targetId)) {
        setViewState({ type: 'info', pageId: targetId });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
       // Check if it's a product that needs a standalone page
       if (targetId === 'shopsmart') {
          const ss = SOLUTIONS.find(s => s.id === 'ss-001');
          if (ss) handleProductClick(ss);
       } else if (targetId === 'storefront') {
          const sf = SOLUTIONS.find(s => s.id === 'sf-001');
          if (sf) handleProductClick(sf);
       } else if (targetId === 'ecosystem') {
          const eco = SOLUTIONS.find(s => s.id === 'gr-001');
          if (eco) handleProductClick(eco);
       } else if (targetId === 'laboratory') {
          const lab = SOLUTIONS.find(s => s.id === 'lab-001');
          if (lab) handleProductClick(lab);
       } else if (targetId === 'newsroom') {
          const news = SOLUTIONS.find(s => s.id === 'news-001');
          if (news) handleProductClick(news);
       } else if (targetId === 'city') {
          const city = SOLUTIONS.find(s => s.id === 'city-001');
          if (city) handleProductClick(city);
       } else {
          handleScrollToSection(targetId);
       }
    }
  };

  return (
    <div className="bg-[#F8E9DD] min-h-screen text-[#4A4A4A] selection:bg-[#FFB673] selection:text-white flex flex-col relative">
      <Navbar onNavClick={handleScrollToSection} />
      
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}

      <NewsletterModal 
        isOpen={isNewsletterOpen} 
        onClose={() => setIsNewsletterOpen(false)} 
        onSubmit={handleNewsletterSubmit} 
      />

      {viewState.type === 'home' && (
        <main>
            <div id="hero"><Hero onBegin={handleBeginJourney} /></div>
            <div id="story"><About /></div>
            <div id="platform"><Exchange onAdventureClick={handleProductClick} /></div>
            <div id="solutions">
                <ProductGrid 
                    papers={SOLUTIONS as any}
                    onProductClick={handleProductClick as any}
                    onUpvote={() => {}} 
                    userUpvotes={[]}
                    onPublisherClick={() => {}}
                    onToggleSave={handleToggleSave as any}
                    savedPaperIds={savedSolutionIds}
                    activeCategory={"All"}
                    setActiveCategory={() => {}}
                />
            </div>
            <div id="vision"><Learn onBegin={handleBeginJourney} /></div>
            <div id="community"><Community onProductClick={handleProductClick} /></div>
        </main>
      )}

      {viewState.type === 'solution' && selectedSolution && (
        <ProductDetail 
            product={selectedSolution as any}
            relatedPapers={SOLUTIONS.filter(s => s.id !== selectedSolution.id).slice(0,3) as any}
            onBack={handleBackFromDetail}
            onToggleSave={handleToggleSave as any}
            isSaved={savedSolutionIds.includes(selectedSolution.id)}
            onProductClick={handleProductClick as any}
        />
      )}

      {viewState.type === 'info' && viewState.pageId && (
          <InfoPage pageId={viewState.pageId} />
      )}

      <div id="footer">
        <Footer onLinkClick={handleFooterLinkClick} />
      </div>
    </div>
  );
};

export default App;
