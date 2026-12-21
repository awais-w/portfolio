import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const TiltCard = ({ children, className = '', maxTilt = 10, ...motionProps }) => {
  const outerRef = useRef(null);
  const sheenRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = (e.clientX - rect.left) / rect.width; // 0..1
    const ny = (e.clientY - rect.top) / rect.height; // 0..1

    // Tilt TOWARD the cursor: moving right rotates +Y; moving down rotates -X
    const rotateY = ((nx - 0.5) * 2 * maxTilt).toFixed(2);
    const rotateX = ((0.5 - ny) * 2 * maxTilt).toFixed(2);

    outerRef.current.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(300px circle at ${(nx * 100).toFixed(1)}% ${(ny * 100).toFixed(1)}%, rgba(255, 255, 255, 0.18), transparent 65%)`;
    }
  };

  const handleMouseEnter = () => {
    if (prefersReducedMotion) return;
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (outerRef.current) {
      outerRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <motion.div {...motionProps} className="h-full">
      <article
        ref={outerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          transition: isHovering
            ? 'transform 0.1s ease-out, border-color 0.25s ease, box-shadow 0.25s ease'
            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease'
        }}
        className={`h-full ${className}`}
      >
        {children}
        {!prefersReducedMotion && (
          <span
            ref={sheenRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              transition: 'opacity 0.25s ease'
            }}
            className="pointer-events-none absolute inset-0 rounded-2xl z-20"
          />
        )}
      </article>
    </motion.div>
  );
};

export default TiltCard;
