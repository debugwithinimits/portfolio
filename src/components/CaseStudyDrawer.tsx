import React, { useEffect } from 'react';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import { ProjectCaseStudy } from '../data/projects';
import { ProjectVisualPreview } from './ProjectVisualPreview';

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
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <div
        className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#11151C] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Project {project.index} · {project.category} · {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-300 transition hover:border-white/30 hover:text-white active:scale-[0.98]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-8 space-y-8">
          <div>
            <h2
              id="drawer-title"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-base text-gray-400 leading-relaxed">{project.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-white/10 py-5">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-lg font-semibold text-emerald-400">{m.value}</div>
                <div className="mt-1 text-xs text-gray-400">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#151A23] p-5">
            <ProjectVisualPreview projectId={project.id} />
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-gray-400">Problem</h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-gray-200">
              {project.problem}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-gray-400">
              Architecture
            </h3>
            <ul className="mt-3 space-y-2.5 border-l border-emerald-500/40 pl-4">
              {project.architecture.map((item, idx) => (
                <li key={idx} className="text-sm sm:text-base leading-relaxed text-gray-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#0B0D11] transition hover:bg-emerald-400 active:scale-[0.98]"
            >
              View Source <ArrowUpRight size={16} />
            </a>
            {project.doiUrl && (
              <a
                href={project.doiUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-gray-200 transition hover:border-white/40 active:scale-[0.98]"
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
