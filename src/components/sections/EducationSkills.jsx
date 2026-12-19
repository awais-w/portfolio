import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { skillGroups, toolStack, education } from '../../data/portfolioData';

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

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-8 sm:mb-10">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
                className="studio-card rounded-2xl p-5 sm:p-6 md:p-7"
              >
                <h3 className="text-lg font-semibold text-ink tracking-tight">
                  {group.category}
                </h3>
                <p className="text-sm text-ink-secondary mt-1.5 mb-4 sm:mb-5">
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
            ))}
          </div>

          {/* Visual Tools Strip */}
          <div className="studio-card rounded-2xl p-5 sm:p-6 md:p-8">
            <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-5 sm:mb-6">
              Core Tools &amp; Platforms
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
              {toolStack.map((tool, idx) => (
                <motion.li
                  key={tool.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE }}
                  className="group flex flex-col items-center justify-center gap-2 p-3.5 sm:p-4 rounded-xl bg-pill border border-hairline hover:border-accent-cyan/40 hover:bg-pill-hover transition-all duration-200"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white border border-black/10 p-1.5 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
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
              ))}
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="pt-12 sm:pt-14 border-t border-hairline">
          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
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
