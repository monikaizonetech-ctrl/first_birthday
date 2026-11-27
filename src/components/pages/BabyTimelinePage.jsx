import React from 'react';
import { Star, Sparkles, Heart, ArrowDown } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

export default function BabyTimelinePage({ data, onScrollToNext }) {
  return (
    <section
      id="timeline"
      className="relative isolate w-full min-h-screen flex flex-col justify-center items-center px-4 py-16 md:py-24 select-none overflow-hidden"
    >
      {/* Rich Responsive Full Background Artwork */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame05_timeline_bg_mob.png" />
        <img
          src="/assets/frame05_timeline_bg_desk.png"
          alt="Timeline Background"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Floating Butterflies Overlay */}
      <div className="absolute top-10 left-8 pointer-events-none opacity-80 animate-floatSlow">
        <img src="/assets/shared_butterflies.png" alt="Butterflies" className="w-28 sm:w-36 drop-shadow-md" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="text-center mb-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sky-100 border border-sky-300 text-xs md:text-sm font-bold tracking-widest text-sky-600 uppercase mb-3 shadow-md">
              <Star className="w-4 h-4 fill-sky-400 text-sky-500" />
              Chapter IV &bull; A Year of Little Wonders
              <Star className="w-4 h-4 fill-sky-400 text-sky-500" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#362725] font-black tracking-tight drop-shadow-sm">
              A Year of Little Wonders
            </h2>
            <p className="font-script text-2xl sm:text-3xl md:text-4xl text-dustypink-400 mt-2">
              Every milestone brought a brand-new adventure into our hearts
            </p>
          </div>
        </ScrollReveal>

        {/* WINDING TIMELINE JOURNEY WITH REAL BABY MILESTONE PHOTOGRAPHS */}
        <div className="relative w-full max-w-5xl">
          
          {/* Vertical Connecting Track */}
          <div className="absolute top-8 bottom-8 left-6 md:left-1/2 md:-translate-x-1/2 w-2 bg-gradient-to-b from-peach-300 via-gold-400 to-dustypink-300 rounded-full shadow-inner z-0" />

          {/* 5 Distinct Milestone Cards */}
          <div className="space-y-12 md:space-y-16 relative z-10">
            {data.milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={milestone.id}
                  className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 pl-12 md:pl-0 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Milestone Pin on the track */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-gold-400 border-3 border-white shadow-xl flex items-center justify-center text-white font-bold text-xs z-20">
                    <Star className="w-4 h-4 fill-white" />
                  </div>

                  {/* Milestone Content Card */}
                  <div className={`w-full md:w-[calc(50%-40px)] ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    <ScrollReveal animation={isEven ? 'slide-left' : 'slide-right'} duration={700}>
                      <div className="p-6 sm:p-8 rounded-[36px] bg-white/95 backdrop-blur-md border-3 border-gold-300 shadow-[0_15px_40px_-10px_rgba(180,120,70,0.2)] hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
                        
                        {/* Milestone Age & Tag Badge */}
                        <div className={`flex items-center gap-2 mb-4 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                          <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-peach-200 to-gold-200 border border-gold-300 text-xs font-black tracking-widest text-[#5C4542] uppercase shadow-sm">
                            {milestone.age}
                          </span>
                          <span className="text-xs font-serif text-dustypink-400 font-bold uppercase tracking-wider">
                            &bull; {milestone.tag}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#362725] mb-2">
                          {milestone.title}
                        </h3>

                        {/* Emotional Caption */}
                        <p className="font-serif italic text-base sm:text-lg text-[#5C4744] leading-relaxed mb-4">
                          "{milestone.quote}"
                        </p>

                        {/* REAL BABY MILESTONE PHOTOGRAPH */}
                        <div className="w-full aspect-square max-w-[260px] mx-auto rounded-2xl overflow-hidden p-1.5 bg-[#FFFDF9] border-2 border-gold-300 shadow-md group-hover:scale-105 transition-transform duration-500">
                          <img
                            src={milestone.image}
                            alt={milestone.title}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>

                      </div>
                    </ScrollReveal>
                  </div>

                  {/* Empty Spacer on Opposite Side for Desktop Layout */}
                  <div className="hidden md:block md:w-[calc(50%-40px)]" />

                </div>
              );
            })}
          </div>

        </div>

        {/* Milestone Note */}
        <p className="text-xs font-sans text-[#7A6A67] mt-10 tracking-wide italic text-center font-medium bg-white/80 px-5 py-1.5 rounded-full border border-gold-200 shadow-sm">
          * Real milestone baby photography (easily customizable for each milestone)
        </p>

        {/* Next Chapter CTA Button */}
        <div className="mt-8">
          <button
            onClick={() => onScrollToNext('celebration')}
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-peach-400 via-gold-400 to-dustypink-400 text-white font-serif font-bold text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
          >
            <span>Party Celebration Details & Countdown</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>

      </div>
    </section>
  );
}
