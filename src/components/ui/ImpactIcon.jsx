import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];
const viewOpts = { once: false, amount: 0.35 };
const BASE_DELAY = 0.2;

const ImpactIcon = ({ index }) => {
  const prefersReducedMotion = useReducedMotion();
  const baseProps = {
    width: 44,
    height: 44,
    viewBox: '0 0 48 48',
    fill: 'none',
    'aria-hidden': 'true',
    className: 'shrink-0 overflow-visible',
    initial: prefersReducedMotion ? 'show' : 'hidden',
    whileInView: 'show',
    viewport: viewOpts
  };

  if (index === '01') {
    // Enterprise System Leadership — colourful Lottie-style stacked layers & floating nodes
    return (
      <motion.svg {...baseProps}>
        <defs>
          <linearGradient id="imp1-top" x1="10" y1="8" x2="38" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="imp1-mid" x1="10" y1="16" x2="38" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="imp1-bot" x1="10" y1="24" x2="38" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>

        {/* Soft ambient backdrop */}
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          fill="#3B82F6"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.4, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY }
            }
          }}
        />

        {/* Bottom warm amber layer */}
        <motion.path
          d="M24 39L9 31L24 23L39 31L24 39Z"
          fill="url(#imp1-bot)"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
          strokeOpacity="0.55"
          variants={{
            hidden: { opacity: 0, y: 12, scale: 0.85 },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: 'spring', stiffness: 125, damping: 16, delay: BASE_DELAY + 0.14 }
            }
          }}
          style={{ transformOrigin: '24px 31px' }}
        />

        {/* Middle cyan layer */}
        <motion.path
          d="M24 32L9 24L24 16L39 24L24 32Z"
          fill="url(#imp1-mid)"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
          strokeOpacity="0.65"
          variants={{
            hidden: { opacity: 0, y: 6, scale: 0.88 },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: 'spring', stiffness: 130, damping: 16, delay: BASE_DELAY + 0.36 }
            }
          }}
          style={{ transformOrigin: '24px 24px' }}
        />

        {/* Top royal blue layer */}
        <motion.path
          d="M24 25L9 17L24 9L39 17L24 25Z"
          fill="url(#imp1-top)"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinejoin="round"
          strokeOpacity="0.85"
          variants={{
            hidden: { opacity: 0, y: -14, scale: 0.8 },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: 'spring', stiffness: 145, damping: 15, delay: BASE_DELAY + 0.58 }
            }
          }}
          style={{ transformOrigin: '24px 17px' }}
        />

        {/* Playful accent dots */}
        <motion.circle
          cx="40"
          cy="10"
          r="2.4"
          fill="#FBBF24"
          style={{ transformOrigin: '40px 10px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 180, damping: 14, delay: BASE_DELAY + 0.86 }
            }
          }}
        />
        <motion.circle
          cx="8"
          cy="11"
          r="1.8"
          fill="#38BDF8"
          style={{ transformOrigin: '8px 11px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 180, damping: 14, delay: BASE_DELAY + 0.96 }
            }
          }}
        />
      </motion.svg>
    );
  }

  if (index === '02') {
    // AI-Native Design-to-Code — vibrant violet/pink sparkles popping between colourful code brackets
    return (
      <motion.svg {...baseProps}>
        <defs>
          <linearGradient id="imp2-spark" x1="16" y1="12" x2="32" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
          <linearGradient id="imp2-brack-l" x1="6" y1="15" x2="17" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="imp2-brack-r" x1="31" y1="15" x2="42" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>

        {/* Soft violet backdrop */}
        <motion.rect
          x="4"
          y="4"
          width="40"
          height="40"
          rx="14"
          fill="#8B5CF6"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.5, rotate: -12, opacity: 0 },
            show: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY }
            }
          }}
        />

        {/* Left bracket */}
        <motion.path
          d="M16.5 16L8.5 24L16.5 32"
          stroke="url(#imp2-brack-l)"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0, x: 5 },
            show: {
              pathLength: 1,
              opacity: 1,
              x: 0,
              transition: { duration: 0.9, delay: BASE_DELAY + 0.18, ease: EASE }
            }
          }}
        />

        {/* Right bracket */}
        <motion.path
          d="M31.5 16L39.5 24L31.5 32"
          stroke="url(#imp2-brack-r)"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0, x: -5 },
            show: {
              pathLength: 1,
              opacity: 1,
              x: 0,
              transition: { duration: 0.9, delay: BASE_DELAY + 0.18, ease: EASE }
            }
          }}
        />

        {/* Main 4-point AI sparkle */}
        <motion.path
          d="M24 12.5L26.6 21.4L35.5 24L26.6 26.6L24 35.5L21.4 26.6L12.5 24L21.4 21.4L24 12.5Z"
          fill="url(#imp2-spark)"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0, rotate: -70, opacity: 0 },
            show: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: { type: 'spring', stiffness: 145, damping: 14, delay: BASE_DELAY + 0.5 }
            }
          }}
        />

        {/* Micro accent sparkle & dot */}
        <motion.path
          d="M36 9.5L37 12.5L40 13.5L37 14.5L36 17.5L35 14.5L32 13.5L35 12.5L36 9.5Z"
          fill="#FBBF24"
          style={{ transformOrigin: '36px 13.5px' }}
          variants={{
            hidden: { scale: 0, rotate: -35, opacity: 0 },
            show: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: { type: 'spring', stiffness: 180, damping: 13, delay: BASE_DELAY + 0.84 }
            }
          }}
        />
        <motion.circle
          cx="12"
          cy="12"
          r="2"
          fill="#F472B6"
          style={{ transformOrigin: '12px 12px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 180, damping: 14, delay: BASE_DELAY + 0.94 }
            }
          }}
        />
      </motion.svg>
    );
  }

  if (index === '03') {
    // Product Design & Discovery — colourful compass dial with coral/sky dual-tone needle
    return (
      <motion.svg {...baseProps}>
        <defs>
          <linearGradient id="imp3-ring" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>

        {/* Soft emerald backdrop */}
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          fill="#10B981"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.4, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY }
            }
          }}
        />

        {/* Crisp white inner dial */}
        <motion.circle
          cx="24"
          cy="24"
          r="14"
          fill="#FFFFFF"
          fillOpacity="0.92"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.6, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 135, damping: 17, delay: BASE_DELAY + 0.14 }
            }
          }}
        />

        {/* Gradient compass ring */}
        <motion.circle
          cx="24"
          cy="24"
          r="15"
          stroke="url(#imp3-ring)"
          strokeWidth="3.2"
          strokeLinecap="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 1.05, delay: BASE_DELAY + 0.18, ease: EASE }
            }
          }}
        />

        {/* Dual-tone animated needle */}
        <motion.g
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { rotate: -120, scale: 0.4, opacity: 0 },
            show: {
              rotate: 0,
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 95, damping: 11, delay: BASE_DELAY + 0.52 }
            }
          }}
        >
          {/* Coral north tip */}
          <path d="M31.5 16.5L26.5 26.5L21.5 21.5L31.5 16.5Z" fill="#F97316" />
          {/* Sky south tip */}
          <path d="M16.5 31.5L21.5 21.5L26.5 26.5L16.5 31.5Z" fill="#0EA5E9" />
          <circle cx="24" cy="24" r="2.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
        </motion.g>

        {/* Accent pop dot */}
        <motion.circle
          cx="39"
          cy="10"
          r="2.3"
          fill="#34D399"
          style={{ transformOrigin: '39px 10px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 180, damping: 14, delay: BASE_DELAY + 0.9 }
            }
          }}
        />
      </motion.svg>
    );
  }

  // 04 — Front-End Engineering — colourful macOS-style code window with traffic dots & prompt
  return (
    <motion.svg {...baseProps}>
      <defs>
        <linearGradient id="imp4-bar" x1="6" y1="9" x2="42" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="imp4-chev" x1="13" y1="22" x2="22" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>

      {/* Soft orange/amber backdrop */}
      <motion.circle
        cx="24"
        cy="24"
        r="20"
        fill="#F97316"
        fillOpacity="0.11"
        style={{ transformOrigin: '24px 24px' }}
        variants={{
          hidden: { scale: 0.4, opacity: 0 },
          show: {
            scale: 1,
            opacity: 1,
            transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY }
          }
        }}
      />

      {/* Code window card */}
      <motion.g
        style={{ transformOrigin: '24px 24px' }}
        variants={{
          hidden: { y: 10, scale: 0.84, opacity: 0 },
          show: {
            y: 0,
            scale: 1,
            opacity: 1,
            transition: { type: 'spring', stiffness: 130, damping: 17, delay: BASE_DELAY + 0.14 }
          }
        }}
      >
        <rect
          x="6"
          y="9"
          width="36"
          height="30"
          rx="7"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="1.4"
          strokeOpacity="0.45"
        />
        <path
          d="M6 16C6 12.134 9.13401 9 13 9H35C38.866 9 42 12.134 42 16V18H6V16Z"
          fill="url(#imp4-bar)"
        />
      </motion.g>

      {/* Window traffic dots popping in one by one */}
      {[
        { cx: 12, fill: '#FB7185', delay: BASE_DELAY + 0.42 },
        { cx: 17.5, fill: '#FBBF24', delay: BASE_DELAY + 0.54 },
        { cx: 23, fill: '#34D399', delay: BASE_DELAY + 0.66 }
      ].map((dot) => (
        <motion.circle
          key={dot.cx}
          cx={dot.cx}
          cy="13.5"
          r="1.9"
          fill={dot.fill}
          style={{ transformOrigin: `${dot.cx}px 13.5px` }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 220, damping: 14, delay: dot.delay }
            }
          }}
        />
      ))}

      {/* Chevron > */}
      <motion.path
        d="M14 23.5L20 28.5L14 33.5"
        stroke="url(#imp4-chev)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0, x: -3 },
          show: {
            pathLength: 1,
            opacity: 1,
            x: 0,
            transition: { duration: 0.72, delay: BASE_DELAY + 0.58, ease: EASE }
          }
        }}
      />

      {/* Emerald cursor line */}
      <motion.rect
        x="23.5"
        y="31"
        width="10.5"
        height="3.2"
        rx="1.6"
        fill="#34D399"
        style={{ transformOrigin: '23.5px 32.6px' }}
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          show: {
            scaleX: 1,
            opacity: 1,
            transition: { type: 'spring', stiffness: 140, damping: 16, delay: BASE_DELAY + 0.84 }
          }
        }}
      />

      {/* Tiny warm amber syntax bar */}
      <motion.rect
        x="23.5"
        y="24.5"
        width="7.5"
        height="2.8"
        rx="1.4"
        fill="#FBBF24"
        style={{ transformOrigin: '23.5px 25.9px' }}
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          show: {
            scaleX: 1,
            opacity: 1,
            transition: { type: 'spring', stiffness: 140, damping: 16, delay: BASE_DELAY + 0.98 }
          }
        }}
      />
    </motion.svg>
  );
};

export default ImpactIcon;
