import React from 'react';

/**
 * Unified Chapter badge pill used across Chapters I through VII
 * for consistent UI, typography, sizing, and centered positioning.
 */
export default function ChapterBadge({ label, className = '' }) {
  return (
    <div className={`w-full flex justify-center mb-1.5 sm:mb-2.5 ${className}`}>
      <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-1 sm:py-1.5 rounded-full bg-[#FFF9E6] border-2 border-[#E8C56B] shadow-[0_4px_12px_rgba(232,197,107,0.35)] text-[10px] sm:text-xs md:text-sm font-serif font-black tracking-wide text-[#7C3A21] whitespace-nowrap">
        <span className="text-gold-500 text-xs sm:text-sm shrink-0">✨</span>
        <span>{label}</span>
        <span className="text-gold-500 text-xs sm:text-sm shrink-0">✨</span>
      </div>
    </div>
  );
}
