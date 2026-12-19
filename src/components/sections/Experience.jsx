import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import { experiences, earlierExperience } from '../../data/portfolioData';
import BrandTicker from '../ui/BrandTicker';

const EASE = [0.22, 1, 0.36, 1];

const Experience = () => {
  const [showEarlier, setShowEarlier] = useState(false);
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%']
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="border-t border-hairline relative">
      <BrandTicker />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
        <div className="max-w-2xl mb-12 sm:mb-16 lg:mb-20">
          <span className="text-xs font-mono uppercase tracking-wider text-accent-cyan block mb-2.5 sm:mb-3">
            Career Timeline
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-ink">
            15+ years shaping enterprise design systems &amp; product engineering
          </h2>
          <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
            A progression from front-end engineering and product design to leading multi-brand enterprise design systems and AI-native workflows.
          </p>
        </div>

        {/* Scroll-Animated Vertical Timeline (left rail on mobile & tablet, alternating spine on desktop lg+) */}
        <div ref={timelineRef} className="relative">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-px bg-hairline"
          />

          {/* Scroll-driven luminous progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-3 sm:left-4 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent-cyan via-accent to-indigo-500 shadow-[0_0_16px_rgba(56,189,248,0.5)]"
          />

          <ol className="space-y-8 sm:space-y-10 lg:space-y-14">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.li
                  key={exp.company}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="relative grid lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-12 items-start pl-9 sm:pl-12 lg:pl-0"
                >
                  {/* Milestone Node on the Spine */}
                  <div
                    aria-hidden="true"
                    className="absolute left-3 sm:left-4 lg:left-1/2 -translate-x-1/2 top-5 lg:top-6 z-10 flex items-center justify-center"
                  >
                    {exp.isCurrent && (
                      <span className="animate-ping absolute w-6 h-6 rounded-full bg-accent-cyan/40" />
                    )}
                    <span
                      className="w-3.5 h-3.5 rounded-full border-2 border-canvas shadow-[0_0_12px_rgba(56,189,248,0.45)]"
                      style={{ backgroundColor: exp.color || '#38BDF8' }}
                    />
                  </div>

                  {/* Date & Brand Side */}
                  <div
                    className={`flex flex-wrap lg:flex-col items-center justify-between lg:justify-start gap-2.5 sm:gap-3 lg:pt-3 ${
                      isEven
                        ? 'lg:items-end lg:text-right lg:pr-4'
                        : 'lg:order-2 lg:items-start lg:text-left lg:pl-4'
                    }`}
                  >
                    <div className="flex flex-col gap-1.5 lg:items-inherit">
                      <div className={`inline-flex flex-wrap items-center gap-2 ${isEven ? 'lg:justify-end' : ''}`}>
                        <span className="px-3 py-1 rounded-full bg-pill border border-hairline text-xs font-mono text-ink">
                          {exp.period}
                        </span>
                        {exp.isCurrent && (
                          <span className="status-badge px-2.5 py-1 rounded-full text-[11px] font-mono">
                            Current
                          </span>
                        )}
                      </div>

                      <div className={`flex items-center gap-1.5 text-xs font-mono text-ink-muted ${isEven ? 'lg:justify-end' : ''}`}>
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {exp.logo && (
                      <div className="inline-flex items-center px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-white border border-black/10 shadow-xs w-fit">
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          className="h-8 sm:h-9 lg:h-10 max-w-[145px] sm:max-w-[175px] lg:max-w-[195px] w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>

                  {/* Role Card Side */}
                  <div className={isEven ? 'lg:pl-4' : 'lg:order-1 lg:pr-4'}>
                    <div className="studio-card rounded-2xl p-5 sm:p-6 md:p-7 relative overflow-hidden transition-all duration-300">
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[2px] opacity-85"
                        style={{
                          background: `linear-gradient(90deg, ${exp.color || '#38BDF8'}, transparent 75%)`
                        }}
                      />

                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                        <h3 className="text-lg sm:text-xl font-semibold text-ink tracking-tight">
                          {exp.role}
                        </h3>
                        {exp.url ? (
                          <a
                            href={exp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono text-accent-cyan hover:underline"
                          >
                            <span>{exp.company}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-xs font-mono text-ink-secondary">
                            {exp.company}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                        {exp.summary}
                      </p>

                      <ul className="space-y-2.5">
                        {exp.highlights.map((item) => (
                          <li
                            key={item.slice(0, 24)}
                            className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                          >
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: exp.color || '#38BDF8' }}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Earlier Experience (2010–2019) */}
        <div className="mt-12 sm:mt-14 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowEarlier((prev) => !prev)}
            aria-expanded={showEarlier}
            aria-controls="earlier-experience-panel"
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] text-sm font-medium text-ink bg-pill border border-hairline rounded-full hover:border-accent-cyan/50 hover:bg-pill-hover transition-colors cursor-pointer"
          >
            <span>Earlier Experience (2010 – 2019)</span>
            <ChevronDown
              className={`w-4 h-4 text-accent-cyan transition-transform duration-200 ${
                showEarlier ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {showEarlier && (
              <motion.div
                id="earlier-experience-panel"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: EASE }}
                className="w-full overflow-hidden"
              >
                <ol className="mt-6 sm:mt-8 grid md:grid-cols-2 gap-4">
                  {earlierExperience.map((item) => (
                    <li
                      key={item.company}
                      className="studio-card rounded-2xl p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                        <h3 className="text-base font-semibold text-ink">
                          {item.company}
                        </h3>
                        <span className="text-xs font-mono text-ink-muted shrink-0">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-accent-cyan mb-2.5">
                        {item.role} · {item.location}
                      </p>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {item.summary}
                      </p>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;
