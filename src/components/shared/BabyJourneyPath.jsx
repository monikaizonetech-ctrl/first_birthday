import React, { useEffect, useMemo, useRef, useState } from 'react';
import BabyGrowthIcon, { getBabyStage } from './BabyGrowthIcon';

/**
 * Generates a smooth vertical winding S-curve SVG path along the left edge
 * spanning from startY to endY.
 */
function buildWindingPath(xLeft, xRight, startY, endY, waves = 8) {
  if (endY <= startY + 20) return '';
  const xMid = (xLeft + xRight) / 2;
  const totalSpan = endY - startY;
  const stepY = totalSpan / waves;

  let d = `M ${xMid} ${startY}`;
  for (let i = 0; i < waves; i++) {
    const y0 = startY + i * stepY;
    const y1 = y0 + stepY;
    const cpX = i % 2 === 0 ? xRight : xLeft;
    d += ` C ${cpX} ${y0 + stepY * 0.35}, ${cpX} ${y0 + stepY * 0.65}, ${xMid} ${y1}`;
  }
  return d;
}

/**
 * Scroll-driven Baby Growth Journey along a decorative winding S-path
 * on the left side of the invitation from Opening (0%) to Thank You (100%).
 */
export default function BabyJourneyPath() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  const [layout, setLayout] = useState({ height: 0, viewportWidth: 1280 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [markerPos, setMarkerPos] = useState({ x: 34, y: 120 });
  const [totalLength, setTotalLength] = useState(0);

  // Track main container height & viewport width responsively
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      setLayout({
        height: el.offsetHeight || document.documentElement.scrollHeight,
        viewportWidth: window.innerWidth,
      });
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    window.addEventListener('resize', updateSize, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Smoothly interpolate scroll progress (lerp) on every scroll step
  useEffect(() => {
    let rafId = null;

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0005) {
        currentProgressRef.current = target;
        setScrollProgress(target);
        rafId = null;
        return;
      }

      const next = current + diff * 0.14;
      currentProgressRef.current = next;
      setScrollProgress(next);
      rafId = window.requestAnimationFrame(tick);
    };

    const updateTarget = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const raw = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      targetProgressRef.current = Math.min(Math.max(raw, 0), 1);
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    updateTarget();
    window.addEventListener('scroll', updateTarget, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTarget);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Responsive right-edge geometry so mobile never overlaps cards/text & avoids top/bottom pills
  const geom = useMemo(() => {
    const w = layout.viewportWidth;
    if (w < 640) {
      return { svgWidth: 44, xLeft: 6, xRight: 16, startY: 115, endOffset: 120 };
    }
    if (w < 1024) {
      return { svgWidth: 84, xLeft: 14, xRight: 66, startY: 125, endOffset: 130 };
    }
    return { svgWidth: 120, xLeft: 18, xRight: 96, startY: 130, endOffset: 135 };
  }, [layout.viewportWidth]);

  const endY = Math.max(geom.startY + 200, layout.height - geom.endOffset);
  const pathD = useMemo(
    () => buildWindingPath(geom.xLeft, geom.xRight, geom.startY, endY, 16),
    [geom.xLeft, geom.xRight, geom.startY, endY]
  );

  // Measure path length and position baby marker directly along the curve
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl || !pathD) return;
    const len = pathEl.getTotalLength();
    setTotalLength(len);
    const pt = pathEl.getPointAtLength(scrollProgress * len);
    setMarkerPos({ x: pt.x, y: pt.y });
  }, [pathD, scrollProgress]);

  const percent = Math.round(scrollProgress * 100);
  const stage = getBabyStage(percent);
  const isCompleted = percent >= 96;
  const xMid = (geom.xLeft + geom.xRight) / 2;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hidden md:block absolute inset-y-0 right-0 z-[26] pointer-events-none select-none"
      style={{ width: `${geom.svgWidth}px` }}
    >
      {layout.height > 0 && pathD && (
        <svg
          width={geom.svgWidth}
          height={layout.height}
          viewBox={`0 0 ${geom.svgWidth} ${layout.height}`}
          className="block overflow-visible"
        >
          <defs>
            <linearGradient id="journeyGoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F9A8D4" />
              <stop offset="50%" stopColor="#E8C56B" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
          </defs>

          {/* Subtle pastel pink dashed base path */}
          <path
            ref={pathRef}
            d={pathD}
            fill="none"
            stroke="#F5B8CC"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />

          {/* Thin champagne-gold progress trail up to current scroll point */}
          {totalLength > 0 && (
            <path
              d={pathD}
              fill="none"
              stroke="url(#journeyGoldGrad)"
              strokeWidth="1.5"
              strokeDasharray={totalLength}
              strokeDashoffset={totalLength * (1 - scrollProgress)}
              strokeLinecap="round"
            />
          )}

          {/* Start milestone dot at top-left of Opening */}
          <circle
            cx={xMid}
            cy={geom.startY}
            r="4"
            fill="#FFFDF9"
            stroke="#F48FB1"
            strokeWidth="2"
          />

          {/* Final destination endpoint marker on Thank You page */}
          <g transform={`translate(${xMid}, ${endY})`}>
            <circle
              r={isCompleted ? 11 : 6}
              fill={isCompleted ? '#FFF3C4' : '#FFFDF9'}
              stroke="#D4AF37"
              strokeWidth="2"
              className="transition-all duration-500"
            />
            {isCompleted && (
              <circle
                r="17"
                fill="none"
                stroke="#E8C56B"
                strokeWidth="1.5"
                strokeOpacity="0.6"
                className="animate-ping"
              />
            )}
          </g>
        </svg>
      )}

      {/* Animated Baby Character attached to the winding path */}
      <div
        className="absolute left-0 top-0 will-change-transform"
        style={{
          transform: `translate3d(${markerPos.x}px, ${markerPos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div className="relative flex items-center justify-center">
          {/* Completion golden glow & sparkles when reaching Thank You */}
          {isCompleted && (
            <>
              <div className="absolute -inset-2 rounded-full bg-gold-300/60 blur-md animate-pulse" />
              <span className="absolute -top-3 -right-2 text-xs animate-bounce">✨</span>
              <span className="absolute -bottom-2 -left-2 text-[10px] animate-pulse">✨</span>
            </>
          )}

          <div className="relative rounded-full bg-white/95 p-0.5 shadow-[0_6px_18px_rgba(212,175,55,0.45)] border border-gold-400">
            <BabyGrowthIcon
              progress={percent}
              sizeClass="w-10 h-10 sm:w-14 sm:h-14"
              svgClass="w-7 h-7 sm:w-10 sm:h-10"
            />
          </div>

          {/* Subtle stage pill positioned to the left of the baby on right-side path */}
          <div className="hidden md:flex items-center gap-1 absolute right-full top-1/2 -translate-y-1/2 mr-2 px-2.5 py-0.5 rounded-full bg-[#FFFDF9]/95 border border-gold-300/80 shadow-sm whitespace-nowrap">
            <span className="text-[11px] font-serif font-bold text-[#7C3A21]">
              {isCompleted ? '1st Year Complete ✨' : stage.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
