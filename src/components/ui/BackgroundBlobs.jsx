import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

const BackgroundBlobs = () => {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 24, stiffness: 220, mass: 1 };

  const x1 = useSpring(useTransform(mouseX, [0, 1], [-280, 280]), springConfig);
  const y1 = useSpring(useTransform(mouseY, [0, 1], [-220, 220]), springConfig);

  const x2 = useSpring(useTransform(mouseX, [0, 1], [280, -280]), springConfig);
  const y2 = useSpring(useTransform(mouseY, [0, 1], [220, -220]), springConfig);

  const x3 = useSpring(useTransform(mouseX, [0, 1], [180, -180]), springConfig);
  const y3 = useSpring(useTransform(mouseY, [0, 1], [-180, 180]), springConfig);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const coarseQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    let isTouchMode = coarseQuery.matches || navigator.maxTouchPoints > 0 && !window.matchMedia('(pointer: fine)').matches;
    let rafId = 0;
    const startTime = performance.now();

    const tickAutoDrift = (now) => {
      if (!isTouchMode) return;
      const t = (now - startTime) / 1000;
      // Slow, organic looping Lissajous path so blobs glide continuously on touch devices
      mouseX.set(0.5 + Math.sin(t * 0.32) * 0.34 + Math.cos(t * 0.15) * 0.08);
      mouseY.set(0.5 + Math.cos(t * 0.25) * 0.32 + Math.sin(t * 0.13) * 0.08);
      rafId = requestAnimationFrame(tickAutoDrift);
    };

    const startAutoDrift = () => {
      if (!rafId && isTouchMode) {
        rafId = requestAnimationFrame(tickAutoDrift);
      }
    };

    const stopAutoDrift = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    if (isTouchMode) {
      startAutoDrift();
    }

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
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
      window.removeEventListener('pointermove', handlePointerMove);
      coarseQuery.removeEventListener?.('change', handleMediaChange);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="hero-blobs absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { x: x1, y: y1 }}
        className="hero-blob absolute -top-[20%] -left-[10%] w-[68vw] h-[68vw] max-w-[900px] max-h-[900px] bg-blue-500/35 rounded-full blur-3xl"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { x: x2, y: y2 }}
        className="hero-blob absolute top-[8%] -right-[12%] w-[58vw] h-[58vw] max-w-[800px] max-h-[800px] bg-orange-500/30 rounded-full blur-3xl"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { x: x3, y: y3 }}
        className="hero-blob absolute -bottom-[12%] right-[5%] w-[48vw] h-[48vw] max-w-[680px] max-h-[680px] bg-amber-400/28 rounded-full blur-3xl"
      />
    </div>
  );
};

export default BackgroundBlobs;
