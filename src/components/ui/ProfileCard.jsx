import React from 'react';
import { MapPin, Mail, FileText, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/portfolioData';

const ProfileCard = () => {
  return (
    <div className="relative flex flex-col justify-between pb-6 lg:pb-0 lg:pr-8">
      <div>
        <div className="pb-5 mb-5 relative">
          <h3 className="text-xl font-semibold text-ink tracking-tight">
            {profile.name}
          </h3>
          <p className="text-sm text-ink-secondary mt-1 leading-relaxed">
            Product Designer · Design Technologist · Design System Specialist
          </p>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 h-px"
            style={{
              background:
                'linear-gradient(to right, var(--hairline) 0%, var(--hairline) 70%, transparent)'
            }}
          />
        </div>

        <ul className="space-y-1.5 sm:space-y-2 text-sm">
          <li className="flex items-center gap-3 py-1 text-ink-secondary">
            <MapPin className="w-4 h-4 text-accent-cyan shrink-0" aria-hidden="true" />
            <span>{profile.location}</span>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 py-1.5 text-ink-secondary hover:text-ink transition-colors"
            >
              <Mail className="w-4 h-4 text-accent-cyan shrink-0" aria-hidden="true" />
              <span className="truncate">{profile.email}</span>
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 py-1.5 text-ink-secondary hover:text-ink transition-colors"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Linkedin className="w-4 h-4 text-accent-cyan shrink-0" aria-hidden="true" />
                <span className="truncate">linkedin.com/in/alwaysawais</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 py-1.5 text-ink-secondary hover:text-ink transition-colors"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Github className="w-4 h-4 text-accent-cyan shrink-0" aria-hidden="true" />
                <span className="truncate">github.com/awais-w</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <div className="mt-5 pt-5 relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-px"
          style={{
            background:
              'linear-gradient(to right, var(--hairline) 0%, var(--hairline) 70%, transparent)'
          }}
        />
        <a
          href={profile.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] bg-btn-primary text-btn-primary-ink hover:bg-accent hover:text-white text-sm font-semibold rounded-full transition-colors duration-200"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Download CV (PDF)</span>
        </a>
      </div>

      {/* Horizontal fading divider below profile on mobile/tablet */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px lg:hidden"
        style={{
          background:
            'linear-gradient(to right, transparent, var(--hairline) 18%, var(--hairline) 82%, transparent)'
        }}
      />
      {/* Vertical fading divider beside profile on desktop */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 inset-y-0 w-px hidden lg:block"
        style={{
          background:
            'linear-gradient(to bottom, transparent, var(--hairline) 15%, var(--hairline) 85%, transparent)'
        }}
      />
    </div>
  );
};

export default ProfileCard;
