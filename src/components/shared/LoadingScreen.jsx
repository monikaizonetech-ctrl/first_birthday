import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { invitationData } from '../../data/invitationData';
import BabyGrowthIcon, { getBabyStage } from './BabyGrowthIcon';

const SHARED_ASSETS = [
  '/assets/frame01_parachute.webp',
  '/assets/frame01_cloud.webp',
  '/assets/frame01_teddy.webp',
  '/assets/frame01_cake.webp',
  '/assets/frame01_baby.webp',
  '/assets/frame01_candle_flame.webp',
  '/assets/frame01_candle_unlit.webp',
  '/assets/hbd_banner.webp',
  '/assets/shared_butterflies.webp',
  '/assets/shared_teddy.webp',
  '/assets/shared_flowers.webp',
  '/assets/frame08_thankyou_teddy.webp',
  '/assets/frame08_thankyou_balloon_exit.webp',
  '/assets/Hibiscus Blossom Bouquet Cutout.webp',
];

const DESKTOP_BACKGROUNDS = [
  '/assets/frame01_desktop.webp',
  '/assets/frame02_welcome_bg_desk.webp',
  '/assets/frame03_baby_bg_desk.webp',
  '/assets/frame04_family_bg_desk.webp',
  '/assets/frame05_timeline_bg_desk.webp',
  '/assets/frame06_celebration_bg_desk.webp',
  '/assets/frame07_gallery_bg_desk.webp',
  '/assets/frame08_thankyou_bg_desk.webp',
];

const MOBILE_BACKGROUNDS = [
  '/assets/frame01_mobile.webp',
  '/assets/frame02_welcome_bg_mob.webp',
  '/assets/frame03_baby_bg_mob.webp',
  '/assets/frame04_family_bg_mob.webp',
  '/assets/frame05_timeline_bg_mob.webp',
  '/assets/frame06_celebration_bg_mob.webp',
  '/assets/frame07_gallery_bg_mob.webp',
  '/assets/frame08_thankyou_bg_mob.webp',
];

function getAssetsToPreload() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const backgrounds = isMobile ? MOBILE_BACKGROUNDS : DESKTOP_BACKGROUNDS;

  const dataImages = [
    invitationData.welcomeBabyImage,
    invitationData.babyPortraitImage,
    invitationData.familyImage,
    ...(invitationData.milestones || []).map((m) => m.image),
    ...(invitationData.galleryImages || []).map((g) => g.src),
  ].filter(Boolean);

  return Array.from(new Set([...backgrounds, ...SHARED_ASSETS, ...dataImages]));
}

export default function LoadingScreen({ onLoaded }) {
  const [loadedCount, setLoadedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const assets = getAssetsToPreload();
    const total = assets.length;
    setTotalCount(total);

    let completed = 0;
    let finished = false;

    const finishLoading = async () => {
      if (finished || !isMounted) return;
      finished = true;
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore font readiness errors
      }
      if (!isMounted) return;
      setProgress(100);
      setIsExiting(true);
      setTimeout(() => {
        if (isMounted) onLoaded();
      }, 420);
    };

    const markOneDone = () => {
      if (!isMounted || finished) return;
      completed += 1;
      setLoadedCount(completed);
      const pct = Math.min(Math.round((completed / total) * 100), 100);
      setProgress(pct);
      if (completed >= total) {
        finishLoading();
      }
    };

    assets.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(markOneDone);
        } else {
          markOneDone();
        }
      };
      img.onerror = markOneDone;
      img.src = src;
    });

    // Generous 30s safety fallback only if a network request stalls indefinitely
    const safetyTimer = setTimeout(finishLoading, 30000);

    return () => {
      isMounted = false;
      clearTimeout(safetyTimer);
    };
  }, [onLoaded]);

  const stage = getBabyStage(progress);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream-100 text-[#4A3E3D] px-6 select-none overflow-hidden transition-opacity duration-400 ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background soft ambient glowing circles */}
      <div className="absolute w-96 h-96 rounded-full bg-peach-100/60 blur-3xl -top-20 -left-20 animate-pulse pointer-events-none" />
      <div className="absolute w-96 h-96 rounded-full bg-sky-100/60 blur-3xl -bottom-20 -right-20 animate-pulse pointer-events-none" />

      {/* Center Storybook Preloader Card */}
      <div className="relative z-10 flex flex-col items-center max-w-sm w-full text-center p-7 sm:p-8 rounded-3xl bg-white/85 border-2 border-gold-300/60 shadow-xl backdrop-blur-md">
        {/* Animated Baby Growth Progress Icon */}
        <div className="relative mb-5">
          <div className="p-1.5 rounded-full bg-gradient-to-tr from-peach-100 via-gold-100 to-sky-100 shadow-inner border border-gold-300/60">
            <BabyGrowthIcon
              progress={progress}
              sizeClass="w-20 h-20"
              svgClass="w-14 h-14"
            />
          </div>
          <Sparkles className="w-6 h-6 text-peach-400 absolute -top-1 -right-1 animate-bounce" />
        </div>

        {/* Storybook Heading */}
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#4A3E3D] tracking-wide mb-1.5">
          Preparing a Little Birthday Magic...
        </h2>

        <p className="font-script text-2xl text-dustypink-400 mb-5">
          Our story is about to unfold ✨
        </p>

        {/* Soft Gold Progress Bar */}
        <div className="w-full bg-cream-200 h-2.5 rounded-full overflow-hidden p-0.5 border border-gold-200">
          <div
            className="h-full bg-gradient-to-r from-peach-300 via-gold-400 to-dustypink-400 rounded-full transition-all duration-200 ease-out shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Real Asset Count & Stage Counter */}
        <div className="w-full flex items-center justify-between text-[11px] font-sans tracking-wider text-[#8A7977] mt-3 uppercase font-semibold">
          <span>{stage.label}</span>
          <span>
            {loadedCount}/{totalCount} &bull; {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
