import React from 'react';
import { Sparkles, Heart, Star, BookOpen, ArrowDown } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

export default function WelcomePage({ data, onScrollToNext }) {
  return (
    <section
      id="welcome"
      className="relative isolate w-full min-h-screen flex flex-col justify-center items-center px-4 py-8 sm:py-12 lg:py-6 select-none overflow-hidden"
    >
      {/* Rich Responsive Full-Canvas Background Artwork (object-cover seamlessly joining pages) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame02_welcome_bg_mob.png" />
        <img
          src="/assets/frame02_welcome_bg_desk.png"
          alt="Welcome Storybook Background"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Floating Butterflies Overlay */}
      <div className="absolute top-6 sm:top-10 right-6 sm:right-12 pointer-events-none opacity-80 animate-floatSlow">
        <img src="/assets/shared_butterflies.png" alt="Butterflies" className="w-24 sm:w-32 md:w-40 drop-shadow-md" />
      </div>

      {/* Main Storybook Spread: Seamless borderless card on mobile, luxury card on sm+ */}
      <div className="relative z-10 max-w-xl md:max-w-2xl lg:max-w-6xl xl:max-w-7xl w-full mx-auto my-auto">
        <ScrollReveal animation="fade-up" duration={800}>
          <div className="relative rounded-[28px] sm:rounded-[36px] lg:rounded-[40px]
bg-transparent
backdrop-blur-none
border-0
shadow-none
p-2 sm:p-7 lg:px-10 lg:py-6
overflow-hidden">

            {/* Top Chapter Tag: Centered on mobile, split justify-between on sm+ screens */}
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between border-b border-gold-200/80 pb-2 sm:pb-3 mb-3.5 sm:mb-5 lg:mb-4 gap-2">
              <div className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-peach-100 border border-peach-300 text-[11px] sm:text-xs md:text-sm font-bold tracking-widest text-[#5C4542] uppercase shadow-sm mx-auto sm:mx-0">
                <BookOpen className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                <span>Chapter I &bull; Welcome to Our Story</span>
              </div>

            </div>

            {/* Split Composition: Left Baby Portrait in Frame, Right Story Prose */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-center">

              {/* LEFT: REAL BABY PHOTOGRAPH IN LUXURY FLORAL FRAME + TEDDY + GIFT */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div className="relative w-full max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-[400px] p-3 sm:p-4 lg:p-3.5 rounded-[24px] sm:rounded-[28px] bg-gradient-to-b from-[#FFF5ED] via-[#FFFDF9] to-[#FDF0F3] border-2 sm:border-3 border-gold-400 shadow-xl">

                  {/* Photo Title Ribbon */}
                  <div className="w-full flex justify-center mb-1.5 sm:mb-2">
                    <span className="font-script text-xl sm:text-2xl text-gold-600 font-bold tracking-wider">
                      ✨ Our Little Miracle ✨
                    </span>
                  </div>

                  {/* Real Baby Portrait Frame */}
                  <div className="relative rounded-2xl overflow-hidden border-2 border-gold-300 shadow-inner bg-white">
                    <img
                      src={data.welcomeBabyImage || "/assets/frame02_welcome_baby.png"}
                      alt={data.babyName}
                      className="w-full aspect-[4/5] lg:aspect-[1.15/1] object-cover rounded-xl"
                    />

                    {/* Cute Teddy Sitting neatly in lower-left corner without hiding baby image */}
                    <div className="absolute -bottom-1 -left-1 w-12 sm:w-16 md:w-18 lg:w-20 pointer-events-none animate-teddy-bounce drop-shadow-lg z-10">
                      <img src="/assets/shared_teddy.png" alt="Teddy" className="w-full h-auto" />
                    </div>
                  </div>

                  {/* Golden Birthday Gift Box with Ribbon / Garland */}
                  <div className="w-full flex justify-center -mt-2 relative z-20">
                    <img src="/assets/shared_flowers.png" alt="Gift & Flowers" className="w-36 sm:w-44 md:w-48 h-auto drop-shadow-md" />
                  </div>
                </div>
              </div>

              {/* RIGHT: STORYBOOK PROSE & CALL-TO-ACTION */}
              <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-3 sm:space-y-4 lg:space-y-3">

                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl text-[#362725] font-black tracking-tight leading-tight">
                  "Once Upon a{' '}
                  <span className="font-script text-dustypink-400 font-normal text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl inline-block">
                    Time..."
                  </span>
                </h2>

                <div className="space-y-2 sm:space-y-3 lg:space-y-2.5 font-serif text-sm sm:text-base md:text-lg text-[#523F3D] leading-relaxed max-w-xl lg:max-w-2xl">
                  <p>
                    A tiny little miracle named <strong className="text-gold-600 font-black">{data.babyName}</strong> came into our world, filling every single room with sweet laughter, joyful smiles and boundless happiness.
                  </p>
                  <p className="text-[#6E5552] italic font-medium">
                    Three hundred and sixty-five days of pure wonder later, our little sunshine is turning{' '}
                    <strong className="font-serif not-italic text-dustypink-400 font-black text-xl sm:text-2xl md:text-3xl">ONE!</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-0.5 sm:pt-1">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-dustypink-400 text-dustypink-400 animate-pulse" />
                  <span className="font-script text-lg sm:text-xl md:text-2xl text-gold-600 font-semibold">
                    Turn the page to see our little star's story...
                  </span>
                </div>

                {/* Continue Scroll Indicator Button */}
                <div className="pt-1 sm:pt-2">
                  <button
                    onClick={() => onScrollToNext('baby')}
                    className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-peach-400 via-gold-400 to-peach-400 hover:from-peach-500 hover:to-gold-500 text-white font-serif font-bold text-xs sm:text-sm md:text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
                  >
                    <span>Meet the Birthday Star</span>
                    <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-bounce" />
                  </button>
                </div>

              </div>

            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
