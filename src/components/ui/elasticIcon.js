export const ICON_VIEWPORT = { once: false, amount: 0.35 };
export const ICON_BASE_DELAY = 0.2;

/**
 * Shared juicy elastic pop-open entrance applied to the outer <motion.svg>
 * so every icon bursts in with overshoot scale & subtle playful rotation.
 */
export const getElasticSvgProps = (prefersReducedMotion, size = 44) => ({
  width: size,
  height: size,
  viewBox: '0 0 48 48',
  fill: 'none',
  'aria-hidden': 'true',
  className: 'relative z-10 shrink-0 overflow-visible',
  style: { transformOrigin: 'center center' },
  initial: prefersReducedMotion ? 'show' : 'hidden',
  whileInView: 'show',
  viewport: ICON_VIEWPORT,
  variants: {
    hidden: {
      scale: 0.15,
      rotate: -18,
      opacity: 0
    },
    show: {
      scale: [0.15, 2.0, 0.86, 1.12, 0.96, 1],
      rotate: [-18, 9, -5, 2, -1, 0],
      opacity: [0, 1, 1, 1, 1, 1],
      transition: {
        duration: 1.05,
        delay: ICON_BASE_DELAY,
        times: [0, 0.34, 0.56, 0.74, 0.88, 1],
        ease: [0.22, 1, 0.36, 1]
      }
    }
  }
});
