import React, { useEffect, useId, useRef } from 'react';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import CustomProjectDetails from './CustomProjectDetails';

const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Fallback for browsers without native closedby="any" support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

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
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    onClose();
  };

  const hasLegacyCustomDetails =
    project && ['natwest_ui', 'accolade_ui'].includes(project.id);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={titleId}
      onClose={handleClose}
      {...{ closedby: 'any' }}
    >
      {project && (
        <>
          {/* Modal Header */}
          <div className="flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-hairline bg-surface shrink-0">
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-mono text-accent-cyan truncate">
                {project.client} · {project.year}
              </p>
              <h1
                id={titleId}
                className="text-base sm:text-lg md:text-xl font-semibold text-ink truncate"
              >
                {project.title}
              </h1>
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
                onClick={() => dialogRef.current?.close()}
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
                      className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/25 to-transparent"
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

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h2 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-3">
                        Overview
                      </h2>
                      <p className="text-base text-ink-secondary leading-relaxed">
                        {project.caseStudy.overview}
                      </p>
                    </div>
                    <div>
                      <h2 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-3">
                        Challenge
                      </h2>
                      <p className="text-base text-ink-secondary leading-relaxed">
                        {project.caseStudy.challenge}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 studio-card rounded-2xl">
                    <h2 className="text-xs font-mono uppercase tracking-wider text-accent-cyan mb-5">
                      Key Outcomes &amp; Architecture
                    </h2>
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

                  <div>
                    <h2 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-3">
                      Tools &amp; Stack
                    </h2>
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
        </>
      )}
    </dialog>
  );
};

export default ProjectModal;
