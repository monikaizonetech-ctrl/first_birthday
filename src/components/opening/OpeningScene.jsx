import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ChevronDown, Wand2, Heart, Sparkles } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';

export default function OpeningScene({ data, onOpenInvitation }) {
  const [hasWished, setHasWished] = useState(false);
  const [isWishing, setIsWishing] = useState(false);
  const [candleLit, setCandleLit] = useState(false);

  const handleMakeAWish = () => {
    playSparkleSound();
    setIsWishing(true);

    // Initial warm golden spark
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.55 },
      colors: ['#D4AF37', '#F5B9CA', '#FAD8E0', '#FFF2B2', '#FFFDF9']
    });

    // Light the candle after brief wand wave
    setTimeout(() => {
      setCandleLit(true);

      // Grand celebration burst
      confetti({
        particleCount: 110,
        spread: 120,
        origin: { y: 0.4 },
        colors: ['#D4AF37', '#E694AC', '#FFDFD3', '#EDE4F5', '#FFFDF9', '#C3DCBE']
      });

      setHasWished(true);
      setIsWishing(false);
    }, 800);
  };

  const handleScrollToStory = () => {
    playSparkleSound();
    onOpenInvitation();
  };

  return (
    <section
      id="opening"
      className="relative isolate w-full min-h-screen flex flex-col items-center justify-between overflow-hidden select-none px-4 py-6 sm:py-8 md:py-10 bg-[#FAF6ED]"
    >
      {/* Embedded parachute & flame animation keyframes */}
      <style>{`
        @keyframes parachuteFloatLeft {
          0%, 100% {
            transform: translateY(0px) rotate(-4deg) translateX(0px);
          }
          25% {
            transform: translateY(-16px) rotate(3deg) translateX(5px);
          }
          50% {
            transform: translateY(6px) rotate(-3deg) translateX(-4px);
          }
          75% {
            transform: translateY(-12px) rotate(4deg) translateX(3px);
          }
        }
        @keyframes parachuteFloatRight {
          0%, 100% {
            transform: translateY(0px) rotate(4deg) translateX(0px);
          }
          25% {
            transform: translateY(-14px) rotate(-3deg) translateX(-5px);
          }
          50% {
            transform: translateY(8px) rotate(3deg) translateX(4px);
          }
          75% {
            transform: translateY(-10px) rotate(-4deg) translateX(-3px);
          }
        }
        @keyframes flameWiggle {
          0%, 100% {
            transform: scale(1) skewX(0deg);
            filter: drop-shadow(0 0 10px rgba(255, 180, 50, 0.95)) drop-shadow(0 0 22px rgba(255, 215, 0, 0.7));
          }
          25% {
            transform: scale(1.08, 0.94) skewX(3deg);
            filter: drop-shadow(0 0 14px rgba(255, 200, 60, 1)) drop-shadow(0 0 28px rgba(255, 180, 0, 0.8));
          }
          50% {
            transform: scale(0.94, 1.06) skewX(-3deg);
            filter: drop-shadow(0 0 10px rgba(255, 160, 40, 0.9)) drop-shadow(0 0 20px rgba(255, 220, 80, 0.7));
          }
          75% {
            transform: scale(1.05, 0.97) skewX(2deg);
            filter: drop-shadow(0 0 16px rgba(255, 220, 80, 1)) drop-shadow(0 0 30px rgba(255, 200, 50, 0.85));
          }
        }
        .animate-flame-wiggle {
          animation: flameWiggle 1.8s ease-in-out infinite !important;
          transform-origin: bottom center;
          will-change: transform, filter;
        }
        .animate-parachute-left {
          animation: parachuteFloatLeft 3.2s ease-in-out infinite !important;
          transform-origin: top center;
          will-change: transform;
        }
        .animate-parachute-right {
          animation: parachuteFloatRight 3.6s ease-in-out infinite !important;
          transform-origin: top center;
          will-change: transform;
        }
        @keyframes cloudDriftLeftToRight {
          0% {
            transform: translateX(-110%) translateY(0px);
            opacity: 0.1;
          }
          5% {
            opacity: 0.85;
          }
          25% {
            transform: translateX(25vw) translateY(-8px);
            opacity: 0.9;
          }
          50% {
            transform: translateX(50vw) translateY(4px);
            opacity: 0.85;
          }
          75% {
            transform: translateX(75vw) translateY(-6px);
            opacity: 0.9;
          }
          95% {
            opacity: 0.85;
          }
          100% {
            transform: translateX(110vw) translateY(0px);
            opacity: 0.1;
          }
        }
        .animate-cloud-drift {
          animation: cloudDriftLeftToRight 24s linear infinite !important;
          animation-delay: -6s !important;
          will-change: transform;
        }
      `}</style>

      {/* 1. Responsive Storybook Background Artwork (Clean Pink Clouds & Stars Canvas) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame01_mobile.png" />
        <img
          src="/assets/frame01_desktop.png"
          alt="1st Birthday Storybook Background"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* 2. Floating Storybook Cloud - Moving Left to Right across the Sky */}
      <div className="absolute top-12 sm:top-16 md:top-20 left-0 z-10 pointer-events-none animate-cloud-drift select-none">
        <img
          src="/assets/frame01_cloud.png"
          alt="Drifting Storybook Cloud"
          className="w-48 sm:w-64 md:w-80 lg:w-96 h-auto drop-shadow-md select-none opacity-85"
        />
      </div>

      {/* 3. Floating Animated Parachute - TOP LEFT CORNER (Up & down, shaking / swaying) */}
      <div className="absolute top-3 sm:top-6 md:top-8 left-3 sm:left-6 md:left-10 lg:left-14 z-30 pointer-events-none drop-shadow-2xl animate-parachute-left">
        <img
          src="/assets/frame01_parachute.png"
          alt="Floating Parachute Top Left"
          className="w-20 sm:w-28 md:w-36 lg:w-44 h-auto"
        />
      </div>

      {/* 4. Floating Animated Parachute - BOTTOM RIGHT CORNER (Up & down, shaking / swaying) */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-3 sm:right-6 md:right-10 lg:right-14 z-30 pointer-events-none drop-shadow-2xl animate-parachute-right">
        <img
          src="/assets/frame01_parachute.png"
          alt="Floating Parachute Bottom Right"
          className="w-20 sm:w-28 md:w-36 lg:w-44 h-auto scale-x-[-1]"
        />
      </div>

      {/* 5. TOP STORYBOOK HEADLINE */}
      <header className="relative z-20 pt-4 sm:pt-6 md:pt-8 text-center max-w-xl mx-auto flex flex-col items-center">
        <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-white/90 border border-gold-400 text-xs sm:text-sm font-semibold tracking-widest text-[#5C4542] uppercase mb-2 shadow-md">
          <Sparkles className="w-4 h-4 text-gold-500 fill-gold-400" />
          Welcome to {data?.babyName || 'Aiden'}'s 1st Birthday
          <Sparkles className="w-4 h-4 text-gold-500 fill-gold-400" />
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#362725] font-black tracking-tight drop-shadow-sm">
          Something magical is waiting...
        </h1>
        <p className="font-script text-xl sm:text-2xl md:text-3xl text-dustypink-400 font-normal mt-0.5">
          Make a wish to begin the story ✨
        </p>
      </header>

      {/* 6. MAIN HERO CENTER STAGE: TEDDY BEAR + CAKE WITH INTERACTIVE CANDLE + BABY */}
      <main className="relative z-20 flex-1 w-full flex items-center justify-center max-w-5xl mx-auto px-4 py-2 sm:py-4">
        <div className="flex items-end justify-center gap-3 sm:gap-6 md:gap-10 lg:gap-14 w-full">
          
          {/* LEFT: CUTE WHITE TEDDY BEAR */}
          <div className="flex-shrink-0 w-24 sm:w-36 md:w-48 lg:w-56 pb-2 transition-transform duration-700 hover:scale-105 select-none">
            <img
              src="/assets/frame01_teddy.png"
              alt="Cuddly Teddy Bear"
              className="w-full h-auto drop-shadow-xl animate-floatGentle"
            />
          </div>

          {/* CENTER: 2-TIER CAKE WITH INTERACTIVE CANDLE & FLAME */}
          <div className="relative flex flex-col items-center flex-shrink-0 w-40 sm:w-56 md:w-72 lg:w-84 select-none">
            
            {/* Candle Container positioned directly atop the cake */}
            <div className="relative flex flex-col items-center -mb-2 sm:-mb-3 z-20">
              
              {/* Flame (Visible and wiggling when candle is lit) */}
              {candleLit ? (
                <div className="relative -mb-1.5 sm:-mb-2 animate-flame-wiggle z-30 transition-all duration-500">
                  <img
                    src="/assets/frame01_candle_flame.png"
                    alt="Lit Candle Flame"
                    className="w-7 sm:w-10 md:w-12 h-auto drop-shadow-[0_0_20px_rgba(255,190,40,0.9)]"
                  />
                  {/* Pulsing ambient glow */}
                  <div className="absolute inset-0 bg-gold-400/40 rounded-full blur-sm animate-ping" />
                </div>
              ) : (
                <div className="h-6 sm:h-8" />
              )}

              {/* Number 1 Gold Birthday Candle */}
              <img
                src="/assets/frame01_candle_unlit.png"
                alt="1st Birthday Candle"
                className="w-4 sm:w-5 md:w-6 h-auto drop-shadow-md relative z-10"
              />
            </div>

            {/* 2-Tier Pastel Storybook Birthday Cake */}
            <img
              src="/assets/frame01_cake.png"
              alt="Pastel 1st Birthday Cake"
              className="w-full h-auto drop-shadow-[0_15px_30px_rgba(140,90,50,0.25)] relative z-10"
            />
          </div>

          {/* RIGHT: CUTE BABY CHARACTER */}
          <div className="flex-shrink-0 w-24 sm:w-36 md:w-48 lg:w-56 pb-2 transition-transform duration-700 hover:scale-105 select-none">
            <img
              src="/assets/frame01_baby.png"
              alt="Baby Aiden"
              className="w-full h-auto drop-shadow-xl animate-floatGentle"
              style={{ animationDelay: '1.2s' }}
            />
          </div>
        </div>
      </main>

      {/* 7. BOTTOM INTERACTIVE ACTION CONTROLS */}
      <footer className="relative z-30 pb-4 md:pb-8 px-4 w-full flex flex-col items-center">
        {!hasWished && !isWishing && (
          <button
            onClick={handleMakeAWish}
            className="group relative inline-flex items-center gap-3 px-9 sm:px-12 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-peach-400 via-gold-400 to-dustypink-400 text-white font-serif text-base sm:text-xl font-black tracking-wide shadow-2xl hover:shadow-gold-400/70 hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white cursor-pointer animate-bounceGentle"
          >
            <Wand2 className="w-5 h-5 text-white animate-spin" style={{ animationDuration: '4s' }} />
            <span>MAKE A WISH ✨</span>
            <span className="absolute -inset-1.5 rounded-full bg-gold-400/40 blur-md group-hover:blur-lg transition-all -z-10" />
          </button>
        )}

        {isWishing && (
          <div className="flex items-center gap-2.5 px-7 py-3 rounded-full bg-white/95 border-2 border-gold-300 text-sm md:text-base font-bold text-gold-600 shadow-xl backdrop-blur-md animate-pulse">
            <Heart className="w-5 h-5 fill-dustypink-400 text-dustypink-400 animate-bounce" />
            <span>Lighting the magical birthday candle with love...</span>
          </div>
        )}

        {hasWished && (
          <button
            onClick={handleScrollToStory}
            className="group relative inline-flex items-center gap-3 px-9 sm:px-12 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-500 text-white font-serif text-base sm:text-xl font-black tracking-wide shadow-2xl hover:shadow-gold-300/70 hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white cursor-pointer animate-bloom-scale"
          >
            <span>OPEN MY BIRTHDAY INVITATION ↓</span>
            <ChevronDown className="w-6 h-6 text-white group-hover:translate-y-1 transition-transform" />
            <span className="absolute -inset-1.5 rounded-full bg-peach-400/40 blur-md -z-10" />
          </button>
        )}
      </footer>
    </section>
  );
}
