import React, { useState, useEffect } from 'react';
import { BookOpen, Star, ChevronUp, ChevronDown } from 'lucide-react';

const SECTIONS = [
  { id: 'opening', label: 'Opening' },
  { id: 'welcome', label: '1. Welcome' },
  { id: 'baby', label: '2. Birthday Star' },
  { id: 'family', label: '3. Family' },
  { id: 'timeline', label: '4. Timeline' },
  { id: 'celebration', label: '5. Celebration' },
  { id: 'gallery', label: '6. Gallery' },
  { id: 'thankyou', label: '7. Thank You' },
];

export default function StorybookNav() {
  const [activeSection, setActiveSection] = useState('opening');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate overall scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = Math.min(Math.max(Math.round((window.scrollY / totalScroll) * 100), 0), 100);
        setScrollProgress(progress);
      }

      // Detect which section is currently centered in viewport
      const middleY = window.innerHeight * 0.45;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(SECTIONS[i].id);
        if (sec) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= middleY) {
            setActiveSection(SECTIONS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setIsOpen(false);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentSectionObj = SECTIONS.find((s) => s.id === activeSection) || SECTIONS[0];

  return (
    <nav aria-label="Storybook chapters" className="fixed bottom-4 sm:bottom-6 right-4 z-40 select-none">
      {/* Chapter Dropup Menu if open */}
      {isOpen && (
        <div className="absolute bottom-14 right-0 mb-2 w-56 bg-white/95 backdrop-blur-xl border-2 border-gold-400 rounded-3xl shadow-2xl p-3 space-y-1 animate-bloom-scale z-50">
          <div className="px-3 py-1.5 border-b border-gold-200/60 text-xs font-serif font-bold text-gold-600 uppercase tracking-widest flex items-center justify-between">
            <span>Storybook Chapters</span>
            <BookOpen className="w-3.5 h-3.5 text-gold-500" />
          </div>
          <div className="py-1 max-h-64 overflow-y-auto">
            {SECTIONS.map((sec) => {
              const isActive = sec.id === activeSection;
              return (
                <button
                  key={sec.id}
                  onClick={() => scrollTo(sec.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl font-serif text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${isActive
                      ? 'bg-gradient-to-r from-peach-200 to-gold-200 text-[#362725] shadow-sm'
                      : 'hover:bg-cream-100 text-[#6B5A57]'
                    }`}
                >
                  <span>{sec.label}</span>
                  {isActive && <Star className="w-3 h-3 fill-gold-500 text-gold-500" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Storybook Reading Pill */}

    </nav>
  );
}
