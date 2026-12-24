import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/portfolioData';
import ProjectModal from '../ui/ProjectModal';
import TiltCard from '../ui/TiltCard';

const EASE = [0.22, 1, 0.36, 1];
const categories = ['All', 'Design Systems', 'AI & Design Ops', 'Product & UI'];

const findProjectFromUrl = () => {
  if (typeof window === 'undefined') return null;
  const section = new URLSearchParams(window.location.search).get('section');
  if (!section) return null;
  const normalized = section.trim().toLowerCase();
  return projects.find((p) => p.id.toLowerCase() === normalized) || null;
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [originEl, setOriginEl] = useState(null);

  // Sync deep-linked ?section=<projectId> on initial load & browser back/forward
  useEffect(() => {
    const initialProject = findProjectFromUrl();
    if (initialProject) {
      setSelectedProject(initialProject);
    }

    const handlePopState = () => {
      const next = findProjectFromUrl();
      setSelectedProject(next);
      if (!next) setOriginEl(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openProject = useCallback((project, sourceEl = null) => {
    setOriginEl(sourceEl);
    setSelectedProject(project);
    const url = new URL(window.location.href);
    if (url.searchParams.get('section') !== project.id) {
      url.searchParams.set('section', project.id);
      window.history.pushState({ section: project.id }, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    setOriginEl(null);
    const url = new URL(window.location.href);
    if (url.searchParams.has('section')) {
      url.searchParams.delete('section');
      const nextSearch = url.searchParams.toString();
      const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }, []);

  const visibleProjects = projects.filter((p) => !p.hidden);

  const filtered =
    activeCategory === 'All'
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === activeCategory);

  const featuredProjects = filtered.filter((p) => p.featured);
  const archiveProjects = filtered.filter((p) => !p.featured);

  return (
    <section id="work" className="py-16 sm:py-20 md:py-28 border-t border-hairline relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-accent-cyan block mb-2.5 sm:mb-3">
              Selected Work
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-ink">
              Systems, workflows &amp; product craft
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative isolate px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-full transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-btn-primary-ink font-semibold'
                      : 'text-ink-secondary bg-pill border border-hairline hover:bg-pill-hover hover:text-ink'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-0 bg-btn-primary rounded-full z-0 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Visual Case Studies */}
        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-8 sm:mb-10">
            <AnimatePresence mode="popLayout">
              {featuredProjects.map((project, idx) => (
                <TiltCard
                  key={project.id}
                  data-project-card={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
                  className="group relative studio-card rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-300 cursor-pointer focus-within:ring-2 focus-within:ring-accent/60 focus-within:ring-offset-2 focus-within:ring-offset-canvas"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#07090f] border-b border-hairline">
                      <img
                        src={project.thumb}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 shadow-sm">
                        <img
                          src={project.logo}
                          alt={project.client}
                          className="h-4 max-w-[90px] w-auto object-contain"
                        />
                      </div>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white">
                        {project.year}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-semibold text-ink tracking-tight leading-snug mb-2 group-hover:text-accent-cyan transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-ink-secondary leading-relaxed mb-4 sm:mb-5">
                        {project.shortDesc}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tools.slice(0, 4).map((tool) => (
                          <span
                            key={tool}
                            className="px-2.5 py-1 text-[11px] font-mono bg-pill text-ink-secondary rounded-md border border-hairline"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                    <button
                      type="button"
                      onClick={(e) => openProject(project, e.currentTarget.closest('[data-project-card]'))}
                      className="w-full pt-3.5 min-h-[44px] border-t border-hairline flex items-center justify-between text-sm font-medium text-ink group-hover:text-accent-cyan transition-colors cursor-pointer focus:outline-none after:content-[''] after:absolute after:inset-0"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </TiltCard>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Archive & Visual Case Studies */}
        {archiveProjects.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {archiveProjects.map((project, idx) => (
                <TiltCard
                  key={project.id}
                  data-project-card={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE }}
                  className="group relative studio-card rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-300 cursor-pointer focus-within:ring-2 focus-within:ring-accent/60 focus-within:ring-offset-2 focus-within:ring-offset-canvas"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-subtle border-b border-hairline">
                      <img
                        src={project.thumb}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-ink-muted mb-2">
                        <span className="text-accent-bright">{project.client}</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="text-lg font-semibold text-ink tracking-tight mb-2 group-hover:text-accent-cyan transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3">
                        {project.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={(e) => openProject(project, e.currentTarget.closest('[data-project-card]'))}
                      className="w-full pt-3 min-h-[44px] border-t border-hairline flex items-center justify-between text-sm font-medium text-ink group-hover:text-accent-cyan transition-colors cursor-pointer focus:outline-none after:content-[''] after:absolute after:inset-0"
                    >
                      <span>View details</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </TiltCard>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        originEl={originEl}
        onClose={closeProject}
      />
    </section>
  );
};

export default Projects;
