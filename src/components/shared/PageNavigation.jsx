import React from 'react';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

const PAGE_NAMES = [
  'Welcome',
  'Birthday Star',
  'Family',
  'Timeline',
  'Celebration',
  'Gallery',
  'Thank You'
];

export default function PageNavigation({ currentPage, totalPages, onPageChange }) {
  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <nav aria-label="Invitation page navigation" className="fixed bottom-0 left-0 right-0 z-40 p-3 sm:p-4 bg-white/80 backdrop-blur-md border-t border-gold-300/40 shadow-lg select-none">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
        
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
          className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full font-serif text-xs sm:text-sm font-semibold transition-all ${
            currentPage === 1
              ? 'opacity-40 cursor-not-allowed text-[#A89895]'
              : 'bg-cream-100 hover:bg-peach-100 text-[#4A3E3D] border border-gold-200 active:scale-95 cursor-pointer shadow-sm'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {/* Center: Page Dots & Indicator */}
        <div className="flex flex-col items-center">
          {/* Clickable Page Dots */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isActive = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  title={`Go to page ${pageNum}: ${PAGE_NAMES[idx]}`}
                  aria-label={`Go to page ${pageNum}: ${PAGE_NAMES[idx]}`}
                  className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-6 sm:w-8 bg-gradient-to-r from-peach-400 to-gold-400 shadow-sm'
                      : 'w-2 sm:w-2.5 bg-gold-200 hover:bg-gold-300'
                  }`}
                />
              );
            })}
          </div>

          {/* Current Page Text Indicator */}
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-serif text-[#7A6A67] mt-1 font-medium">
            <BookOpen className="w-3 h-3 text-gold-500" />
            <span>
              Page {currentPage} of {totalPages} &bull; {PAGE_NAMES[currentPage - 1]}
            </span>
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
          className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full font-serif text-xs sm:text-sm font-semibold transition-all ${
            currentPage === totalPages
              ? 'opacity-40 cursor-not-allowed text-[#A89895]'
              : 'bg-gradient-to-r from-peach-300 to-gold-400 hover:from-peach-400 hover:to-gold-500 text-white shadow-md active:scale-95 cursor-pointer'
          }`}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>
    </nav>
  );
}
