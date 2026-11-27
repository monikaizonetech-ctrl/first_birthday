import React from 'react';
import { Heart, Sparkles, Star, RotateCcw, ArrowUp } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

export default function ThankYouPage({ data, onRestart, onScrollToTop }) {
  return (
    <section
      id="thankyou"
      className="relative isolate w-full min-h-screen flex flex-col justify-center items-center px-4 py-16 md:py-24 select-none overflow-hidden"
    >
      {/* Rich Responsive Full Background Artwork */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame08_thankyou_bg_mob.png" />
        <img
          src="/assets/frame08_thankyou_bg_desk.png"
          alt="Thank You Background"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Floating Butterflies Overlay */}
      <div className="absolute top-12 left-10 pointer-events-none opacity-85 animate-floatSlow">
        <img src="/assets/shared_butterflies.png" alt="Butterflies" className="w-28 sm:w-36 drop-shadow-md" />
      </div>

      {/* Floating Balloons Rising */}
      <div className="absolute top-8 right-10 md:right-24 pointer-events-none opacity-85 animate-float-slow">
        <img src="/assets/frame08_thankyou_balloon_exit.png" alt="Floating Balloons" className="w-28 sm:w-44 md:w-56 drop-shadow-xl" />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto flex flex-col items-center text-center">
        
        {/* Storybook Ending Card */}
        <ScrollReveal animation="fade-up" duration={800}>
          <div className="relative w-full bg-[#FFFDF9]/95 backdrop-blur-xl rounded-[44px] p-6 sm:p-12 md:p-16 border-3 border-gold-400 shadow-[0_25px_60px_-15px_rgba(180,110,60,0.3)] flex flex-col items-center overflow-hidden">
            
            {/* Chapter Seven Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold-100 border border-gold-300 text-xs md:text-sm font-bold tracking-widest text-gold-600 uppercase mb-4 shadow-sm">
              <Sparkles className="w-4 h-4 text-gold-500 fill-gold-400" />
              Chapter VII &bull; With Sincere Gratitude
              <Sparkles className="w-4 h-4 text-gold-500 fill-gold-400" />
            </div>

            {/* Title */}
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#362725] font-black tracking-tight leading-tight mb-6">
              Thank You for Being Part of <br />
              <span className="font-script text-dustypink-400 font-normal text-6xl sm:text-7xl md:text-8xl">
                Our Little Story!
              </span>
            </h2>

            {/* REAL BABY PHOTOGRAPH + CUTE TEDDY BEAR COMPANION */}
            <div className="relative flex items-end justify-center gap-4 sm:gap-10 my-4">
              
              {/* Real Baby Photograph in Royal Round Frame */}
              <div className="relative w-40 sm:w-56 md:w-64 z-10 p-2.5 rounded-full bg-gradient-to-tr from-gold-300 via-peach-200 to-dustypink-300 border-3 border-gold-400 shadow-2xl">
                <div className="w-full aspect-square rounded-full overflow-hidden border-2 border-white shadow-inner bg-white">
                  <img
                    src={data.thankYouBabyImage || "/assets/frame08_thankyou_baby.png"}
                    alt={`${data.babyName} Smiling`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Teddy Companion */}
              <div className="w-28 sm:w-44 md:w-52 -ml-8 -mb-2 z-20 animate-teddy-bounce drop-shadow-2xl">
                <img
                  src="/assets/frame08_thankyou_teddy.png"
                  alt="Teddy Waving"
                  className="w-full h-auto"
                />
              </div>

            </div>

            {/* Floral Base Garland */}
            <div className="w-full max-w-sm sm:max-w-md -mt-4 mb-6">
              <img src="/assets/shared_flowers.png" alt="Flowers" className="w-full h-auto drop-shadow-sm opacity-90" />
            </div>

            {/* Emotional Thank You Message */}
            <div className="space-y-4 font-serif text-lg sm:text-xl md:text-2xl text-[#523F3D] max-w-2xl leading-relaxed">
              <p>
                "One tiny star, one big year, and a lifetime of beautiful memories ahead."
              </p>
              <p className="text-[#6E5552] italic font-medium">
                Thank you for filling our little world with love, blessings and happiness.
              </p>
            </div>

            {/* Closing Signature */}
            <div className="mt-8 pt-6 border-t-2 border-gold-200/70 flex flex-col items-center w-full max-w-md">
              <span className="font-serif italic text-base text-[#7A605D] font-medium">With Endless Love,</span>
              <h3 className="font-script text-4xl sm:text-5xl text-gold-600 font-bold mt-1">
                Our Little Birthday Star & Family
              </h3>
              <p className="font-serif text-base text-[#7A605D] font-semibold mt-1">
                ({data.babyName}, {data.motherName} & {data.fatherName})
              </p>
            </div>

            {/* Action Buttons: Replay Magic & Scroll to Top */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onRestart}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-peach-400 via-gold-400 to-peach-400 hover:from-peach-500 hover:to-gold-500 text-white font-serif font-bold text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay the Magic ✨</span>
              </button>

              <button
                onClick={onScrollToTop}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-cream-100 text-[#362725] font-serif font-bold text-sm border-2 border-gold-300 shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <ArrowUp className="w-4 h-4 text-gold-600" />
                <span>Back to Opening</span>
              </button>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
