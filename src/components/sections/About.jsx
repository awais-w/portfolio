import React from 'react';
import { motion } from 'framer-motion';
import { profile, leadershipHighlights } from '../../data/portfolioData';
import ProfileCard from '../ui/ProfileCard';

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

            <div className="pt-6 border-t border-hairline">
              <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-4">
                Leadership &amp; Community
              </h3>
              <ul className="grid sm:grid-cols-2 gap-4">
                {leadershipHighlights.map((item) => (
                  <li
                    key={item.title}
                    className="p-5 studio-card rounded-2xl space-y-1.5"
                  >
                    <h4 className="text-sm font-semibold text-ink tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
