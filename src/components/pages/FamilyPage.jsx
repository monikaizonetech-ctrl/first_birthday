import React from 'react';
import { Heart, Sparkles, Star, ArrowDown } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';
import ChapterBadge from '../shared/ChapterBadge';

export default function FamilyPage({ data, onScrollToNext }) {
  return (
    <section
      id="family"
      className="relative isolate w-full min-h-[216.67vw] md:min-h-screen flex flex-col justify-center items-center px-3 sm:px-4 py-4 sm:py-12 md:py-16 select-none overflow-hidden bg-[#FDECF2] md:bg-transparent"
    >
      {/* Rich Responsive Full Background Artwork (object-contain on mobile, object-cover on desktop) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame04_family_bg_mob.webp" />
        <img
          src="/assets/frame04_family_bg_desk.webp"
          alt="Family Storybook Background"
          className="w-full h-full object-contain md:object-cover object-center"
        />
      </picture>

      {/* Floating Butterflies Overlay */}
      <div className="absolute top-8 sm:top-12 md:top-[120px] right-6 sm:right-12 pointer-events-none opacity-80 animate-floatSlow">
        <img src="/assets/shared_butterflies.webp" alt="Butterflies" className="w-16 sm:w-32 md:w-36 drop-shadow-md" />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto my-auto flex flex-col items-center">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="text-center mb-2 sm:mb-8 max-w-2xl">
            <ChapterBadge label="Chapter III • Family Love" />
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#362725] font-black tracking-tight drop-shadow-sm">
              Surrounded by Love
            </h2>
            <p className="font-script text-base sm:text-2xl md:text-3xl text-gold-600 mt-0.5 sm:mt-1 leading-snug">
              "One little heart brought our family a million new reasons to smile."
            </p>
          </div>
        </ScrollReveal>

        {/* MAIN BALANCED SPREAD: REAL FAMILY PHOTOSHOOT + PARENTS' LOVE CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-6 md:gap-8 items-center w-full">
          
          {/* LEFT: REAL FAMILY PHOTOGRAPH IN ORNATE FRAME */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <ScrollReveal animation="slide-left" duration={800}>
              <div className="relative p-2 sm:p-6 lg:p-0 rounded-[22px] sm:rounded-[40px] bg-gradient-to-b from-[#FFFDF9] via-[#FDF3F5] to-[#F5ECE0] border-2 sm:border-3 border-gold-400 shadow-[0_20px_50px_-10px_rgba(180,110,80,0.25)] max-w-[235px] sm:max-w-md lg:max-w-none lg:w-[460px] lg:h-[390px] flex items-center justify-center mx-auto">
                
                {/* Inner Real Family Photo Window */}
                <div className="relative rounded-xl sm:rounded-3xl overflow-hidden bg-white p-1 sm:p-2.5 lg:p-1.5 border-2 border-gold-300 shadow-inner w-full h-full flex items-center justify-center">
                  <img
                    src={data.familyImage || "/assets/frame04_family_photo.webp"}
                    alt="Loving Family Portrait"
                    className="w-full h-full aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto object-cover object-top rounded-lg sm:rounded-2xl shadow-md"
                  />

                  {/* Ribbon Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 px-3.5 py-1 rounded-full border-2 border-gold-300 shadow-lg hidden lg:flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-dustypink-400 fill-dustypink-400" />
                    <span className="font-serif text-xs sm:text-sm font-bold text-[#362725]">Our Whole World</span>
                  </div>
                </div>

                {/* Cute Teddy Bear Guardian */}
                <div className="absolute -bottom-3 -left-3 sm:-bottom-5 sm:-left-5 w-12 sm:w-28 pointer-events-none animate-floatGentle drop-shadow-xl z-10">
                  <img src="/assets/shared_teddy.webp" alt="Teddy" className="w-full h-auto" />
                </div>
              </div>

              <p className="text-[10px] sm:text-xs font-sans text-[#7A6A67] mt-1.5 sm:mt-3 tracking-wide italic text-center font-medium bg-white/80 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full border border-gold-200 shadow-sm">
                * Real family photography
              </p>
            </ScrollReveal>
          </div>

          {/* RIGHT: MOMMY & DADDY STORYBOOK CARDS */}
          <div className="lg:col-span-6 flex flex-col space-y-2 sm:space-y-5 lg:space-y-0">
            <ScrollReveal animation="slide-right" duration={800}>
              
              {/* Mommy Card */}
              <div className="p-2.5 sm:p-5 rounded-xl sm:rounded-3xl bg-gradient-to-r from-[#FFF5F7] to-[#FFFDF9] border-2 border-dustypink-300 shadow-md flex items-center gap-2.5 sm:gap-4 hover:shadow-lg transition-shadow mb-2 lg:m-[3px] lg:mb-3.5">
                <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-dustypink-200 flex items-center justify-center text-lg sm:text-3xl shrink-0 shadow-inner">
                  🌸
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-dustypink-500 font-bold">Loving Mommy</span>
                  <h3 className="font-serif text-base sm:text-2xl font-black text-[#362725] leading-tight">{data.motherName}</h3>
                  <p className="font-serif italic text-[11px] sm:text-sm text-[#6E5552] mt-0.5 leading-snug">
                    "The warmest hugs, sweet bedtime lullabies, and endless gentle kisses."
                  </p>
                </div>
              </div>

              {/* Daddy Card */}
              <div className="p-2.5 sm:p-5 rounded-xl sm:rounded-3xl bg-gradient-to-r from-[#F0F7FD] to-[#FFFDF9] border-2 border-sky-300 shadow-md flex items-center gap-2.5 sm:gap-4 hover:shadow-lg transition-shadow mb-2 lg:m-[3px] lg:mb-3.5">
                <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-sky-200 flex items-center justify-center text-lg sm:text-3xl shrink-0 shadow-inner">
                  ⭐
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-sky-500 font-bold">Proud Daddy</span>
                  <h3 className="font-serif text-base sm:text-2xl font-black text-[#362725] leading-tight">{data.fatherName}</h3>
                  <p className="font-serif italic text-[11px] sm:text-sm text-[#6E5552] mt-0.5 leading-snug">
                    "The strongest shoulders, joyful airplane rides, and silly morning giggles."
                  </p>
                </div>
              </div>

              {/* Family Dedication Note */}
              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-sage-50/95 border-2 border-sage-300 text-center shadow-sm lg:m-[3px]">
                <p className="font-serif italic text-[11px] sm:text-base text-[#3E5244] leading-snug sm:leading-relaxed">
                  "To our beloved {data.babyName}: You are the dream we wished upon a star for, and every day with you is a blessing beyond measure."
                </p>
              </div>

              {/* Next Chapter CTA Button */}
              <div className="pt-2 text-center lg:text-left lg:mt-3">
                <button
                  onClick={() => onScrollToNext('timeline')}
                  className="inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-2 sm:py-3 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-400 hover:from-dustypink-500 hover:to-gold-500 text-white font-serif font-bold text-xs sm:text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
                >
                  <span>A Year of Little Wonders (Timeline)</span>
                  <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-bounce" />
                </button>
              </div>

            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
