import React from 'react';
import { Star, Calendar, Sparkles, Smile, Award, Heart, ArrowDown } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';
import ChapterBadge from '../shared/ChapterBadge';

export default function BabyIntroductionPage({ data, onScrollToNext }) {
  return (
    <section
      id="baby"
      className="relative isolate w-full min-h-[177.68vw] md:min-h-screen flex flex-col justify-center items-center px-3 sm:px-4 py-4 sm:py-12 md:py-16 select-none overflow-hidden bg-[#FDECF2] md:bg-transparent"
    >
      {/* Rich Responsive Full Background Artwork (object-contain on mobile, object-cover on desktop) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame03_baby_bg_mob.webp" />
        <img
          src="/assets/frame03_baby_bg_desk.webp"
          alt="Baby Introduction Background"
          className="w-full h-full object-contain md:object-cover object-center"
        />
      </picture>

      {/* Floating Butterflies Overlay */}
      <div className="absolute top-8 left-8 pointer-events-none opacity-80 animate-floatSlow">
        <img src="/assets/shared_butterflies.webp" alt="Butterflies" className="w-16 sm:w-32 drop-shadow-md" />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto my-auto flex flex-col items-center">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="text-center mb-2 sm:mb-8 max-w-xl">
            <ChapterBadge label="Chapter II • Meet Our Little Star" />
            <h2 className="font-serif text-xl sm:text-4xl md:text-5xl text-[#362725] font-black tracking-tight drop-shadow-sm">
              Meet Our Little Birthday Star
            </h2>
            <p className="font-script text-base sm:text-2xl md:text-3xl text-dustypink-400 mt-0.5 sm:mt-1 leading-snug">
              "Small hands, tiny feet, endless giggles and a heart full of love."
            </p>
          </div>
        </ScrollReveal>

        {/* LUXURY EDITORIAL / MAGAZINE SPREAD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-6 md:gap-10 items-center w-full">
          
          {/* LEFT: REAL BABY PHOTOGRAPH IN FLORAL EMBOSSED FRAME */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <ScrollReveal animation="slide-left" duration={800}>
              <div className="relative group p-2 sm:p-5 rounded-[22px] sm:rounded-[30px] bg-gradient-to-b from-[#FFFDF9] via-[#FFF6EE] to-[#FDF2F4] border-2 sm:border-3 border-gold-400 shadow-[0_15px_40px_-10px_rgba(180,120,70,0.22)] max-w-[165px] sm:max-w-sm w-full mx-auto">
                
                {/* Gold Embossed Corner Flourishes */}
                <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 w-3.5 h-3.5 sm:w-5 sm:h-5 border-t-2 border-l-2 border-gold-500 rounded-tl-md" />
                <div className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 w-3.5 h-3.5 sm:w-5 sm:h-5 border-t-2 border-r-2 border-gold-500 rounded-tr-md" />
                <div className="absolute bottom-1.5 left-1.5 sm:bottom-2.5 sm:left-2.5 w-3.5 h-3.5 sm:w-5 sm:h-5 border-b-2 border-l-2 border-gold-500 rounded-bl-md" />
                <div className="absolute bottom-1.5 right-1.5 sm:bottom-2.5 sm:right-2.5 w-3.5 h-3.5 sm:w-5 sm:h-5 border-b-2 border-r-2 border-gold-500 rounded-br-md" />

                {/* Real Baby Photograph */}
                <div className="relative overflow-hidden rounded-xl bg-white p-1 sm:p-1.5 border-2 border-gold-300 shadow-inner">
                  <img
                    src={data.babyPortraitImage || "/assets/frame03_baby_portrait.webp"}
                    alt={`Baby ${data.babyName}`}
                    className="w-full aspect-square sm:aspect-[4/5] object-cover rounded-lg transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gold Royal Ribbon Badge */}
                  <div className="absolute bottom-1.5 sm:bottom-3 left-1/2 -translate-x-1/2 px-2 sm:px-4 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-400 text-white font-serif text-[8px] sm:text-xs font-bold tracking-wider sm:tracking-widest uppercase shadow-lg flex items-center gap-1 border border-white/80 whitespace-nowrap">
                    <Heart className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-white" />
                    <span>Turning 1 Year Old</span>
                  </div>
                </div>

                {/* Teddy Bear Companion */}
                <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 w-12 sm:w-28 pointer-events-none animate-teddy-bounce drop-shadow-lg">
                  <img src="/assets/shared_teddy.webp" alt="Teddy" className="w-full h-auto" />
                </div>
              </div>

              <p className="text-[10px] sm:text-[11px] font-sans text-[#7A6A67] mt-1.5 sm:mt-3 tracking-wide italic text-center font-medium bg-white/80 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full border border-gold-200 shadow-sm">
                * Real baby portrait photography
              </p>
            </ScrollReveal>
          </div>

          {/* RIGHT: STORYBOOK PROFILE & CUTE FACTS */}
          <div className="lg:col-span-7 flex flex-col space-y-2 sm:space-y-5">
            <ScrollReveal animation="slide-right" duration={800}>
              
              <div className="p-2.5 sm:p-6 rounded-2xl bg-[#FFFDF9]/95 backdrop-blur-md border-2 border-gold-300 shadow-lg space-y-1 sm:space-y-3">
                
                <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-peach-100 border border-peach-300 text-[10px] sm:text-xs uppercase font-bold tracking-wider text-dustypink-600">
                  <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gold-500 fill-gold-400" />
                  <span>The Star of the Day</span>
                </div>

                <div className="flex flex-row items-center justify-between border-b border-gold-200/70 pb-1 sm:pb-2.5 gap-1">
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#7A605D] font-bold">Baby Star Name</span>
                  <span className="font-serif text-lg sm:text-3xl font-black text-[#362725]">{data.babyName}</span>
                </div>

                <div className="flex flex-row items-center justify-between border-b border-gold-200/70 pb-1 sm:pb-2.5 gap-1">
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#7A605D] font-bold">Sweet Nickname</span>
                  <span className="font-script text-lg sm:text-3xl text-dustypink-400 font-bold">{data.nickname}</span>
                </div>

                <div className="flex flex-row items-center justify-between gap-1">
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#7A605D] font-bold">Date of Birth</span>
                  <div className="flex items-center gap-1.5 sm:gap-2 font-serif text-xs sm:text-lg font-bold text-[#4A3735]">
                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-500" />
                    <span>{data.dateOfBirth}</span>
                  </div>
                </div>

              </div>

              {/* Four Illustrated Detail Cards */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-3 mt-1.5 sm:mt-3">
                
                <div className="p-2 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#FFF5F0] to-[#FFFDF9] border border-peach-300 shadow-sm flex items-center gap-2 sm:gap-2.5">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-peach-200 flex items-center justify-center shrink-0 shadow-inner">
                    <Smile className="w-4 h-4 sm:w-5 sm:h-5 text-peach-500" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[#7A605D] font-bold leading-tight">Little Giggles</h4>
                    <p className="font-serif text-[11px] sm:text-sm font-bold text-[#362725] leading-tight">Peek-a-boo & Tickles</p>
                  </div>
                </div>

                <div className="p-2 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#F2F8FD] to-[#FFFDF9] border border-sky-300 shadow-sm flex items-center gap-2 sm:gap-2.5">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-sky-200 flex items-center justify-center shrink-0 shadow-inner">
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-sky-500" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[#7A605D] font-bold leading-tight">Favorite Companion</h4>
                    <p className="font-serif text-[11px] sm:text-sm font-bold text-[#362725] leading-tight">Honey Teddy Bear</p>
                  </div>
                </div>

                <div className="p-2 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#F4F8F4] to-[#FFFDF9] border border-sage-300 shadow-sm flex items-center gap-2 sm:gap-2.5">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-sage-200 flex items-center justify-center shrink-0 shadow-inner">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5 text-sage-500" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[#7A605D] font-bold leading-tight">Special Superpower</h4>
                    <p className="font-serif text-[11px] sm:text-sm font-bold text-[#362725] leading-tight">Melting Hearts Instantly</p>
                  </div>
                </div>

                <div className="p-2 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#FDF8EC] to-[#FFFDF9] border border-gold-300 shadow-sm flex items-center gap-2 sm:gap-2.5">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gold-200 flex items-center justify-center shrink-0 shadow-inner">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-gold-600 fill-gold-500" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[#7A605D] font-bold leading-tight">Tiny Adventures</h4>
                    <p className="font-serif text-[11px] sm:text-sm font-bold text-[#362725] leading-tight">Exploring & Wobbly Steps</p>
                  </div>
                </div>

              </div>

              {/* Next Chapter CTA */}
              <div className="pt-1.5 sm:pt-2 text-center lg:text-left">
                <button
                  onClick={() => onScrollToNext('family')}
                  className="inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-2 sm:py-3 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-400 hover:from-dustypink-500 hover:to-gold-500 text-white font-serif font-bold text-xs sm:text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
                >
                  <span>Our Little Family</span>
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
