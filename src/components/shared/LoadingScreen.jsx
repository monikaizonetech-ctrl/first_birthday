import React, { useState, useEffect } from 'react';
import { Sparkles, Star } from 'lucide-react';

const CRITICAL_ASSETS = [
  '/assets/frame01_desktop.png',
  '/assets/frame01_mobile.png',
  '/assets/frame01_parachute.png',
  '/assets/frame01_cloud.png',
  '/assets/frame02_welcome_bg_desk.png',
  '/assets/frame02_welcome_bg_mob.png',
  '/assets/frame03_baby_bg_desk.png',
  '/assets/frame03_baby_bg_mob.png',
  '/assets/shared_butterflies.png',
  '/assets/shared_teddy.png',
  '/assets/shared_flowers.png'
];

export default function LoadingScreen({ onLoaded }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const total = CRITICAL_ASSETS.length;

    CRITICAL_ASSETS.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = img.onerror = () => {
        loadedCount += 1;
        const currentPercent = Math.min(Math.round((loadedCount / total) * 100), 100);
        setProgress(currentPercent);

        if (loadedCount >= total) {
          setTimeout(() => {
            onLoaded();
          }, 600);
        }
      };
    });

    // Fallback safeguard in case browser network delays
    const timer = setTimeout(() => {
      setProgress(100);
      setTimeout(onLoaded, 400);
    }, 4000);

    return () => clearTimeout(timer);
  }, [onLoaded]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream-100 text-[#4A3E3D] px-6 select-none overflow-hidden">
      {/* Background soft ambient glowing circles */}
      <div className="absolute w-96 h-96 rounded-full bg-peach-100/60 blur-3xl -top-20 -left-20 animate-pulse pointer-events-none" />
      <div className="absolute w-96 h-96 rounded-full bg-sky-100/60 blur-3xl -bottom-20 -right-20 animate-pulse pointer-events-none" />

      {/* Center Storybook Preloader Card */}
      <div className="relative z-10 flex flex-col items-center max-w-sm w-full text-center p-8 rounded-3xl bg-white/80 border border-gold-300/40 shadow-xl backdrop-blur-md">
        {/* Animated Twinkling Star Icon */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-peach-100 via-gold-100 to-sky-100 flex items-center justify-center shadow-inner border border-gold-300/30">
            <Star className="w-10 h-10 text-gold-500 fill-gold-400 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <Sparkles className="w-6 h-6 text-peach-400 absolute -top-1 -right-1 animate-bounce" />
        </div>

        {/* Storybook Heading */}
        <h2 className="font-serif text-2xl font-bold text-[#4A3E3D] tracking-wide mb-2">
          Preparing a Little Birthday Magic...
        </h2>
        
        <p className="font-script text-2xl text-dustypink-400 mb-6">
          Our story is about to unfold ✨
        </p>

        {/* Soft Gold Progress Bar */}
        <div className="w-full bg-cream-200 h-2.5 rounded-full overflow-hidden p-0.5 border border-gold-200">
          <div
            className="h-full bg-gradient-to-r from-peach-300 via-gold-400 to-dustypink-300 rounded-full transition-all duration-300 ease-out shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percent Counter */}
        <span className="text-xs font-sans tracking-widest text-[#8A7977] mt-3 uppercase font-medium">
          {progress}% Ready
        </span>
      </div>
    </div>
  );
}
