import React, { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  animation = 'fade-up', // 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale-up'
  delay = 0,
  duration = 700,
  className = '',
  threshold = 0.15
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once revealed, keep it visible
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    const currentElem = ref.current;
    if (currentElem) {
      observer.observe(currentElem);
    }

    return () => {
      if (currentElem) observer.unobserve(currentElem);
    };
  }, [threshold]);

  const getAnimationStyles = () => {
    const baseTransition = `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;

    if (!isVisible) {
      switch (animation) {
        case 'fade-up':
          return { opacity: 0, transform: 'translateY(36px)', transition: baseTransition };
        case 'slide-left':
          return { opacity: 0, transform: 'translateX(-40px)', transition: baseTransition };
        case 'slide-right':
          return { opacity: 0, transform: 'translateX(40px)', transition: baseTransition };
        case 'scale-up':
          return { opacity: 0, transform: 'scale(0.92) translateY(20px)', transition: baseTransition };
        case 'fade-in':
        default:
          return { opacity: 0, transition: baseTransition };
      }
    }

    return {
      opacity: 1,
      transform: 'none',
      transition: baseTransition
    };
  };

  return (
    <div ref={ref} style={getAnimationStyles()} className={className}>
      {children}
    </div>
  );
}
