import React, { useCallback, useEffect, useId, useLayoutEffect, useRef } from 'react';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import CustomProjectDetails from './CustomProjectDetails';
import MetricsInfographic from './MetricsInfographic';

const MORPH_OPEN_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const MORPH_CLOSE_EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const MORPH_OPEN_MS = 420;
const MORPH_CLOSE_MS = 280;

const getFlipTransform = (sourceRect, targetRect) => {
  const dx = sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
  const dy = sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);
  const sx = Math.max(0.05, sourceRect.width / targetRect.width);
  const sy = Math.max(0.05, sourceRect.height / targetRect.height);
  return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ProjectModal = ({ project, originEl, onClose }) => {
  const dialogRef = useRef(null);
  const contentRef = useRef(null);
  const activeOriginRef = useRef(null);
  const isClosingRef = useRef(false);
  const animsRef = useRef([]);
  const titleId = useId();

  const cancelAnims = useCallback(() => {
    animsRef.current.forEach((anim) => anim.cancel());
    animsRef.current = [];
  }, []);

  const restoreOrigin = useCallback(() => {
    if (activeOriginRef.current) {
      activeOriginRef.current.style.opacity = '';
      activeOriginRef.current = null;
    }
  }, []);

  const finalizeClose = useCallback(() => {
    const dialog = dialogRef.current;
    cancelAnims();
    restoreOrigin();
    isClosingRef.current = false;
    if (dialog) {
      dialog.removeAttribute('data-closing');
      dialog.removeAttribute('data-morph');
      if (dialog.open) {
        dialog.returnValue = '';
        dialog.close();
      }
    }
  }, [cancelAnims, restoreOrigin]);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || isClosingRef.current) return;

    const source = activeOriginRef.current;
    const canMorph =
      source &&
      document.body.contains(source) &&
      !prefersReducedMotion() &&
      typeof dialog.animate === 'function';

    if (!canMorph) {
      dialog.close();
      return;
    }

    isClosingRef.current = true;
    cancelAnims();

    const targetRect = dialog.getBoundingClientRect();
    const sourceRect = source.getBoundingClientRect();

    // If card scrolled completely out of viewport, fade out gracefully instead
    const offscreen =
      sourceRect.bottom < 0 ||
      sourceRect.top > window.innerHeight ||
      sourceRect.right < 0 ||
      sourceRect.left > window.innerWidth;

    dialog.setAttribute('data-morph', 'true');
    dialog.setAttribute('data-closing', 'true');

    const endTransform = offscreen
      ? 'translate3d(0, 16px, 0) scale(0.96)'
      : getFlipTransform(sourceRect, targetRect);

    const dialogAnim = dialog.animate(
      [
        { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
        { transform: endTransform, opacity: 0 },
      ],
      {
        duration: MORPH_CLOSE_MS,
        easing: MORPH_CLOSE_EASE,
        fill: 'forwards',
      }
    );

    const innerAnims = [];
    if (contentRef.current) {
      innerAnims.push(
        contentRef.current.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          {
            duration: Math.round(MORPH_CLOSE_MS * 0.55),
            easing: 'ease-in',
            fill: 'forwards',
          }
        )
      );
    }

    animsRef.current = [dialogAnim, ...innerAnims];

    dialogAnim.onfinish = () => {
      finalizeClose();
    };
  }, [cancelAnims, finalizeClose]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      isClosingRef.current = false;
      cancelAnims();

      const canMorph =
        originEl &&
        document.body.contains(originEl) &&
        !prefersReducedMotion() &&
        typeof dialog.animate === 'function';

      if (canMorph) {
        activeOriginRef.current = originEl;
        dialog.setAttribute('data-morph', 'true');
        dialog.removeAttribute('data-closing');

        const sourceRect = activeOriginRef.current.getBoundingClientRect();
        if (!dialog.open) {
          dialog.showModal();
        }
        const targetRect = dialog.getBoundingClientRect();
        activeOriginRef.current.style.opacity = '0';

        const startTransform = getFlipTransform(sourceRect, targetRect);
        const dialogAnim = dialog.animate(
          [
            { transform: startTransform, opacity: 0.88 },
            { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
          ],
          {
            duration: MORPH_OPEN_MS,
            easing: MORPH_OPEN_EASE,
          }
        );

        const innerAnims = [];
        if (contentRef.current) {
          innerAnims.push(
            contentRef.current.animate(
              [
                { opacity: 0, transform: 'translate3d(0, 10px, 0)' },
                { opacity: 1, transform: 'translate3d(0, 0, 0)' },
              ],
              {
                duration: 280,
                delay: 90,
                easing: MORPH_OPEN_EASE,
                fill: 'backwards',
              }
            )
          );
        }

        animsRef.current = [dialogAnim, ...innerAnims];
      } else {
        restoreOrigin();
        dialog.removeAttribute('data-morph');
        dialog.removeAttribute('data-closing');
        if (!dialog.open) {
          dialog.showModal();
        }
      }
    } else if (dialog.open) {
      finalizeClose();
    } else {
      restoreOrigin();
    }
  }, [project, originEl, cancelAnims, finalizeClose, restoreOrigin]);

  useEffect(() => {
    return () => {
      cancelAnims();
      restoreOrigin();
    };
  }, [cancelAnims, restoreOrigin]);

  // Animate backdrop clicks (outside dialog bounds) in all browsers
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        requestClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [requestClose]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    cancelAnims();
    restoreOrigin();
    isClosingRef.current = false;
    if (dialog) {
      dialog.removeAttribute('data-closing');
      dialog.removeAttribute('data-morph');
      dialog.returnValue = '';
    }
    onClose();
  };

  const handleCancel = (e) => {
    e.preventDefault();
    requestClose();
  };

  const hasLegacyCustomDetails =
    project && ['natwest_ui', 'accolade_ui'].includes(project.id);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={titleId}
      onClose={handleClose}
      onCancel={handleCancel}
    >
      {project && (
        <div ref={contentRef} className="flex flex-col flex-1 min-h-0">
          {/* Modal Header */}
          <div className="flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-hairline bg-surface shrink-0">
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-mono text-accent-cyan truncate">
                {project.client} · {project.year}
              </p>
              <h2
                id={titleId}
                className="text-base sm:text-lg md:text-xl font-semibold text-ink truncate"
              >
                {project.title}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {project.contentUrl && (
                <a
                  href={project.contentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open case study in new tab"
                  className="inline-flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] px-2.5 sm:px-3 py-2 text-xs font-medium text-accent-cyan hover:bg-pill rounded-lg transition-colors"
                >
                  <span className="hidden sm:inline">Open in New Tab</span>
                  <ExternalLink className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                autoFocus
                onClick={requestClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full text-ink-secondary hover:text-ink hover:bg-pill transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto bg-canvas">
            {project.caseStudy ? (
              <div>
                {project.thumb && (
                  <div className="relative h-56 sm:h-72 overflow-hidden border-b border-hairline bg-[#07090f]">
                    <img
                      src={project.thumb}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#07090f]/40 via-transparent to-transparent"
                    />
                  </div>
                )}

                <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 sm:space-y-10">
                  <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-hairline">
                    {project.logo && (
                      <div className="px-3.5 py-2 rounded-lg bg-white border border-black/10 shadow-xs">
                        <img
                          src={project.logo}
                          alt={project.client}
                          className="h-6 w-auto object-contain"
                        />
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {project.industry.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-mono bg-pill border border-hairline text-ink-secondary rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <dl className="grid sm:grid-cols-3 gap-4">
                    {project.caseStudy.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="p-4 studio-card rounded-xl"
                      >
                        <dt className="text-xs font-mono text-ink-muted mb-1">
                          {item.label}
                        </dt>
                        <dd className="text-sm font-semibold text-ink">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {project.id === 'forge_ai' && <MetricsInfographic />}

                  <div className="space-y-4">
                    {project.caseStudy.subtitle && (
                      <p className="text-lg sm:text-xl font-light text-ink leading-snug tracking-tight max-w-3xl">
                        {project.caseStudy.subtitle}
                      </p>
                    )}
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-3">
                          Overview
                        </h3>
                        <p className="text-base text-ink-secondary leading-relaxed">
                          {project.caseStudy.overview}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-3">
                          The Challenge
                        </h3>
                        <p className="text-base text-ink-secondary leading-relaxed">
                          {project.caseStudy.challenge}
                        </p>
                      </div>
                    </div>

                    {project.caseStudy.challengePoints && (
                      <ul className="grid sm:grid-cols-2 gap-3 pt-2">
                        {project.caseStudy.challengePoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-hairline text-sm text-ink-secondary leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {project.caseStudy.direction && (
                    <div className="p-6 md:p-7 rounded-2xl border border-hairline bg-surface/70">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-2.5">
                        Setting the Direction
                      </h3>
                      <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
                        {project.caseStudy.direction}
                      </p>
                    </div>
                  )}

                  {project.caseStudy.processSteps && (
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-4">
                        The Process: Build Foundations First
                      </h3>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {project.caseStudy.processSteps.map((item) => (
                          <div key={item.step} className="p-5 studio-card rounded-xl">
                            <span className="text-[11px] font-mono text-accent-cyan block mb-2">
                              {item.step}
                            </span>
                            <h4 className="text-sm font-semibold text-ink mb-1.5">
                              {item.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.caseStudy.tokenArchitecture && (
                    <div className="space-y-5">
                      <div>
                        <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-2.5">
                          Layered Token Architecture
                        </h3>
                        <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
                          {project.caseStudy.tokenArchitecture.summary}
                        </p>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-hairline bg-surface">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="border-b border-hairline text-xs font-mono uppercase tracking-wider text-ink-muted">
                              <th className="px-4 py-3 font-medium">Layer</th>
                              <th className="px-4 py-3 font-medium">Purpose</th>
                              <th className="px-4 py-3 font-medium">Example Role</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-hairline">
                            {project.caseStudy.tokenArchitecture.layers.map((row) => (
                              <tr key={row.layer}>
                                <td className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                                  {row.layer}
                                </td>
                                <td className="px-4 py-3 text-ink-secondary">{row.purpose}</td>
                                <td className="px-4 py-3 text-ink-secondary">{row.example}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {project.caseStudy.tokenArchitecture.image && (
                        <figure className="rounded-2xl overflow-hidden border border-hairline bg-surface">
                          <img
                            src={project.caseStudy.tokenArchitecture.image}
                            alt={project.caseStudy.tokenArchitecture.caption}
                            className="w-full max-h-[540px] object-contain bg-[#3f3f3f] p-2 sm:p-4"
                            loading="lazy"
                          />
                          <figcaption className="px-4 py-3 text-xs font-mono text-ink-muted border-t border-hairline">
                            {project.caseStudy.tokenArchitecture.caption}
                          </figcaption>
                        </figure>
                      )}
                    </div>
                  )}

                  {project.caseStudy.componentsSection && (
                    <div className="space-y-5">
                      <div>
                        <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-2.5">
                          Components Designed for Their Consumers
                        </h3>
                        <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
                          {project.caseStudy.componentsSection.summary}
                        </p>
                      </div>

                      {project.caseStudy.componentsSection.image && (
                        <figure className="rounded-2xl overflow-hidden border border-hairline bg-surface">
                          <img
                            src={project.caseStudy.componentsSection.image}
                            alt={project.caseStudy.componentsSection.caption}
                            className="w-full h-auto object-contain bg-white"
                            loading="lazy"
                          />
                          <figcaption className="px-4 py-3 text-xs font-mono text-ink-muted border-t border-hairline">
                            {project.caseStudy.componentsSection.caption}
                          </figcaption>
                        </figure>
                      )}

                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                        {project.caseStudy.componentsSection.criteria.map((c) => (
                          <div key={c.title} className="p-4 rounded-xl bg-surface border border-hairline">
                            <h4 className="text-xs font-mono uppercase tracking-wide text-ink mb-1">
                              {c.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {c.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.caseStudy.specialistLibraries && (
                    <div className="space-y-5">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan">
                        Beyond Core UI: Specialist Libraries
                      </h3>
                      <div className="grid md:grid-cols-1 gap-5">
                        {project.caseStudy.specialistLibraries.map((lib) => (
                          <figure
                            key={lib.title}
                            className="rounded-2xl overflow-hidden border border-hairline bg-surface"
                          >
                            <div className="bg-white border-b border-hairline">
                              <img
                                src={lib.image}
                                alt={lib.source}
                                className={
                                  lib.imageClassName ||
                                  'w-full max-h-[520px] object-contain p-2 sm:p-4'
                                }
                                loading="lazy"
                              />
                            </div>
                            <figcaption className="p-5 space-y-1.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-ink">
                                  {lib.title}
                                </span>
                                <span className="text-[11px] font-mono text-accent-cyan">
                                  {lib.source}
                                </span>
                              </div>
                              <p className="text-sm text-ink-secondary leading-relaxed">
                                {lib.summary}
                              </p>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.caseStudy.storybookAndMcp && (
                    <div className="space-y-5">
                      <div>
                        <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-2.5">
                          Storybook &amp; Automated Figma-to-Code (MCP)
                        </h3>
                        <p className="text-sm md:text-base text-ink-secondary leading-relaxed">
                          {project.caseStudy.storybookAndMcp.summary}
                        </p>
                      </div>

                      {project.caseStudy.storybookAndMcp.image && (
                        <figure className="rounded-2xl overflow-hidden border border-hairline bg-surface">
                          <img
                            src={project.caseStudy.storybookAndMcp.image}
                            alt={project.caseStudy.storybookAndMcp.caption}
                            className="w-full h-auto object-cover bg-[#18191e]"
                            loading="lazy"
                          />
                          <figcaption className="px-4 py-3 text-xs font-mono text-ink-muted border-t border-hairline">
                            {project.caseStudy.storybookAndMcp.caption}
                          </figcaption>
                        </figure>
                      )}

                      <div className="grid sm:grid-cols-2 gap-4">
                        {project.caseStudy.storybookAndMcp.steps.map((s) => (
                          <div key={s.step} className="p-5 studio-card rounded-xl">
                            <span className="text-[11px] font-mono text-accent-cyan block mb-1.5">
                              {s.step}
                            </span>
                            <h4 className="text-sm font-semibold text-ink mb-1.5">
                              {s.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {s.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.caseStudy.governance && (
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-4">
                        Governance: Keeping Forge Healthy
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {project.caseStudy.governance.map((item, idx) => (
                          <div key={item.title} className="p-5 studio-card rounded-xl">
                            <span className="text-[11px] font-mono text-ink-muted block mb-1.5">
                              0{idx + 1}
                            </span>
                            <h4 className="text-sm font-semibold text-ink mb-1.5">
                              {item.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.caseStudy.impactMetrics && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan">
                        Measuring Impact
                      </h3>
                      <div className="overflow-x-auto rounded-xl border border-hairline bg-surface">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="border-b border-hairline text-xs font-mono uppercase tracking-wider text-ink-muted">
                              <th className="px-4 py-3 font-medium">Measure</th>
                              <th className="px-4 py-3 font-medium">Target / Metric</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-hairline">
                            {project.caseStudy.impactMetrics.map((row) => (
                              <tr key={row.measure}>
                                <td className="px-4 py-3 text-ink font-medium">{row.measure}</td>
                                <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                                  {row.highlight && (
                                    <strong className="font-semibold text-ink mr-1">
                                      {row.highlight}
                                    </strong>
                                  )}
                                  {row.value}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {project.caseStudy.impactNote && (
                        <p className="text-xs font-mono text-ink-muted">
                          Note: {project.caseStudy.impactNote}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="p-6 md:p-8 studio-card rounded-2xl space-y-4">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-accent-cyan">
                      Key Outcomes &amp; Architecture
                    </h3>
                    {project.caseStudy.outcomeSummary && (
                      <p className="text-sm md:text-base text-ink leading-relaxed">
                        {project.caseStudy.outcomeSummary}
                      </p>
                    )}
                    <ul className="space-y-3.5">
                      {project.caseStudy.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-3 text-sm md:text-base text-ink-secondary leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-5 h-5 text-accent-cyan shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.caseStudy.sources && (
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-3">
                        Source Figma Libraries
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.caseStudy.sources.map((src) => (
                          <a
                            key={src.label}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-pill border border-hairline text-accent-cyan hover:bg-surface rounded-lg transition-colors"
                          >
                            <span>{src.label}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-3">
                      Tools &amp; Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1.5 text-xs font-mono bg-pill border border-hairline text-ink rounded-lg"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : hasLegacyCustomDetails ? (
              <CustomProjectDetails project={project} />
            ) : project.contentUrl ? (
              <iframe
                src={project.contentUrl}
                title={project.title}
                className="w-full h-full border-0 min-h-[540px] bg-white"
              />
            ) : null}
          </div>
        </div>
      )}
    </dialog>
  );
};

export default ProjectModal;
