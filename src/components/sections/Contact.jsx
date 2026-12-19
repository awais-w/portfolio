import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/portfolioData';
import ContactForm from '../ui/ContactForm';

const EASE = [0.22, 1, 0.36, 1];

const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 border-t border-hairline relative overflow-hidden">
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse, rgba(59, 130, 246, 0.16) 0%, rgba(59, 130, 246, 0) 70%)'
        }}
        className="pointer-events-none absolute -bottom-36 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="studio-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12"
        >
          <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6 sm:space-y-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-accent-cyan block mb-2.5 sm:mb-3">
                  Contact
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-ink">
                  Let’s build systems that scale
                </h2>
                <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Open to conversations around enterprise design systems leadership, AI-native design-to-code workflows, speaking, and advisory opportunities.
                </p>
              </div>

              <ul className="space-y-1.5 pt-4 border-t border-hairline text-sm">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center justify-between min-h-[44px] py-2 text-ink-secondary hover:text-ink transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-accent-cyan shrink-0" aria-hidden="true" />
                      <span className="truncate">{profile.email}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between min-h-[44px] py-2 text-ink-secondary hover:text-ink transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Linkedin className="w-4 h-4 text-accent-cyan shrink-0" aria-hidden="true" />
                      <span className="truncate">LinkedIn · /in/alwaysawais</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between min-h-[44px] py-2 text-ink-secondary hover:text-ink transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Github className="w-4 h-4 text-accent-cyan shrink-0" aria-hidden="true" />
                      <span className="truncate">GitHub · /awais-w</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between min-h-[44px] py-2 text-ink-secondary hover:text-ink transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <FileText className="w-4 h-4 text-accent-cyan shrink-0" aria-hidden="true" />
                      <span className="truncate">Curriculum Vitae (PDF)</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
