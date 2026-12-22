import React, { useEffect } from 'react';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import { ProjectCaseStudy } from '../data/projects';

interface CaseStudyDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/30 backdrop-blur-[2px] transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <div
        className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-hairline bg-paper p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-hairline pb-5">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Case Study {project.index} · {project.category} · {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink transition hover:border-ink active:scale-[0.98]"
          >
            <X size={16} weight="regular" />
          </button>
        </div>

        <div className="mt-8 space-y-8">
          <div>
            <h2 id="drawer-title" className="font-serif text-4xl sm:text-5xl tracking-tight text-ink">
              {project.title}
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">{project.subtitle}</p>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-hairline py-5">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-xl font-medium text-ink">{m.value}</div>
                <div className="mt-1 text-xs text-muted">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Problem */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">The Problem</h3>
            <p className="mt-2 text-base leading-relaxed text-ink/90">{project.problem}</p>
          </div>

          {/* Architecture */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
              System Architecture
            </h3>
            <ul className="mt-3 space-y-3 border-l border-hairline pl-4">
              {project.architecture.map((item, idx) => (
                <li key={idx} className="text-sm sm:text-base leading-relaxed text-ink/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Optional Snippet */}
          {project.snippet && (
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                {project.snippetLabel || 'Example'}
              </h3>
              <pre className="mt-2 overflow-x-auto rounded-md border border-hairline bg-white/70 p-4 font-mono text-xs sm:text-sm text-ink">
                {project.snippet}
              </pre>
            </div>
          )}

          {/* Stack */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Stack</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-hairline bg-white/60 px-3 py-1 font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-accent active:scale-[0.98]"
            >
              View Repository <ArrowUpRight size={16} />
            </a>
            {project.doiUrl && (
              <a
                href={project.doiUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink active:scale-[0.98]"
              >
                Zenodo DOI <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
