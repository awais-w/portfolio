import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

const BackgroundBlobs = () => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 28, stiffness: 180, mass: 1 };

  const x1 = useSpring(useTransform(mouseX, [0, 1], [-260, 260]), springConfig);
  const y1 = useSpring(useTransform(mouseY, [0, 1], [-200, 200]), springConfig);

  const x2 = useSpring(useTransform(mouseX, [0, 1], [260, -260]), springConfig);
  const y2 = useSpring(useTransform(mouseY, [0, 1], [200, -200]), springConfig);

  const x3 = useSpring(useTransform(mouseX, [0, 1], [160, -160]), springConfig);
  const y3 = useSpring(useTransform(mouseY, [0, 1], [-160, 160]), springConfig);

  const x4 = useSpring(useTransform(mouseX, [0, 1], [-200, 200]), springConfig);
  const y4 = useSpring(useTransform(mouseY, [0, 1], [150, -150]), springConfig);

  const x5 = useSpring(useTransform(mouseX, [0, 1], [-140, 140]), springConfig);
  const y5 = useSpring(useTransform(mouseY, [0, 1], [-190, 190]), springConfig);

  const x6 = useSpring(useTransform(mouseX, [0, 1], [130, -130]), springConfig);
  const y6 = useSpring(useTransform(mouseY, [0, 1], [120, -120]), springConfig);

  const x7 = useSpring(useTransform(mouseX, [0, 1], [-120, 120]), springConfig);
  const y7 = useSpring(useTransform(mouseY, [0, 1], [110, -110]), springConfig);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const coarseQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    let isTouchMode =
      coarseQuery.matches ||
      (navigator.maxTouchPoints > 0 && !window.matchMedia('(pointer: fine)').matches);
    let isVisible = true;
    let rafId = 0;
    const startTime = performance.now();

    const tickAutoDrift = (now) => {
      if (!isTouchMode || !isVisible) {
        rafId = 0;
        return;
      }
      const t = (now - startTime) / 1000;
      // Slow, organic looping Lissajous path scaled to keep blobs clearly gliding across narrow viewports
      mouseX.set(0.5 + Math.sin(t * 0.36) * 0.28 + Math.cos(t * 0.17) * 0.08);
      mouseY.set(0.5 + Math.cos(t * 0.28) * 0.26 + Math.sin(t * 0.15) * 0.08);
      rafId = requestAnimationFrame(tickAutoDrift);
    };

    const startAutoDrift = () => {
      if (!rafId && isTouchMode && isVisible) {
        rafId = requestAnimationFrame(tickAutoDrift);
      }
    };

    const stopAutoDrift = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Pause motion updates when Hero is scrolled offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startAutoDrift();
        } else {
          stopAutoDrift();
        }
      },
      { rootMargin: '120px 0px' }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    if (isTouchMode) {
      startAutoDrift();
    }

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch' || !isVisible) return;
      if (isTouchMode) {
        isTouchMode = false;
        stopAutoDrift();
      }
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };

    const handleMediaChange = (e) => {
      isTouchMode = e.matches;
      if (isTouchMode) {
        startAutoDrift();
      } else {
        stopAutoDrift();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    coarseQuery.addEventListener?.('change', handleMediaChange);

    return () => {
      stopAutoDrift();
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      coarseQuery.removeEventListener?.('change', handleMediaChange);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hero-blobs absolute inset-0 overflow-hidden pointer-events-none z-0 contain-paint"
    >
      {/* Zero-blur-filter GPU radial gradients — identical soft aurora glow at a fraction of the frame cost */}
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x1, y: y1 }),
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.46) 0%, rgba(59, 130, 246, 0.22) 42%, rgba(59, 130, 246, 0) 72%)'
        }}
        className="hero-blob will-change-transform absolute -top-[14%] -left-[34%] sm:-top-[28%] sm:-left-[16%] w-[155vw] h-[155vw] min-w-[580px] min-h-[580px] sm:w-[82vw] sm:h-[82vw] sm:min-w-0 sm:min-h-0 max-w-[1080px] max-h-[1080px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x2, y: y2 }),
          background:
            'radial-gradient(circle, rgba(249, 115, 22, 0.38) 0%, rgba(249, 115, 22, 0.17) 42%, rgba(249, 115, 22, 0) 72%)'
        }}
        className="hero-blob will-change-transform absolute top-[6%] -right-[38%] sm:top-[0%] sm:-right-[18%] w-[145vw] h-[145vw] min-w-[540px] min-h-[540px] sm:w-[72vw] sm:h-[72vw] sm:min-w-0 sm:min-h-0 max-w-[960px] max-h-[960px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x3, y: y3 }),
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.34) 0%, rgba(251, 191, 36, 0.15) 42%, rgba(251, 191, 36, 0) 72%)'
        }}
        className="hero-blob will-change-transform absolute -bottom-[6%] -right-[28%] sm:-bottom-[22%] sm:right-[0%] w-[140vw] h-[140vw] min-w-[520px] min-h-[520px] sm:w-[62vw] sm:h-[62vw] sm:min-w-0 sm:min-h-0 max-w-[820px] max-h-[820px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x4, y: y4 }),
          background:
            'radial-gradient(circle, rgba(14, 165, 233, 0.38) 0%, rgba(14, 165, 233, 0.17) 42%, rgba(14, 165, 233, 0) 72%)'
        }}
        className="hero-blob will-change-transform absolute -bottom-[4%] -left-[34%] sm:-bottom-[24%] sm:-left-[12%] w-[145vw] h-[145vw] min-w-[540px] min-h-[540px] sm:w-[64vw] sm:h-[64vw] sm:min-w-0 sm:min-h-0 max-w-[840px] max-h-[840px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x5, y: y5 }),
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.36) 0%, rgba(139, 92, 246, 0.16) 42%, rgba(139, 92, 246, 0) 72%)'
        }}
        className="hero-blob will-change-transform absolute top-[20%] -left-[12%] sm:top-[18%] sm:left-[22%] w-[135vw] h-[135vw] min-w-[500px] min-h-[500px] sm:w-[56vw] sm:h-[56vw] sm:min-w-0 sm:min-h-0 max-w-[740px] max-h-[740px] rounded-full"
      />
      {/* Extra mobile-first ambient blobs so narrow viewports feel lush and animated */}
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x6, y: y6 }),
          background:
            'radial-gradient(circle, rgba(236, 72, 153, 0.30) 0%, rgba(236, 72, 153, 0.13) 42%, rgba(236, 72, 153, 0) 72%)'
        }}
        className="hero-blob md:hidden will-change-transform absolute top-[34%] -right-[28%] w-[132vw] h-[132vw] min-w-[480px] min-h-[480px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x7, y: y7 }),
          background:
            'radial-gradient(circle, rgba(20, 184, 166, 0.32) 0%, rgba(20, 184, 166, 0.14) 42%, rgba(20, 184, 166, 0) 72%)'
        }}
        className="hero-blob md:hidden will-change-transform absolute top-[50%] -left-[28%] w-[132vw] h-[132vw] min-w-[480px] min-h-[480px] rounded-full"
      />
    </div>
  );
};

export default BackgroundBlobs;
