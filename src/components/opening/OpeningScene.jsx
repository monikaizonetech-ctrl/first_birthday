import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ChevronDown, Wand2, Heart, Sparkles } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';
import HangingBanner from './HangingBanner';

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
      className="relative isolate w-full min-h-[216.78vw] md:min-h-screen flex flex-col items-center justify-between overflow-hidden select-none px-4 pt-2 pb-8 sm:pb-16 md:py-10 bg-[#FDECF2]"
    >
      {/* Embedded parachute & flame animation keyframes */}
      <style>{`
        @keyframes balloonSlowDescend {
          0%, 100% {
            transform: translateY(0px) rotate(-3.5deg) translateX(0px);
          }
          25% {
            transform: translateY(32px) rotate(2.5deg) translateX(4px);
          }
          50% {
            transform: translateY(72px) rotate(-2deg) translateX(1px);
          }
          75% {
            transform: translateY(36px) rotate(2deg) translateX(5px);
          }
        }

        @keyframes balloonSlowAscend {
          0%, 100% {
            transform: translateY(0px) rotate(3.5deg) translateX(0px);
          }
          25% {
            transform: translateY(-32px) rotate(-2.5deg) translateX(-4px);
          }
          50% {
            transform: translateY(-72px) rotate(2deg) translateX(-1px);
          }
          75% {
            transform: translateY(-36px) rotate(-2deg) translateX(-5px);
          }
        }

        @media (min-width: 768px) {
          @keyframes balloonSlowDescend {
            0%, 100% {
              transform: translateY(0px) rotate(-3.5deg) translateX(0px);
            }
            25% {
              transform: translateY(48px) rotate(2.5deg) translateX(6px);
            }
            50% {
              transform: translateY(110px) rotate(-2deg) translateX(2px);
            }
            75% {
              transform: translateY(55px) rotate(2deg) translateX(7px);
            }
          }

          @keyframes balloonSlowAscend {
            0%, 100% {
              transform: translateY(0px) rotate(3.5deg) translateX(0px);
            }
            25% {
              transform: translateY(-48px) rotate(-2.5deg) translateX(-6px);
            }
            50% {
              transform: translateY(-110px) rotate(2deg) translateX(-2px);
            }
            75% {
              transform: translateY(-55px) rotate(-2deg) translateX(-7px);
            }
          }
        }

        .animate-balloon-left {
          animation: balloonSlowDescend 8.5s ease-in-out infinite !important;
          transform-origin: top center;
          will-change: transform;
        }

        .animate-balloon-right {
          animation: balloonSlowAscend 9.2s ease-in-out infinite !important;
          transform-origin: bottom center;
          will-change: transform;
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

        /* Cloud 1: Drifts Left to Right across sky */
        @keyframes cloudDriftLeftToRight {
          0% {
            transform: translateX(-120%) translateY(0px);
            opacity: 0.05;
          }
          8% {
            opacity: 0.85;
          }
          25% {
            transform: translateX(25vw) translateY(-8px);
            opacity: 0.9;
          }
          50% {
            transform: translateX(50vw) translateY(5px);
            opacity: 0.85;
          }
          75% {
            transform: translateX(75vw) translateY(-6px);
            opacity: 0.9;
          }
          92% {
            opacity: 0.85;
          }
          100% {
            transform: translateX(115vw) translateY(0px);
            opacity: 0.05;
          }
        }

        /* Cloud 2: Drifts Right to Left across sky (Crossing Over Cloud 1) */
        @keyframes cloudDriftRightToLeft {
          0% {
            transform: translateX(115vw) translateY(0px);
            opacity: 0.05;
          }
          8% {
            opacity: 0.75;
          }
          25% {
            transform: translateX(75vw) translateY(6px);
            opacity: 0.8;
          }
          50% {
            transform: translateX(50vw) translateY(-5px);
            opacity: 0.75;
          }
          75% {
            transform: translateX(25vw) translateY(8px);
            opacity: 0.8;
          }
          92% {
            opacity: 0.75;
          }
          100% {
            transform: translateX(-120%) translateY(0px);
            opacity: 0.05;
          }
        }

        .animate-cloud-drift-ltr {
          animation: cloudDriftLeftToRight 26s linear infinite !important;
          animation-delay: -5s !important;
          will-change: transform;
        }

        .animate-cloud-drift-rtl {
          animation: cloudDriftRightToLeft 23s linear infinite !important;
          animation-delay: -11s !important;
          will-change: transform;
        }
      `}</style>

      {/* 1. Responsive Storybook Background Artwork (Clean Pink Clouds & Stars Canvas) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0 bg-[#FDECF2]">
        <source media="(max-width: 767px)" srcSet="/assets/frame01_mobile.webp" />
        <img
          src="/assets/frame01_desktop.webp"
          alt="1st Birthday Storybook Background"
          className="w-full h-full object-cover md:object-cover object-center"
        />
      </picture>

      {/* 2. Floating Storybook Cloud 1 - Moving Left to Right across the Sky */}
      <div className="absolute top-10 sm:top-14 md:top-18 left-0 z-10 pointer-events-none animate-cloud-drift-ltr select-none">
        <img
          src="/assets/frame01_cloud.webp"
          alt="Drifting Storybook Cloud 1"
          className="w-48 sm:w-64 md:w-80 lg:w-96 h-auto drop-shadow-md select-none opacity-85"
        />
      </div>

      {/* 3. Floating Storybook Cloud 2 - Moving Right to Left (Crosses Over Cloud 1) */}
      <div className="absolute top-20 sm:top-24 md:top-32 right-0 z-10 pointer-events-none animate-cloud-drift-rtl select-none">
        <img
          src="/assets/frame01_cloud.webp"
          alt="Drifting Storybook Cloud 2"
          className="w-40 sm:w-56 md:w-72 lg:w-88 h-auto drop-shadow-md select-none opacity-75 scale-x-[-1]"
        />
      </div>

      {/* 4. Floating Hot Air Balloon - TOP LEFT (Slowly floats down with gentle sway) */}
      <div className="absolute top-3 sm:top-6 md:top-8 left-3 sm:left-6 md:left-10 lg:left-14 z-30 pointer-events-none drop-shadow-2xl animate-balloon-left">
        <img
          src="/assets/frame01_parachute.webp"
          alt="Floating Hot Air Balloon Top Left"
          className="w-20 sm:w-28 md:w-36 lg:w-44 h-auto"
        />
      </div>

      {/* 5. Floating Hot Air Balloon - BOTTOM RIGHT (Slowly floats up with gentle sway) */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-3 sm:right-6 md:right-10 lg:right-14 z-30 pointer-events-none drop-shadow-2xl animate-balloon-right">
        <img
          src="/assets/frame01_parachute.webp"
          alt="Floating Hot Air Balloon Bottom Right"
          className="w-20 sm:w-28 md:w-36 lg:w-44 h-auto scale-x-[-1]"
        />
      </div>

      {/* 5. TOP HAPPY BIRTHDAY STORYBOOK BUNTING BANNER (Realistic cloth physics with anchored bows) */}
      <header className="relative z-20 mt-[138px] sm:mt-0 pt-1 sm:pt-0 text-center w-full max-w-[760px] mx-auto flex flex-col items-center select-none px-2">
        <HangingBanner />
        
        {/* Subtitle: "Our Little Princess" directly above baby name */}
        <div className="relative z-30 inline-flex items-center justify-center gap-1.5 sm:gap-2 animate-fade-in mt-1.5 sm:mt-2 md:mt-6">
          <span className="text-xs sm:text-sm md:text-base">👑</span>
          <p className="font-script text-xl sm:text-2xl md:text-3xl text-[#D42B6A] font-bold tracking-wider drop-shadow-sm">
            Our Little Princess
          </p>
          <span className="text-xs sm:text-sm md:text-base">👑</span>
        </div>

        {/* Baby Name Banner (larger elegant font) */}
        <div className="relative z-30 inline-flex items-center justify-center animate-fade-in -mt-0.5 sm:mt-0">
          <div className="flex items-center gap-2 sm:gap-3 drop-shadow-[0_2px_10px_rgba(255,255,255,0.95)]">
            <span className="text-lg sm:text-3xl md:text-5xl text-[#E91E63] animate-pulse">✨</span>
            <span className="font-serif font-black text-[48px] sm:text-4xl md:text-5xl lg:text-[76px] leading-tight text-[#8B2643] tracking-wide drop-shadow-[0_3px_12px_rgba(255,182,193,0.85)]">
              {data?.babyName || 'Yazhini'}
            </span>
            <span className="text-lg sm:text-3xl md:text-5xl text-[#E91E63] animate-pulse">✨</span>
          </div>
        </div>
      </header>

      {/* 6. MAIN HERO CENTER STAGE: TEDDY BEAR + CAKE WITH INTERACTIVE CANDLE + BABY */}
      <main className="relative z-20 flex-1 w-full flex items-center justify-center max-w-4xl mx-auto px-2 sm:px-4 my-auto py-2 sm:py-2">
        <div className="flex items-end justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 w-full">
          
          {/* LEFT: CUTE WHITE TEDDY BEAR (80px on mobile) */}
          <div className="flex-shrink-0 w-[80px] sm:w-28 md:w-36 lg:w-40 pb-1 sm:pb-2 transition-transform duration-700 hover:scale-105 select-none">
            <img
              src="/assets/frame01_teddy.webp"
              alt="Cuddly Teddy Bear"
              className="w-full h-auto drop-shadow-lg animate-floatGentle"
            />
          </div>

          {/* CENTER: 2-TIER CAKE WITH INTERACTIVE CANDLE & FLAME (192px on mobile) */}
          <div className="relative flex flex-col items-center flex-shrink-0 w-[192px] sm:w-32 md:w-40 lg:w-48 select-none">
            
            {/* Candle Container positioned directly atop the cake */}
            <div className="relative flex flex-col items-center -mb-2 sm:-mb-2.5 z-20">
              
              {/* Flame (Visible and wiggling when candle is lit) */}
              {candleLit ? (
                <div className="relative -mb-1 sm:-mb-1.5 animate-flame-wiggle z-30 transition-all duration-500">
                  <img
                    src="/assets/frame01_candle_flame.webp"
                    alt="Lit Candle Flame"
                    className="w-5 sm:w-6 md:w-8 h-auto drop-shadow-[0_0_16px_rgba(255,190,40,0.9)]"
                  />
                  {/* Pulsing ambient glow */}
                  <div className="absolute inset-0 bg-gold-400/40 rounded-full blur-sm animate-ping" />
                </div>
              ) : (
                <div className="h-4 sm:h-5" />
              )}

              {/* Number 1 Gold Birthday Candle */}
              <img
                src="/assets/frame01_candle_unlit.webp"
                alt="1st Birthday Candle"
                className="w-3 sm:w-3.5 md:w-4.5 h-auto drop-shadow-md relative z-10"
              />
            </div>

            {/* 2-Tier Pastel Storybook Birthday Cake */}
            <img
              src="/assets/frame01_cake.webp"
              alt="Pastel 1st Birthday Cake"
              className="w-full h-auto drop-shadow-[0_12px_24px_rgba(140,90,50,0.22)] relative z-10"
            />
          </div>

          {/* RIGHT: CUTE BABY CHARACTER (88px on mobile) */}
          <div className="flex-shrink-0 w-[88px] sm:w-28 md:w-36 lg:w-40 pb-1 sm:pb-2 transition-transform duration-700 hover:scale-105 select-none">
            <img
              src="/assets/frame01_baby.webp"
              alt="Baby Aiden"
              className="w-full h-auto drop-shadow-lg animate-floatGentle"
              style={{ animationDelay: '1.2s' }}
            />
          </div>
        </div>
      </main>

      {/* 7. BOTTOM INTERACTIVE ACTION CONTROLS (Compact Reduced Button Size with clearance from bottom UI) */}
      <footer className="relative z-30 pb-2 sm:pb-4 md:pb-6 px-4 w-full flex flex-col items-center">
        {!hasWished && !isWishing && (
          <button
            onClick={handleMakeAWish}
            className="group relative inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-2.5 rounded-full bg-gradient-to-r from-peach-400 via-gold-400 to-dustypink-400 text-white font-serif text-xs sm:text-sm md:text-base font-black tracking-wide shadow-lg hover:shadow-gold-400/70 hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white cursor-pointer animate-bounceGentle whitespace-nowrap"
          >
            <Wand2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white animate-spin" style={{ animationDuration: '4s' }} />
            <span>MAKE A WISH ✨</span>
            <span className="absolute -inset-1 rounded-full bg-gold-400/40 blur-sm group-hover:blur-md transition-all -z-10" />
          </button>
        )}

        {isWishing && (
          <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/95 border-2 border-gold-300 text-xs sm:text-sm font-bold text-gold-600 shadow-md backdrop-blur-md animate-pulse whitespace-nowrap">
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-dustypink-400 text-dustypink-400 animate-bounce" />
            <span>Lighting the magical birthday candle with love...</span>
          </div>
        )}

        {hasWished && (
          <button
            onClick={handleScrollToStory}
            className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 sm:py-2.5 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-500 text-white font-serif text-xs sm:text-sm md:text-base font-black tracking-wide shadow-lg hover:shadow-gold-300/70 hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white cursor-pointer animate-bloom-scale whitespace-nowrap"
          >
            <span>OPEN MY BIRTHDAY INVITATION ↓</span>
            <ChevronDown className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white group-hover:translate-y-1 transition-transform" />
            <span className="absolute -inset-1 rounded-full bg-peach-400/40 blur-sm -z-10" />
          </button>
        )}
      </footer>
    </section>
  );
}
