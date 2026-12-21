import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];
const viewOpts = { once: false, amount: 0.35 };
const BASE_DELAY = 0.2;

const LeadershipIcon = ({ title }) => {
  const prefersReducedMotion = useReducedMotion();
  const baseProps = {
    width: 40,
    height: 40,
    viewBox: '0 0 48 48',
    fill: 'none',
    'aria-hidden': 'true',
    className: 'shrink-0 overflow-visible',
    initial: prefersReducedMotion ? 'show' : 'hidden',
    whileInView: 'show',
    viewport: viewOpts
  };

  if (title.includes('Governance')) {
    // Shield + checkmark
    return (
      <motion.svg {...baseProps}>
        <defs>
          <linearGradient id="lead-gov" x1="12" y1="8" x2="36" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          fill="#10B981"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.4, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
          }}
        />
        <motion.path
          d="M24 8L37 13.5V23.5C37 31.8 31.3 37.8 24 40.5C16.7 37.8 11 31.8 11 23.5V13.5L24 8Z"
          fill="url(#lead-gov)"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeOpacity="0.7"
          strokeLinejoin="round"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.65, y: 6, opacity: 0 },
            show: {
              scale: 1,
              y: 0,
              opacity: 1,
              transition: { type: 'spring', stiffness: 135, damping: 16, delay: BASE_DELAY + 0.14 }
            }
          }}
        />
        <motion.path
          d="M17.5 24.5L22 29L31 19.5"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 0.72, delay: BASE_DELAY + 0.42, ease: EASE }
            }
          }}
        />
        <motion.circle
          cx="38"
          cy="10"
          r="2.2"
          fill="#FBBF24"
          style={{ transformOrigin: '38px 10px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 14, delay: BASE_DELAY + 0.78 } }
          }}
        />
      </motion.svg>
    );
  }

  if (title.includes('AI-Enabled')) {
    // AI Sparkle cluster
    return (
      <motion.svg {...baseProps}>
        <defs>
          <linearGradient id="lead-ai" x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <motion.rect
          x="4"
          y="4"
          width="40"
          height="40"
          rx="14"
          fill="#A855F7"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.5, rotate: -10, opacity: 0 },
            show: { scale: 1, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
          }}
        />
        <motion.path
          d="M21 10L24.2 19.8L34 23L24.2 26.2L21 36L17.8 26.2L8 23L17.8 19.8L21 10Z"
          fill="url(#lead-ai)"
          style={{ transformOrigin: '21px 23px' }}
          variants={{
            hidden: { scale: 0, rotate: -55, opacity: 0 },
            show: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: { type: 'spring', stiffness: 140, damping: 14, delay: BASE_DELAY + 0.16 }
            }
          }}
        />
        <motion.path
          d="M34.5 9L36 13.5L40.5 15L36 16.5L34.5 21L33 16.5L28.5 15L33 13.5L34.5 9Z"
          fill="#38BDF8"
          style={{ transformOrigin: '34.5px 15px' }}
          variants={{
            hidden: { scale: 0, rotate: 45, opacity: 0 },
            show: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: { type: 'spring', stiffness: 170, damping: 13, delay: BASE_DELAY + 0.42 }
            }
          }}
        />
        <motion.path
          d="M33 30L34 33L37 34L34 35L33 38L32 35L29 34L32 33L33 30Z"
          fill="#FBBF24"
          style={{ transformOrigin: '33px 34px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 190, damping: 13, delay: BASE_DELAY + 0.62 }
            }
          }}
        />
      </motion.svg>
    );
  }

  if (title.includes('Workshops')) {
    // Sticky-note collaboration board
    return (
      <motion.svg {...baseProps}>
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          fill="#F59E0B"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.4, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
          }}
        />
        <motion.rect
          x="8"
          y="10"
          width="32"
          height="28"
          rx="6"
          fill="#1E293B"
          stroke="#FBBF24"
          strokeWidth="1.4"
          strokeOpacity="0.55"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.8, y: 6, opacity: 0 },
            show: { scale: 1, y: 0, opacity: 1, transition: { type: 'spring', stiffness: 130, damping: 16, delay: BASE_DELAY + 0.14 } }
          }}
        />
        {[
          { x: 12, y: 15, fill: '#FBBF24', delay: BASE_DELAY + 0.34, rot: -6 },
          { x: 25, y: 15, fill: '#38BDF8', delay: BASE_DELAY + 0.48, rot: 5 },
          { x: 12, y: 26, fill: '#F472B6', delay: BASE_DELAY + 0.62, rot: 4 },
          { x: 25, y: 26, fill: '#34D399', delay: BASE_DELAY + 0.74, rot: -4 }
        ].map((n) => (
          <motion.rect
            key={`${n.x}-${n.y}`}
            x={n.x}
            y={n.y}
            width="11"
            height="8"
            rx="2"
            fill={n.fill}
            style={{ transformOrigin: `${n.x + 5.5}px ${n.y + 4}px` }}
            variants={{
              hidden: { scale: 0, rotate: n.rot * 2.5, opacity: 0 },
              show: {
                scale: 1,
                rotate: n.rot,
                opacity: 1,
                transition: { type: 'spring', stiffness: 185, damping: 14, delay: n.delay }
              }
            }}
          />
        ))}
      </motion.svg>
    );
  }

  if (title.includes('Mentoring')) {
    // Two collaborative figures + rising spark
    return (
      <motion.svg {...baseProps}>
        <defs>
          <linearGradient id="lead-men1" x1="10" y1="14" x2="26" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="lead-men2" x1="22" y1="18" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          fill="#3B82F6"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.4, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
          }}
        />
        <motion.g
          style={{ transformOrigin: '18px 30px' }}
          variants={{
            hidden: { x: -6, opacity: 0, scale: 0.85 },
            show: { x: 0, opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 130, damping: 16, delay: BASE_DELAY + 0.16 } }
          }}
        >
          <circle cx="18" cy="18" r="5" fill="url(#lead-men1)" />
          <path d="M9.5 35C9.5 29.8 13.3 26 18 26C22.7 26 26.5 29.8 26.5 35" fill="url(#lead-men1)" />
        </motion.g>
        <motion.g
          style={{ transformOrigin: '31px 30px' }}
          variants={{
            hidden: { x: 6, opacity: 0, scale: 0.85 },
            show: { x: 0, opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 130, damping: 16, delay: BASE_DELAY + 0.34 } }
          }}
        >
          <circle cx="31" cy="21" r="4.2" fill="url(#lead-men2)" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M23.5 35.5C23.5 31 26.8 27.8 31 27.8C35.2 27.8 38.5 31 38.5 35.5" fill="url(#lead-men2)" stroke="#FFFFFF" strokeWidth="1.2" />
        </motion.g>
        <motion.path
          d="M27 12L34 12M34 12L34 19M34 12L26 20"
          stroke="#FBBF24"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: { pathLength: 1, opacity: 1, transition: { duration: 0.65, delay: BASE_DELAY + 0.56, ease: EASE } }
          }}
        />
      </motion.svg>
    );
  }

  if (title.includes('Operations')) {
    // Interlocking colourful gears rotating into sync
    return (
      <motion.svg {...baseProps}>
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          fill="#6366F1"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.4, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
          }}
        />
        <motion.g
          style={{ transformOrigin: '19px 26px' }}
          variants={{
            hidden: { rotate: -90, scale: 0.5, opacity: 0 },
            show: {
              rotate: 0,
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 100, damping: 14, delay: BASE_DELAY + 0.16 }
            }
          }}
        >
          <circle cx="19" cy="26" r="8.5" stroke="#6366F1" strokeWidth="4.2" strokeDasharray="4 3.5" />
          <circle cx="19" cy="26" r="5" fill="#6366F1" />
          <circle cx="19" cy="26" r="2.2" fill="#FFFFFF" />
        </motion.g>
        <motion.g
          style={{ transformOrigin: '32px 17px' }}
          variants={{
            hidden: { rotate: 110, scale: 0.5, opacity: 0 },
            show: {
              rotate: 0,
              scale: 1,
              opacity: 1,
              transition: { type: 'spring', stiffness: 105, damping: 14, delay: BASE_DELAY + 0.34 }
            }
          }}
        >
          <circle cx="32" cy="17" r="6" stroke="#38BDF8" strokeWidth="3.6" strokeDasharray="3.2 2.9" />
          <circle cx="32" cy="17" r="3.4" fill="#38BDF8" />
          <circle cx="32" cy="17" r="1.5" fill="#FFFFFF" />
        </motion.g>
        <motion.circle
          cx="35"
          cy="34"
          r="2.4"
          fill="#FBBF24"
          style={{ transformOrigin: '35px 34px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 14, delay: BASE_DELAY + 0.72 } }
          }}
        />
      </motion.svg>
    );
  }

  // Accessibility & Localisation Advocacy — colourful globe + meridian
  return (
    <motion.svg {...baseProps}>
      <defs>
        <linearGradient id="lead-a11y" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <motion.circle
        cx="24"
        cy="24"
        r="20"
        fill="#0EA5E9"
        fillOpacity="0.12"
        style={{ transformOrigin: '24px 24px' }}
        variants={{
          hidden: { scale: 0.4, opacity: 0 },
          show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
        }}
      />
      <motion.circle
        cx="24"
        cy="24"
        r="13.5"
        fill="#FFFFFF"
        fillOpacity="0.92"
        stroke="url(#lead-a11y)"
        strokeWidth="3"
        variants={{
          hidden: { pathLength: 0, scale: 0.7, opacity: 0 },
          show: {
            pathLength: 1,
            scale: 1,
            opacity: 1,
            transition: { duration: 0.85, delay: BASE_DELAY + 0.14, ease: EASE }
          }
        }}
        style={{ transformOrigin: '24px 24px' }}
      />
      <motion.ellipse
        cx="24"
        cy="24"
        rx="6"
        ry="13.5"
        stroke="url(#lead-a11y)"
        strokeWidth="2.2"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: { pathLength: 1, opacity: 1, transition: { duration: 0.85, delay: BASE_DELAY + 0.36, ease: EASE } }
        }}
      />
      <motion.line
        x1="10.5"
        y1="24"
        x2="37.5"
        y2="24"
        stroke="#0EA5E9"
        strokeWidth="2.2"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: { pathLength: 1, opacity: 1, transition: { duration: 0.6, delay: BASE_DELAY + 0.56, ease: EASE } }
        }}
      />
      <motion.circle
        cx="38"
        cy="11"
        r="2.4"
        fill="#F97316"
        style={{ transformOrigin: '38px 11px' }}
        variants={{
          hidden: { scale: 0, opacity: 0 },
          show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 14, delay: BASE_DELAY + 0.82 } }
        }}
      />
    </motion.svg>
  );
};

export default LeadershipIcon;
