import React from 'react';
import { Star, Calendar, Sparkles, Smile, Award, Heart, ArrowDown } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

export default function BabyIntroductionPage({ data, onScrollToNext }) {
  return (
    <section
      id="baby"
      className="relative isolate w-full min-h-screen flex flex-col justify-center items-center px-4 py-8 sm:py-12 md:py-16 select-none overflow-hidden"
    >
      {/* Rich Responsive Full Background Artwork (object-cover seamlessly joining pages) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame03_baby_bg_mob.png" />
        <img
          src="/assets/frame03_baby_bg_desk.png"
          alt="Baby Introduction Background"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Floating Butterflies Overlay */}
      <div className="absolute top-8 left-8 pointer-events-none opacity-80 animate-floatSlow">
        <img src="/assets/shared_butterflies.png" alt="Butterflies" className="w-24 sm:w-32 drop-shadow-md" />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto my-auto flex flex-col items-center">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="text-center mb-6 sm:mb-8 max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-100 border border-gold-300 text-xs md:text-sm font-bold tracking-widest text-gold-600 uppercase mb-2 shadow-md">
              <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
              Chapter II &bull; Meet Our Little Star
              <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#362725] font-black tracking-tight drop-shadow-sm">
              Meet Our Little Birthday Star
            </h2>
            <p className="font-script text-xl sm:text-2xl md:text-3xl text-dustypink-400 mt-1">
              "Small hands, tiny feet, endless giggles and a heart full of love."
            </p>
          </div>
        </ScrollReveal>

        {/* LUXURY EDITORIAL / MAGAZINE SPREAD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-center w-full">
          
          {/* LEFT: REAL BABY PHOTOGRAPH IN FLORAL EMBOSSED FRAME */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <ScrollReveal animation="slide-left" duration={800}>
              <div className="relative group p-3 sm:p-5 rounded-[30px] bg-gradient-to-b from-[#FFFDF9] via-[#FFF6EE] to-[#FDF2F4] border-2 sm:border-3 border-gold-400 shadow-[0_15px_40px_-10px_rgba(180,120,70,0.22)] max-w-xs sm:max-w-sm w-full">
                
                {/* Gold Embossed Corner Flourishes */}
                <div className="absolute top-2.5 left-2.5 w-5 h-5 border-t-2 border-l-2 border-gold-500 rounded-tl-md" />
                <div className="absolute top-2.5 right-2.5 w-5 h-5 border-t-2 border-r-2 border-gold-500 rounded-tr-md" />
                <div className="absolute bottom-2.5 left-2.5 w-5 h-5 border-b-2 border-l-2 border-gold-500 rounded-bl-md" />
                <div className="absolute bottom-2.5 right-2.5 w-5 h-5 border-b-2 border-r-2 border-gold-500 rounded-br-md" />

                {/* Real Baby Photograph */}
                <div className="relative overflow-hidden rounded-xl bg-white p-1.5 border-2 border-gold-300 shadow-inner">
                  <img
                    src={data.babyPortraitImage || "/assets/frame03_baby_portrait.png"}
                    alt={`Baby ${data.babyName}`}
                    className="w-full aspect-[4/5] object-cover rounded-lg transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gold Royal Ribbon Badge */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-400 text-white font-serif text-xs font-bold tracking-widest uppercase shadow-lg flex items-center gap-1 border border-white/80 whitespace-nowrap">
                    <Heart className="w-3 h-3 fill-white" />
                    <span>Turning 1 Year Old</span>
                  </div>
                </div>

                {/* Teddy Bear Companion */}
                <div className="absolute -bottom-4 -right-4 w-20 sm:w-28 pointer-events-none animate-teddy-bounce drop-shadow-lg">
                  <img src="/assets/shared_teddy.png" alt="Teddy" className="w-full h-auto" />
                </div>
              </div>

              <p className="text-[11px] font-sans text-[#7A6A67] mt-3 tracking-wide italic text-center font-medium bg-white/80 px-4 py-1 rounded-full border border-gold-200 shadow-sm">
                * Real baby portrait photography
              </p>
            </ScrollReveal>
          </div>

          {/* RIGHT: STORYBOOK PROFILE & CUTE FACTS */}
          <div className="lg:col-span-7 flex flex-col space-y-4 sm:space-y-5">
            <ScrollReveal animation="slide-right" duration={800}>
              
              <div className="p-4 sm:p-6 rounded-2xl bg-[#FFFDF9]/95 backdrop-blur-md border-2 border-gold-300 shadow-lg space-y-3">
                
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-peach-100 border border-peach-300 text-xs uppercase font-bold tracking-wider text-dustypink-600">
                  <Sparkles className="w-3 h-3 text-gold-500 fill-gold-400" />
                  <span>The Star of the Day</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gold-200/70 pb-2.5 gap-1">
                  <span className="text-xs uppercase tracking-widest text-[#7A605D] font-bold">Baby Star Name</span>
                  <span className="font-serif text-2xl sm:text-3xl font-black text-[#362725]">{data.babyName}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gold-200/70 pb-2.5 gap-1">
                  <span className="text-xs uppercase tracking-widest text-[#7A605D] font-bold">Sweet Nickname</span>
                  <span className="font-script text-2xl sm:text-3xl text-dustypink-400 font-bold">{data.nickname}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-xs uppercase tracking-widest text-[#7A605D] font-bold">Date of Birth</span>
                  <div className="flex items-center gap-2 font-serif text-base sm:text-lg font-bold text-[#4A3735]">
                    <Calendar className="w-4 h-4 text-gold-500" />
                    <span>{data.dateOfBirth}</span>
                  </div>
                </div>

              </div>

              {/* Four Illustrated Detail Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                
                <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#FFF5F0] to-[#FFFDF9] border border-peach-300 shadow-sm flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-peach-200 flex items-center justify-center shrink-0 shadow-inner">
                    <Smile className="w-5 h-5 text-peach-500" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider text-[#7A605D] font-bold">Little Giggles</h4>
                    <p className="font-serif text-sm font-bold text-[#362725]">Peek-a-boo & Tickles</p>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#F2F8FD] to-[#FFFDF9] border border-sky-300 shadow-sm flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-200 flex items-center justify-center shrink-0 shadow-inner">
                    <Sparkles className="w-5 h-5 text-sky-500" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider text-[#7A605D] font-bold">Favorite Companion</h4>
                    <p className="font-serif text-sm font-bold text-[#362725]">Honey Teddy Bear</p>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#F4F8F4] to-[#FFFDF9] border border-sage-300 shadow-sm flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-sage-200 flex items-center justify-center shrink-0 shadow-inner">
                    <Award className="w-5 h-5 text-sage-500" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider text-[#7A605D] font-bold">Special Superpower</h4>
                    <p className="font-serif text-sm font-bold text-[#362725]">Melting Hearts Instantly</p>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#FDF8EC] to-[#FFFDF9] border border-gold-300 shadow-sm flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-gold-200 flex items-center justify-center shrink-0 shadow-inner">
                    <Star className="w-5 h-5 text-gold-600 fill-gold-500" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider text-[#7A605D] font-bold">Tiny Adventures</h4>
                    <p className="font-serif text-sm font-bold text-[#362725]">Exploring & Wobbly Steps</p>
                  </div>
                </div>

              </div>

              {/* Next Chapter CTA */}
              <div className="pt-2 text-center lg:text-left">
                <button
                  onClick={() => onScrollToNext('family')}
                  className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-400 hover:from-dustypink-500 hover:to-gold-500 text-white font-serif font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
                >
                  <span>Our Little Family</span>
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
