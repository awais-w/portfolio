import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { skillGroups, toolStack, education } from '../../data/portfolioData';
import CapabilityIcon from '../ui/CapabilityIcon';

const EASE = [0.22, 1, 0.36, 1];

const EducationSkills = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 md:py-28 border-t border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-20">
        {/* Core Expertise & Technical Skills */}
        <div>
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs font-mono uppercase tracking-wider text-accent-cyan block mb-2.5 sm:mb-3">
              Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-ink">
              Technical stack &amp; design systems craft
            </h2>
          </div>

          <div className="grid md:grid-cols-2 mb-12 sm:mb-14">
            {skillGroups.map((group, idx) => {
              const isLastRow = idx >= skillGroups.length - 2;
              const isRightCol = idx % 2 === 1;
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
                  className={`relative py-7 first:pt-0 last:pb-0 md:px-8 md:py-7 ${
                    isRightCol ? 'md:pr-0' : 'md:pl-0'
                  } ${idx < 2 ? 'md:pt-0' : ''} ${isLastRow ? 'md:pb-0' : ''}`}
                >
                  {/* Horizontal fading divider */}
                  {idx < skillGroups.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute bottom-0 inset-x-0 h-px ${
                        isLastRow ? 'md:hidden' : ''
                      }`}
                      style={{
                        background:
                          'linear-gradient(to right, transparent, var(--hairline) 18%, var(--hairline) 82%, transparent)'
                      }}
                    />
                  )}
                  {/* Vertical fading divider between columns on md+ */}
                  {isRightCol && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 inset-y-0 w-px hidden md:block"
                      style={{
                        background:
                          'linear-gradient(to bottom, transparent, var(--hairline) 20%, var(--hairline) 80%, transparent)'
                      }}
                    />
                  )}

                  <div className="flex items-center gap-3.5 mb-2">
                    <CapabilityIcon category={group.category} />
                    <h3 className="text-lg font-semibold text-ink tracking-tight leading-snug">
                      {group.category}
                    </h3>
                  </div>
                  <p className="text-sm text-ink-secondary mb-4 sm:mb-5 leading-relaxed">
                    {group.description}
                  </p>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="px-2.5 sm:px-3 py-1.5 text-xs font-mono bg-pill text-ink-secondary rounded-lg border border-hairline"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Visual Tools Strip — open layout separated by tapered fading top hairline */}
          <div className="relative pt-10 sm:pt-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px"
              style={{
                background:
                  'linear-gradient(to right, transparent, var(--hairline) 15%, var(--hairline) 85%, transparent)'
              }}
            />
            <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-6 sm:mb-8">
              Core Tools &amp; Platforms
            </h3>
            <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
              {toolStack.map((tool, idx) => {
                const showBottomMobile = idx < toolStack.length - 3;
                const showBottomSm = idx < toolStack.length - 4;
                const showBottomMd = idx < toolStack.length - 6;
                const showLeftMobile = idx % 3 !== 0;
                const showLeftSm = idx % 4 !== 0;
                const showLeftMd = idx % 6 !== 0;

                const bottomVis = [
                  showBottomMobile ? 'block' : 'hidden',
                  showBottomSm ? 'sm:block' : 'sm:hidden',
                  showBottomMd ? 'md:block' : 'md:hidden'
                ].join(' ');

                const leftVis = [
                  showLeftMobile ? 'block' : 'hidden',
                  showLeftSm ? 'sm:block' : 'sm:hidden',
                  showLeftMd ? 'md:block' : 'md:hidden'
                ].join(' ');

                return (
                  <motion.li
                    key={tool.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE }}
                    className="group relative flex flex-col items-center justify-center gap-2.5 py-5 px-3 sm:py-6 sm:px-4 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {/* Horizontal fading divider between rows */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute bottom-0 inset-x-0 h-px ${bottomVis}`}
                      style={{
                        background:
                          'linear-gradient(to right, transparent, var(--hairline) 20%, var(--hairline) 80%, transparent)'
                      }}
                    />
                    {/* Vertical fading divider between columns */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-0 inset-y-0 w-px ${leftVis}`}
                      style={{
                        background:
                          'linear-gradient(to bottom, transparent, var(--hairline) 22%, var(--hairline) 78%, transparent)'
                      }}
                    />
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-black/10 p-2 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
                      <img
                        src={tool.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-[11px] sm:text-xs font-mono text-ink-secondary group-hover:text-ink transition-colors text-center leading-tight">
                      {tool.name}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Education — open layout separated by tapered fading dividers */}
        <div className="relative pt-12 sm:pt-14">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-px"
            style={{
              background:
                'linear-gradient(to right, transparent, var(--hairline) 15%, var(--hairline) 85%, transparent)'
            }}
          />
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-wider text-accent-cyan block mb-2">
                Education
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.025em] text-ink">
                Academic foundation
              </h2>
            </div>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4 sm:gap-5">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  className="studio-card rounded-2xl p-5 sm:p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-soft border border-accent-bright/25 text-accent-cyan flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-ink-secondary mt-0.5">
                      {edu.institution}
                    </p>
                    <p className="text-xs font-mono text-ink-muted mt-2">
                      {edu.period}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
