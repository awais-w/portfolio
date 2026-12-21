import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];
const viewOpts = { once: false, amount: 0.35 };
const BASE_DELAY = 0.2;

const CapabilityIcon = ({ category }) => {
  const prefersReducedMotion = useReducedMotion();
  const baseProps = {
    width: 42,
    height: 42,
    viewBox: '0 0 48 48',
    fill: 'none',
    'aria-hidden': 'true',
    className: 'shrink-0 overflow-visible',
    initial: prefersReducedMotion ? 'show' : 'hidden',
    whileInView: 'show',
    viewport: viewOpts
  };

  if (category.includes('Design Systems')) {
    // Modular token swatches & component blocks snapping into a grid
    return (
      <motion.svg {...baseProps}>
        <motion.rect
          x="4"
          y="4"
          width="40"
          height="40"
          rx="14"
          fill="#3B82F6"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.5, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
          }}
        />
        {[
          { x: 10, y: 10, w: 12, h: 12, rx: 3.5, fill: '#3B82F6', delay: BASE_DELAY + 0.14 },
          { x: 26, y: 10, w: 12, h: 12, rx: 6, fill: '#38BDF8', delay: BASE_DELAY + 0.28 },
          { x: 10, y: 26, w: 12, h: 12, rx: 6, fill: '#FBBF24', delay: BASE_DELAY + 0.42 },
          { x: 26, y: 26, w: 12, h: 12, rx: 3.5, fill: '#F472B6', delay: BASE_DELAY + 0.56 }
        ].map((tile) => (
          <motion.rect
            key={`${tile.x}-${tile.y}`}
            x={tile.x}
            y={tile.y}
            width={tile.w}
            height={tile.h}
            rx={tile.rx}
            fill={tile.fill}
            stroke="#FFFFFF"
            strokeWidth="1.1"
            strokeOpacity="0.55"
            style={{ transformOrigin: `${tile.x + tile.w / 2}px ${tile.y + tile.h / 2}px` }}
            variants={{
              hidden: { scale: 0, rotate: -18, opacity: 0 },
              show: {
                scale: 1,
                rotate: 0,
                opacity: 1,
                transition: { type: 'spring', stiffness: 170, damping: 14, delay: tile.delay }
              }
            }}
          />
        ))}
      </motion.svg>
    );
  }

  if (category.includes('AI')) {
    // AI sparkle + code wand pipeline
    return (
      <motion.svg {...baseProps}>
        <defs>
          <linearGradient id="cap-ai" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#6366F1" />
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
            hidden: { scale: 0.5, rotate: 10, opacity: 0 },
            show: { scale: 1, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
          }}
        />
        {/* Connecting curve */}
        <motion.path
          d="M11 33C15 26 21 24 31 19"
          stroke="#38BDF8"
          strokeWidth="2.8"
          strokeLinecap="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: { pathLength: 1, opacity: 1, transition: { duration: 0.72, delay: BASE_DELAY + 0.16, ease: EASE } }
          }}
        />
        {/* Source circle */}
        <motion.circle
          cx="11"
          cy="33"
          r="4.2"
          fill="#38BDF8"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          style={{ transformOrigin: '11px 33px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 180, damping: 14, delay: BASE_DELAY + 0.14 } }
          }}
        />
        {/* Main sparkle */}
        <motion.path
          d="M31 9L33.6 16.4L41 19L33.6 21.6L31 29L28.4 21.6L21 19L28.4 16.4L31 9Z"
          fill="url(#cap-ai)"
          style={{ transformOrigin: '31px 19px' }}
          variants={{
            hidden: { scale: 0, rotate: -65, opacity: 0 },
            show: { scale: 1, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 150, damping: 13, delay: BASE_DELAY + 0.42 } }
          }}
        />
        {/* Accent dots */}
        <motion.circle
          cx="16"
          cy="14"
          r="2.4"
          fill="#FBBF24"
          style={{ transformOrigin: '16px 14px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 14, delay: BASE_DELAY + 0.66 } }
          }}
        />
        <motion.circle
          cx="33"
          cy="35"
          r="2.8"
          fill="#34D399"
          style={{ transformOrigin: '33px 35px' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 14, delay: BASE_DELAY + 0.74 } }
          }}
        />
      </motion.svg>
    );
  }

  if (category.includes('Front-End')) {
    // Vibrant browser / component card with responsive bars
    return (
      <motion.svg {...baseProps}>
        <motion.rect
          x="4"
          y="4"
          width="40"
          height="40"
          rx="14"
          fill="#0EA5E9"
          fillOpacity="0.12"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.5, opacity: 0 },
            show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18, delay: BASE_DELAY } }
          }}
        />
        <motion.rect
          x="8"
          y="10"
          width="32"
          height="28"
          rx="6"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="1.4"
          strokeOpacity="0.55"
          style={{ transformOrigin: '24px 24px' }}
          variants={{
            hidden: { scale: 0.8, y: 8, opacity: 0 },
            show: { scale: 1, y: 0, opacity: 1, transition: { type: 'spring', stiffness: 130, damping: 16, delay: BASE_DELAY + 0.14 } }
          }}
        />
        {[
          { cx: 13, fill: '#FB7185', delay: BASE_DELAY + 0.34 },
          { cx: 18, fill: '#FBBF24', delay: BASE_DELAY + 0.44 },
          { cx: 23, fill: '#34D399', delay: BASE_DELAY + 0.54 }
        ].map((d) => (
          <motion.circle
            key={d.cx}
            cx={d.cx}
            cy="15"
            r="1.8"
            fill={d.fill}
            style={{ transformOrigin: `${d.cx}px 15px` }}
            variants={{
              hidden: { scale: 0, opacity: 0 },
              show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 220, damping: 14, delay: d.delay } }
            }}
          />
        ))}
        <motion.rect
          x="12"
          y="21"
          width="11"
          height="12"
          rx="2.5"
          fill="#38BDF8"
          style={{ transformOrigin: '17.5px 27px' }}
          variants={{
            hidden: { scaleY: 0, opacity: 0 },
            show: { scaleY: 1, opacity: 1, transition: { type: 'spring', stiffness: 140, damping: 15, delay: BASE_DELAY + 0.48 } }
          }}
        />
        <motion.rect
          x="26"
          y="21"
          width="10"
          height="5"
          rx="2"
          fill="#FBBF24"
          style={{ transformOrigin: '26px 23.5px' }}
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            show: { scaleX: 1, opacity: 1, transition: { type: 'spring', stiffness: 150, damping: 15, delay: BASE_DELAY + 0.62 } }
          }}
        />
        <motion.rect
          x="26"
          y="28"
          width="10"
          height="5"
          rx="2"
          fill="#34D399"
          style={{ transformOrigin: '26px 30.5px' }}
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            show: { scaleX: 1, opacity: 1, transition: { type: 'spring', stiffness: 150, damping: 15, delay: BASE_DELAY + 0.74 } }
          }}
        />
      </motion.svg>
    );
  }

  // Quality, Accessibility & Research — colourful badge + emerald check + magnifying accent
  return (
    <motion.svg {...baseProps}>
      <defs>
        <linearGradient id="cap-qa" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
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
      <motion.circle
        cx="22"
        cy="22"
        r="12.5"
        fill="url(#cap-qa)"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeOpacity="0.7"
        style={{ transformOrigin: '22px 22px' }}
        variants={{
          hidden: { scale: 0.5, opacity: 0 },
          show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 135, damping: 15, delay: BASE_DELAY + 0.14 } }
        }}
      />
      {/* Magnifier handle */}
      <motion.line
        x1="31.5"
        y1="31.5"
        x2="38.5"
        y2="38.5"
        stroke="#F97316"
        strokeWidth="4.2"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: { pathLength: 1, opacity: 1, transition: { duration: 0.5, delay: BASE_DELAY + 0.36, ease: EASE } }
        }}
      />
      {/* Checkmark */}
      <motion.path
        d="M16.5 22.3L20.3 26.2L27.8 18.2"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: { pathLength: 1, opacity: 1, transition: { duration: 0.65, delay: BASE_DELAY + 0.48, ease: EASE } }
        }}
      />
      <motion.circle
        cx="37"
        cy="12"
        r="2.4"
        fill="#38BDF8"
        style={{ transformOrigin: '37px 12px' }}
        variants={{
          hidden: { scale: 0, opacity: 0 },
          show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 14, delay: BASE_DELAY + 0.76 } }
        }}
      />
    </motion.svg>
  );
};

export default CapabilityIcon;
