import React from 'react';

const FALLING_ELEMENTS = [
  { icon: '🌸', left: '4%', delay: '-1.5s', durationClass: 'animate-birthday-fall-2', size: 'text-base sm:text-xl' },
  { icon: '⭐', left: '9%', delay: '-6.2s', durationClass: 'animate-birthday-fall-1', size: 'text-lg sm:text-xl' },
  { icon: '🌸', left: '15%', delay: '-9.4s', durationClass: 'animate-birthday-fall-4', size: 'text-sm sm:text-lg' },
  { icon: '✨', left: '21%', delay: '-3.8s', durationClass: 'animate-birthday-fall-3', size: 'text-sm sm:text-base' },
  { icon: '🌸', left: '27%', delay: '-7.5s', durationClass: 'animate-birthday-fall-5', size: 'text-base sm:text-xl' },
  { icon: '💖', left: '33%', delay: '-2.1s', durationClass: 'animate-birthday-fall-4', size: 'text-base sm:text-xl' },
  { icon: '🌸', left: '39%', delay: '-10.2s', durationClass: 'animate-birthday-fall-2', size: 'text-sm sm:text-lg' },
  { icon: '🎈', left: '46%', delay: '-4.6s', durationClass: 'animate-birthday-fall-1', size: 'text-xl sm:text-2xl' },
  { icon: '🌸', left: '53%', delay: '-8.1s', durationClass: 'animate-birthday-fall-3', size: 'text-base sm:text-xl' },
  { icon: '✨', left: '60%', delay: '-1.2s', durationClass: 'animate-birthday-fall-5', size: 'text-base sm:text-lg' },
  { icon: '🌸', left: '66%', delay: '-5.7s', durationClass: 'animate-birthday-fall-2', size: 'text-base sm:text-xl' },
  { icon: '💖', left: '72%', delay: '-9.8s', durationClass: 'animate-birthday-fall-4', size: 'text-sm sm:text-lg' },
  { icon: '🌸', left: '78%', delay: '-3.1s', durationClass: 'animate-birthday-fall-1', size: 'text-base sm:text-xl' },
  { icon: '⭐', left: '84%', delay: '-6.9s', durationClass: 'animate-birthday-fall-3', size: 'text-lg sm:text-2xl' },
  { icon: '🌸', left: '90%', delay: '-0.7s', durationClass: 'animate-birthday-fall-5', size: 'text-sm sm:text-lg' },
  { icon: '✨', left: '95%', delay: '-4.9s', durationClass: 'animate-birthday-fall-2', size: 'text-sm sm:text-base' },
];

/**
 * Global falling petals and birthday sparkles overlay spanning every page.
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
          className={`absolute top-0 pointer-events-none opacity-80 ${item.durationClass} ${item.size} drop-shadow-sm select-none`}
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
