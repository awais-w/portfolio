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
      // Slow, organic looping Lissajous path so blobs glide continuously on touch devices
      mouseX.set(0.5 + Math.sin(t * 0.32) * 0.34 + Math.cos(t * 0.15) * 0.08);
      mouseY.set(0.5 + Math.cos(t * 0.25) * 0.32 + Math.sin(t * 0.13) * 0.08);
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
            'radial-gradient(circle, rgba(59, 130, 246, 0.34) 0%, rgba(59, 130, 246, 0.14) 38%, rgba(59, 130, 246, 0) 70%)'
        }}
        className="hero-blob will-change-transform absolute -top-[28%] -left-[16%] w-[82vw] h-[82vw] max-w-[1080px] max-h-[1080px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x2, y: y2 }),
          background:
            'radial-gradient(circle, rgba(249, 115, 22, 0.28) 0%, rgba(249, 115, 22, 0.11) 38%, rgba(249, 115, 22, 0) 70%)'
        }}
        className="hero-blob will-change-transform absolute top-[0%] -right-[18%] w-[72vw] h-[72vw] max-w-[960px] max-h-[960px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x3, y: y3 }),
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.24) 0%, rgba(251, 191, 36, 0.09) 38%, rgba(251, 191, 36, 0) 70%)'
        }}
        className="hero-blob will-change-transform absolute -bottom-[22%] right-[0%] w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x4, y: y4 }),
          background:
            'radial-gradient(circle, rgba(14, 165, 233, 0.24) 0%, rgba(14, 165, 233, 0.09) 38%, rgba(14, 165, 233, 0) 70%)'
        }}
        className="hero-blob will-change-transform absolute -bottom-[24%] -left-[12%] w-[64vw] h-[64vw] max-w-[840px] max-h-[840px] rounded-full"
      />
      <motion.div
        style={{
          ...(prefersReducedMotion ? undefined : { x: x5, y: y5 }),
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.20) 0%, rgba(139, 92, 246, 0.08) 38%, rgba(139, 92, 246, 0) 70%)'
        }}
        className="hero-blob will-change-transform absolute top-[18%] left-[22%] w-[56vw] h-[56vw] max-w-[740px] max-h-[740px] rounded-full"
      />
    </div>
  );
};

export default BackgroundBlobs;
