import React from 'react';

/**
 * HangingBanner Component
 * 
 * Renders the storybook Happy Birthday hanging rope banner with realistic,
 * elegant fabric physics:
 * 1. 100% of the banner and all letters ("HAPPY BIRTHDAY") are fully visible with zero seams or clipping.
 * 2. Left and right pink ribbon bows and rope attachment edges are completely stationary and fixed.
 * 3. On initial page load, the banner gently descends from above and settles into place.
 * 4. Center hanging pennant flags breathe vertically (small up/down float) and sway with a soft natural breeze.
 * 5. Perfectly responsive across desktop, tablet, and mobile with generous padding so ends never crop.
 * 6. Respects prefers-reduced-motion.
 */
export default function HangingBanner() {
  return (
    <div className="relative w-full max-w-[760px] mx-auto select-none pointer-events-none overflow-visible px-2">
      <style>{`
        /* Banner initial gentle entrance drop & settling */
        @keyframes bannerEntranceDrop {
          0% {
            transform: translateY(-26px);
            opacity: 0;
          }
          40% {
            opacity: 1;
          }
          70% {
            transform: translateY(3px);
          }
          85% {
            transform: translateY(-1.5px);
          }
          100% {
            transform: translateY(0px);
            opacity: 1;
          }
        }

        /* Continuous gentle vertical floating & breathing of the center suspended rope */
        @keyframes centerDrapeBreeze {
          0%, 100% {
            transform: translateY(0px) scaleY(1);
          }
          50% {
            transform: translateY(4px) scaleY(1.008);
          }
        }

        /* Gentle independent sway of the hanging flags in a soft breeze */
        @keyframes flagsBreezeSway {
          0%, 100% {
            transform: rotate(0deg) skewX(0deg);
          }
          25% {
            transform: rotate(-0.8deg) skewX(-0.5deg);
          }
          75% {
            transform: rotate(0.8deg) skewX(0.5deg);
          }
        }

        /* Subtly offset sway for secondary fabric depth */
        @keyframes flagsSecondaryFlutter {
          0%, 100% {
            transform: rotate(0deg);
          }
          35% {
            transform: rotate(0.6deg);
          }
          65% {
            transform: rotate(-0.5deg);
          }
        }

        .anim-banner-entrance {
          animation: bannerEntranceDrop 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          will-change: transform, opacity;
        }

        .anim-center-drape {
          animation: centerDrapeBreeze 6.5s ease-in-out infinite;
          animation-delay: 1.3s;
          transform-origin: 50% 12%;
          will-change: transform;
        }

        .anim-flags-sway {
          animation: flagsBreezeSway 5.4s ease-in-out infinite;
          animation-delay: 1.5s;
          transform-origin: 50% 10%;
          will-change: transform;
        }

        .anim-flags-flutter {
          animation: flagsSecondaryFlutter 4.8s ease-in-out infinite;
          animation-delay: 1.1s;
          transform-origin: 50% 10%;
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .anim-banner-entrance,
          .anim-center-drape,
          .anim-flags-sway,
          .anim-flags-flutter {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Responsive SVG Container: 2172x724 natural coordinates, zero clipping */}
      <svg
        viewBox="0 0 2172 724"
        className="w-full h-auto overflow-visible select-none pointer-events-none drop-shadow-[0_8px_20px_rgba(180,100,120,0.18)]"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Center flags clipping area (x: 250 to 1922): covers all letters H-A-P-P-Y B-I-R-T-H-D-A-Y */}
          <clipPath id="hbd-center-flags-clip">
            <rect x="250" y="0" width="1672" height="724" />
          </clipPath>

          {/* Left bow clipping area: covers left pink ribbon & rope knot (x: 0 to 330) */}
          <clipPath id="hbd-left-bow-clip">
            <rect x="0" y="0" width="330" height="724" />
          </clipPath>

          {/* Right bow clipping area: covers right pink ribbon & rope knot (x: 1840 to 2172) */}
          <clipPath id="hbd-right-bow-clip">
            <rect x="1840" y="0" width="332" height="724" />
          </clipPath>
        </defs>

        {/* ============================================================ */}
        {/* 1. CENTER HANGING ROPE & PENNANT FLAGS ("HAPPY BIRTHDAY")    */}
        {/* Descends gently on entrance, then floats & sways in breeze   */}
        {/* Full unbroken image: zero internal seams or letter cuts     */}
        {/* ============================================================ */}
        <g className="anim-banner-entrance">
          <g className="anim-center-drape">
            <g className="anim-flags-sway">
              <g className="anim-flags-flutter" clipPath="url(#hbd-center-flags-clip)">
                <image
                  href="/assets/hbd_banner.webp"
                  x="0"
                  y="0"
                  width="2172"
                  height="724"
                />
              </g>
            </g>
          </g>
        </g>

        {/* ============================================================ */}
        {/* 2. STATIONARY LEFT AND RIGHT ATTACHMENTS & PINK RIBBON BOWS  */}
        {/* Anchored firmly at top edges, completely fixed and stable    */}
        {/* Rendered on top of the hanging drape rope ends               */}
        {/* ============================================================ */}
        {/* Left Stationary Bow & Knot */}
        <g clipPath="url(#hbd-left-bow-clip)">
          <image
            href="/assets/hbd_banner.webp"
            x="0"
            y="0"
            width="2172"
            height="724"
          />
        </g>

        {/* Right Stationary Bow & Knot */}
        <g clipPath="url(#hbd-right-bow-clip)">
          <image
            href="/assets/hbd_banner.webp"
            x="0"
            y="0"
            width="2172"
            height="724"
          />
        </g>
      </svg>
    </div>
  );
}
