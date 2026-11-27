import React from 'react';
import { Heart, Sparkles, Star, ArrowDown } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

export default function FamilyPage({ data, onScrollToNext }) {
  return (
    <section
      id="family"
      className="relative isolate w-full min-h-screen flex flex-col justify-center items-center px-4 py-8 sm:py-12 md:py-16 select-none overflow-hidden"
    >
      {/* Rich Responsive Full Background Artwork (object-cover seamlessly joining pages) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame04_family_bg_mob.png" />
        <img
          src="/assets/frame04_family_bg_desk.png"
          alt="Family Storybook Background"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Floating Butterflies Overlay */}
      <div className="absolute top-8 sm:top-12 right-6 sm:right-12 pointer-events-none opacity-80 animate-floatSlow">
        <img src="/assets/shared_butterflies.png" alt="Butterflies" className="w-24 sm:w-32 md:w-36 drop-shadow-md" />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto my-auto flex flex-col items-center">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="text-center mb-6 sm:mb-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dustypink-100 border border-dustypink-300 text-xs md:text-sm font-bold tracking-widest text-dustypink-500 uppercase mb-2 shadow-md">
              <Heart className="w-4 h-4 fill-dustypink-400 text-dustypink-400" />
              Chapter III &bull; Family Love
              <Heart className="w-4 h-4 fill-dustypink-400 text-dustypink-400" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#362725] font-black tracking-tight drop-shadow-sm">
              Surrounded by Love
            </h2>
            <p className="font-script text-xl sm:text-2xl md:text-3xl text-gold-600 mt-1">
              "One little heart brought our family a million new reasons to smile."
            </p>
          </div>
        </ScrollReveal>

        {/* MAIN BALANCED SPREAD: REAL FAMILY PHOTOSHOOT + PARENTS' LOVE CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center w-full">
          
          {/* LEFT: REAL FAMILY PHOTOGRAPH IN ORNATE FRAME */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <ScrollReveal animation="slide-left" duration={800}>
              <div className="relative p-4 sm:p-6 rounded-[32px] sm:rounded-[40px] bg-gradient-to-b from-[#FFFDF9] via-[#FDF3F5] to-[#F5ECE0] border-2 sm:border-3 border-gold-400 shadow-[0_20px_50px_-10px_rgba(180,110,80,0.25)] max-w-sm sm:max-w-md w-full">
                
                {/* Inner Real Family Photo Window */}
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white p-2 sm:p-2.5 border-2 border-gold-300 shadow-inner">
                  <img
                    src={data.familyImage || "/assets/frame04_family_photo.png"}
                    alt="Loving Family Portrait"
                    className="w-full aspect-[4/3] object-cover rounded-xl sm:rounded-2xl shadow-md"
                  />

                  {/* Ribbon Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 px-3.5 py-1 rounded-full border-2 border-gold-300 shadow-lg flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-dustypink-400 fill-dustypink-400" />
                    <span className="font-serif text-xs sm:text-sm font-bold text-[#362725]">Our Whole World</span>
                  </div>
                </div>

                {/* Cute Teddy Bear Guardian */}
                <div className="absolute -bottom-5 -left-5 w-20 sm:w-28 pointer-events-none animate-floatGentle drop-shadow-xl">
                  <img src="/assets/shared_teddy.png" alt="Teddy" className="w-full h-auto" />
                </div>
              </div>

              <p className="text-xs font-sans text-[#7A6A67] mt-3 tracking-wide italic text-center font-medium bg-white/80 px-4 py-1 rounded-full border border-gold-200 shadow-sm">
                * Real family photography (easily personalized with your family picture)
              </p>
            </ScrollReveal>
          </div>

          {/* RIGHT: MOMMY & DADDY STORYBOOK CARDS */}
          <div className="lg:col-span-6 flex flex-col space-y-4 sm:space-y-5">
            <ScrollReveal animation="slide-right" duration={800}>
              
              {/* Mommy Card */}
              <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#FFF5F7] to-[#FFFDF9] border-2 border-dustypink-300 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-dustypink-200 flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-inner">
                  🌸
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs uppercase tracking-widest text-dustypink-500 font-bold">Loving Mommy</span>
                  <h3 className="font-serif text-xl sm:text-2xl font-black text-[#362725]">{data.motherName}</h3>
                  <p className="font-serif italic text-xs sm:text-sm text-[#6E5552] mt-0.5">
                    "The warmest hugs, sweet bedtime lullabies, and endless gentle kisses."
                  </p>
                </div>
              </div>

              {/* Daddy Card */}
              <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#F0F7FD] to-[#FFFDF9] border-2 border-sky-300 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-sky-200 flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-inner">
                  ⭐
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs uppercase tracking-widest text-sky-500 font-bold">Proud Daddy</span>
                  <h3 className="font-serif text-xl sm:text-2xl font-black text-[#362725]">{data.fatherName}</h3>
                  <p className="font-serif italic text-xs sm:text-sm text-[#6E5552] mt-0.5">
                    "The strongest shoulders, joyful airplane rides, and silly morning giggles."
                  </p>
                </div>
              </div>

              {/* Family Dedication Note */}
              <div className="p-4 rounded-xl sm:rounded-2xl bg-sage-50/95 border-2 border-sage-300 text-center shadow-sm">
                <p className="font-serif italic text-sm sm:text-base text-[#3E5244] leading-relaxed">
                  "To our beloved {data.babyName}: You are the dream we wished upon a star for, and every day with you is a blessing beyond measure."
                </p>
              </div>

              {/* Next Chapter CTA Button */}
              <div className="pt-2 text-center lg:text-left">
                <button
                  onClick={() => onScrollToNext('timeline')}
                  className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-400 hover:from-dustypink-500 hover:to-gold-500 text-white font-serif font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
                >
                  <span>A Year of Little Wonders (Timeline)</span>
                  <ArrowDown className="w-4 h-4 animate-bounce" />
                </button>
              </div>

            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
