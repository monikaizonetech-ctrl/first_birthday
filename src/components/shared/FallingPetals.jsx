import React from 'react';

const FALLING_ELEMENTS = [
  { icon: '🌸', left: '10%', delay: '-2.5s', durationClass: 'animate-birthday-fall-2', size: 'text-sm sm:text-base' },
  { icon: '✨', left: '30%', delay: '-7.2s', durationClass: 'animate-birthday-fall-3', size: 'text-xs sm:text-sm' },
  { icon: '💖', left: '52%', delay: '-11.5s', durationClass: 'animate-birthday-fall-4', size: 'text-xs sm:text-sm' },
  { icon: '🌸', left: '74%', delay: '-4.8s', durationClass: 'animate-birthday-fall-1', size: 'text-sm sm:text-base' },
  { icon: '⭐', left: '90%', delay: '-8.6s', durationClass: 'animate-birthday-fall-5', size: 'text-xs sm:text-sm' },
];

/**
 * Global falling petals and birthday sparkles overlay spanning every page.
 * Reduced quantity for a subtle, delicate ambient sprinkle that doesn't clutter content.
 */
export default function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-screen pointer-events-none overflow-hidden z-[25]"
    >
      {FALLING_ELEMENTS.map((item, index) => (
        <div
          key={index}
          className={`absolute top-0 pointer-events-none opacity-50 ${item.durationClass} ${item.size} drop-shadow-sm select-none`}
          style={{
            left: item.left,
            animationDelay: item.delay,
          }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
}
