import React from 'react';

/**
 * Returns the baby's growth milestone stage based on scroll percentage (0-100).
 */
export function getBabyStage(progress) {
  if (progress < 15) return { key: 'birth', label: 'Newborn', step: 1 };
  if (progress < 35) return { key: 'smile', label: 'Giggling', step: 2 };
  if (progress < 55) return { key: 'sit', label: 'Sitting', step: 3 };
  if (progress < 75) return { key: 'crawl', label: 'Crawling', step: 4 };
  if (progress < 90) return { key: 'stand', label: 'Standing', step: 5 };
  return { key: 'walk', label: 'Walking!', step: 6 };
}

/**
 * Animated SVG baby character that evolves from newborn birth to standing & walking
 * as the user scrolls from 0% to 100%.
 */
export default function BabyGrowthIcon({ progress = 0, sizeClass = 'w-8 h-8', svgClass = 'w-5 h-5' }) {
  const stage = getBabyStage(progress);

  return (
    <div className={`relative ${sizeClass} flex items-center justify-center shrink-0`}>
      {/* Subtle gold progress ring around the baby */}
      <svg className={`absolute inset-0 ${sizeClass} -rotate-90`} viewBox="0 0 36 36">
        <circle
          cx="18"
          cy="18"
          r="15.9"
          fill="#FFF9E6"
          stroke="#F5E6C8"
          strokeWidth="3"
        />
        <circle
          cx="18"
          cy="18"
          r="15.9"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${progress}, 100`}
          className="transition-all duration-300"
        />
      </svg>

      {/* Stage-specific animated baby SVG with smooth transition on stage change */}
      <div key={stage.key} className="relative z-10 flex items-center justify-center animate-baby-stage-in">
        {stage.key === 'birth' && (
          <svg viewBox="0 0 32 32" className={`${svgClass} animate-pulse`}>
            {/* Swaddled newborn bundle */}
            <ellipse cx="16" cy="21" rx="7" ry="8" fill="#FFD1E0" stroke="#D81B60" strokeWidth="1.2" />
            <path d="M11 19 Q16 24 21 19" fill="none" stroke="#FF85AC" strokeWidth="1.2" strokeLinecap="round" />
            {/* Baby head */}
            <circle cx="16" cy="11" r="5.5" fill="#FFE0C8" stroke="#C98A6B" strokeWidth="1" />
            {/* Peaceful closed eyes */}
            <path d="M13.5 11 Q14.5 12 15.5 11" fill="none" stroke="#5C3A2E" strokeWidth="1" strokeLinecap="round" />
            <path d="M16.5 11 Q17.5 12 18.5 11" fill="none" stroke="#5C3A2E" strokeWidth="1" strokeLinecap="round" />
            <circle cx="13" cy="12.5" r="1" fill="#FF94BA" opacity="0.6" />
            <circle cx="19" cy="12.5" r="1" fill="#FF94BA" opacity="0.6" />
          </svg>
        )}

        {stage.key === 'smile' && (
          <svg viewBox="0 0 32 32" className={`${svgClass} animate-bounceGentle`}>
            {/* Waving baby torso */}
            <ellipse cx="16" cy="22" rx="6" ry="6.5" fill="#FFF3D6" stroke="#D4A040" strokeWidth="1.2" />
            {/* Happy waving arms */}
            <path d="M10 20 L6 15" stroke="#FFE0C8" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M22 20 L26 15" stroke="#FFE0C8" strokeWidth="2.8" strokeLinecap="round" />
            {/* Head */}
            <circle cx="16" cy="11.5" r="5.5" fill="#FFE0C8" stroke="#C98A6B" strokeWidth="1" />
            <circle cx="14" cy="11" r="0.8" fill="#362725" />
            <circle cx="18" cy="11" r="0.8" fill="#362725" />
            <path d="M14.2 13 Q16 14.8 17.8 13" fill="none" stroke="#D81B60" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        )}

        {stage.key === 'sit' && (
          <svg viewBox="0 0 32 32" className={`${svgClass} animate-floatGentle`}>
            {/* Sitting legs */}
            <ellipse cx="11.5" cy="25.5" rx="3.2" ry="2" fill="#FFE0C8" stroke="#C98A6B" strokeWidth="0.9" />
            <ellipse cx="20.5" cy="25.5" rx="3.2" ry="2" fill="#FFE0C8" stroke="#C98A6B" strokeWidth="0.9" />
            {/* Onesie body */}
            <rect x="11" y="16" width="10" height="9" rx="4.5" fill="#FFD1E0" stroke="#E91E63" strokeWidth="1.1" />
            {/* Arms */}
            <path d="M11 18 L8 22" stroke="#FFE0C8" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M21 18 L24 22" stroke="#FFE0C8" strokeWidth="2.5" strokeLinecap="round" />
            {/* Head */}
            <circle cx="16" cy="10.5" r="5.5" fill="#FFE0C8" stroke="#C98A6B" strokeWidth="1" />
            <circle cx="14.2" cy="10" r="0.8" fill="#362725" />
            <circle cx="17.8" cy="10" r="0.8" fill="#362725" />
            <path d="M14.5 12 Q16 13.5 17.5 12" fill="none" stroke="#D81B60" strokeWidth="1" strokeLinecap="round" />
          </svg>
        )}

        {stage.key === 'crawl' && (
          <svg viewBox="0 0 32 32" className={`${svgClass} animate-baby-crawl`}>
            {/* Crawling horizontal body */}
            <ellipse cx="15" cy="19" rx="6.5" ry="4" fill="#FFF3D6" stroke="#D4A040" strokeWidth="1.1" />
            {/* Crawling arms & legs */}
            <path d="M19 21 L21 26" stroke="#FFE0C8" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M11 21 L9 26" stroke="#FFE0C8" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M13 22 L12 26" stroke="#FFE0C8" strokeWidth="2.2" strokeLinecap="round" />
            {/* Head facing forward */}
            <circle cx="21" cy="13" r="5" fill="#FFE0C8" stroke="#C98A6B" strokeWidth="1" />
            <circle cx="22.5" cy="12.5" r="0.8" fill="#362725" />
            <path d="M21 14.5 Q22.5 15.5 23.5 14.5" fill="none" stroke="#D81B60" strokeWidth="1" strokeLinecap="round" />
          </svg>
        )}

        {stage.key === 'stand' && (
          <svg viewBox="0 0 32 32" className={`${svgClass} animate-baby-stand`}>
            {/* Standing legs */}
            <path d="M13.5 22 L13.5 28" stroke="#FFE0C8" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M18.5 22 L18.5 28" stroke="#FFE0C8" strokeWidth="2.6" strokeLinecap="round" />
            {/* Onesie */}
            <rect x="11.5" y="14" width="9" height="8.5" rx="3.5" fill="#FFD1E0" stroke="#E91E63" strokeWidth="1.1" />
            {/* Balancing arms out */}
            <path d="M11.5 16 L6.5 14" stroke="#FFE0C8" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M20.5 16 L25.5 14" stroke="#FFE0C8" strokeWidth="2.4" strokeLinecap="round" />
            {/* Head */}
            <circle cx="16" cy="9.5" r="5" fill="#FFE0C8" stroke="#C98A6B" strokeWidth="1" />
            <circle cx="14.3" cy="9" r="0.8" fill="#362725" />
            <circle cx="17.7" cy="9" r="0.8" fill="#362725" />
            <path d="M14.5 11 Q16 12.5 17.5 11" fill="none" stroke="#D81B60" strokeWidth="1" strokeLinecap="round" />
          </svg>
        )}

        {stage.key === 'walk' && (
          <svg viewBox="0 0 32 32" className={`${svgClass} animate-baby-walk`}>
            {/* Stepping legs */}
            <path d="M14 22 L11 28" stroke="#FFE0C8" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M18 22 L21.5 27.5" stroke="#FFE0C8" strokeWidth="2.6" strokeLinecap="round" />
            {/* Onesie */}
            <rect x="11.5" y="14" width="9" height="8.5" rx="3.5" fill="#FFD1E0" stroke="#E91E63" strokeWidth="1.1" />
            {/* Happy walking arms */}
            <path d="M11.5 16 L7 18.5" stroke="#FFE0C8" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M20.5 16 L25 13" stroke="#FFE0C8" strokeWidth="2.4" strokeLinecap="round" />
            {/* Tiny golden crown */}
            <path d="M13 4.8 L14.5 2.5 L16 4.2 L17.5 2.5 L19 4.8 Z" fill="#F5C451" stroke="#B8860B" strokeWidth="0.6" />
            {/* Head */}
            <circle cx="16" cy="9.5" r="4.8" fill="#FFE0C8" stroke="#C98A6B" strokeWidth="1" />
            <circle cx="14.5" cy="9" r="0.8" fill="#362725" />
            <circle cx="17.7" cy="9" r="0.8" fill="#362725" />
            <path d="M14.5 11 Q16 12.5 17.5 11" fill="none" stroke="#D81B60" strokeWidth="1" strokeLinecap="round" />
          </svg>
        )}
      </div>
    </div>
  );
}
