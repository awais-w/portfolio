import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile, heroMetrics, selectedImpact } from '../../data/portfolioData';
import BackgroundBlobs from '../ui/BackgroundBlobs';
import Caricature from '../ui/Caricature';
import ImpactIcon from '../ui/ImpactIcon';

const EASE = [0.22, 1, 0.36, 1];

const Hero = () => {
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden min-h-screen min-h-[100dvh] pt-24 pb-12 sm:pt-28 sm:pb-14 md:pt-24 md:pb-0 flex flex-col"
      >
        <BackgroundBlobs />

        {/* Subtle architectural grid & soft frosted wash for text readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-studio-grid [mask-image:radial-gradient(ellipse_85%_70%_at_40%_30%,#000_40%,transparent_100%)] z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-canvas/20 z-0"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full flex-1 flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 flex-1 items-center md:items-stretch">
            {/* Editorial Intro Column */}
            <div className="md:col-span-7 lg:col-span-7 text-left self-center md:py-12 lg:py-16">
              {/* Desktop / Tablet (md+): single unified inline eyebrow pill */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
                className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/80 backdrop-blur-md border border-hairline text-xs font-mono text-accent tracking-wide shadow-xs mb-6"
              >
                {profile.heroEyebrowItems.map((item, idx) => (
                  <React.Fragment key={item.label}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-ink-muted">
                        ·
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <span aria-hidden="true" className="text-[13px] leading-none">
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>
                  </React.Fragment>
                ))}
              </motion.div>

              {/* Narrow viewports (< md): wrap eyebrow+caricature row & h1 in w-fit so caricature ALWAYS aligns to the end of "Awais Waheed", even on 320px */}
              <div className="inline-flex flex-col w-fit max-w-full md:contents">
                <div className="relative flex md:hidden items-end justify-start mb-1.5 -mt-4 w-full min-h-[168px] sm:min-h-[215px]">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
                    className="relative z-10 flex flex-col items-start gap-2 pb-2 min-w-0"
                  >
                    {profile.heroEyebrowItems.map((item) => (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/85 backdrop-blur-md border border-hairline text-[11px] sm:text-xs font-mono text-accent tracking-wide shadow-xs whitespace-nowrap"
                      >
                        <span aria-hidden="true" className="text-[12px] sm:text-[13px] leading-none">
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
                    className="absolute -right-5 sm:-right-9 -bottom-1 z-0 pointer-events-none"
                  >
                    <Caricature canvasClassName="w-[clamp(112px,31vw,185px)]" />
                  </motion.div>
                </div>

                {/* Name + Punchy Positioning Lockup */}
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
                  className="text-[clamp(2.4rem,13vw,4.15rem)] sm:text-[4.25rem] md:text-[4.9rem] lg:text-[5.25rem] xl:text-[5.55rem] font-extralight tracking-[-0.025em] text-ink leading-[1.02] whitespace-nowrap"
                >
                  {profile.heroHeadline}
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
                className="mt-4 sm:mt-5 text-xl sm:text-2xl lg:text-[1.65rem] font-light text-ink leading-snug tracking-tight max-w-xl"
              >
                {profile.heroLead}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
                className="mt-3.5 text-sm sm:text-base text-ink-secondary leading-relaxed max-w-xl"
              >
                {profile.heroSubheadline}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
                className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
              >
                <a
                  href="#work"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] bg-btn-primary text-btn-primary-ink rounded-full text-sm font-semibold hover:bg-accent hover:text-white transition-colors duration-200 shadow-lg"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-3">
                  <a
                    href="#contact"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] bg-surface/80 backdrop-blur-md text-ink border border-hairline rounded-full text-sm font-medium hover:bg-surface transition-colors duration-200 shadow-xs"
                  >
                    Get in Touch
                  </a>

                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-3.5 min-h-[48px] text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
                  >
                    <span>Download CV</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>

              {/* Experience & Delivery Metrics */}
              <motion.dl
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.36, ease: EASE }}
                className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-hairline grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5"
              >
                {heroMetrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col gap-1">
                    <div className="flex flex-col-reverse gap-1">
                      <dt className="text-[11px] font-mono uppercase tracking-wider text-accent-cyan">
                        {metric.label}
                      </dt>
                      <dd className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                        {metric.value}
                      </dd>
                    </div>
                    <p className="text-[11px] sm:text-xs text-ink-muted leading-snug">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Responsive Multi-Part Animated Avatar Column anchored flush to bottom hero border */}
            <motion.div
              initial={{ opacity: 0, x: 90 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              className="hidden md:flex md:col-span-5 lg:col-span-5 justify-start items-end self-end overflow-visible md:-mb-[14px] lg:-mb-[16px] md:-ml-10 lg:-ml-8 xl:-ml-6"
            >
              <Caricature />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Selected Impact Strip — open editorial layout separated by tapered fading dividers */}
      <div className="relative z-10 border-t border-b border-hairline bg-canvas py-10 sm:py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {selectedImpact.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
              className={`relative py-6 first:pt-0 last:pb-0 sm:px-6 sm:py-6 ${
                idx % 2 === 0 ? 'sm:pl-0' : 'sm:pr-0'
              } ${idx < 2 ? 'sm:pt-0' : 'sm:pb-0'} lg:py-1 lg:px-6 lg:first:pl-0 lg:last:pr-0`}
            >
              {/* Horizontal fading divider (mobile between all rows; tablet after row 1) */}
              {idx < selectedImpact.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0 inset-x-0 h-px lg:hidden ${
                    idx >= 2 ? 'sm:hidden' : ''
                  }`}
                  style={{
                    background:
                      'linear-gradient(to right, transparent, var(--hairline) 18%, var(--hairline) 82%, transparent)'
                  }}
                />
              )}

              {/* Vertical fading divider (desktop between columns; tablet on right column) */}
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 inset-y-0 w-px hidden ${
                    idx % 2 === 1 ? 'sm:block' : 'lg:block'
                  }`}
                  style={{
                    background:
                      'linear-gradient(to bottom, transparent, var(--hairline) 22%, var(--hairline) 78%, transparent)'
                  }}
                />
              )}

              <div className="mb-3.5">
                <ImpactIcon index={item.index} />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                <span className="text-ink-muted">{item.index}</span>
                <span className="text-accent-cyan">{item.metric}</span>
              </div>
              <h2 className="text-base font-semibold text-ink tracking-tight mb-1.5">
                {item.title}
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
