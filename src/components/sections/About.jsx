import React from 'react';
import { motion } from 'framer-motion';
import { profile, leadershipHighlights } from '../../data/portfolioData';
import ProfileCard from '../ui/ProfileCard';
import LeadershipIcon from '../ui/LeadershipIcon';

const EASE = [0.22, 1, 0.36, 1];

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 border-t border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <ProfileCard />
          </div>

          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-accent-cyan block mb-2.5 sm:mb-3">
                About
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-ink">
                Bridging design systems, code, and AI-enabled delivery
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-5 text-base md:text-lg text-ink-secondary leading-relaxed">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-8 relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-px"
                style={{
                  background:
                    'linear-gradient(to right, var(--hairline) 0%, var(--hairline) 75%, transparent)'
                }}
              />
              <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-5">
                Leadership &amp; Community
              </h3>
              <ul className="grid sm:grid-cols-2">
                {leadershipHighlights.map((item, idx) => {
                  const isLastRow = idx >= leadershipHighlights.length - 2;
                  const isRightCol = idx % 2 === 1;
                  return (
                    <li
                      key={item.title}
                      className={`relative py-5 first:pt-0 last:pb-0 space-y-1.5 sm:px-6 sm:py-5 ${
                        isRightCol ? 'sm:pr-0' : 'sm:pl-0'
                      } ${idx < 2 ? 'sm:pt-0' : ''} ${isLastRow ? 'sm:pb-0' : ''}`}
                    >
                      {/* Horizontal fading divider */}
                      {idx < leadershipHighlights.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-0 inset-x-0 h-px ${
                            isLastRow ? 'sm:hidden' : ''
                          }`}
                          style={{
                            background:
                              'linear-gradient(to right, transparent, var(--hairline) 18%, var(--hairline) 82%, transparent)'
                          }}
                        />
                      )}
                      {/* Vertical fading divider between columns on sm+ */}
                      {isRightCol && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 inset-y-0 w-px hidden sm:block"
                          style={{
                            background:
                              'linear-gradient(to bottom, transparent, var(--hairline) 22%, var(--hairline) 78%, transparent)'
                          }}
                        />
                      )}
                      <div className="flex items-center gap-3 mb-2">
                        <LeadershipIcon title={item.title} />
                        <h4 className="text-sm font-semibold text-ink tracking-tight leading-snug">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {item.detail}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
