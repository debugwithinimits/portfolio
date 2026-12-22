import React, { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  GithubLogo,
  LinkedinLogo,
  Terminal,
} from '@phosphor-icons/react';
import { PROJECTS, ProjectCaseStudy, ProjectCategory } from './data/projects';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';

const FILTERS: Array<'All' | ProjectCategory> = ['All', 'AI & LLMs', 'Quant & BI', 'Systems'];

const STACK_ROWS = [
  {
    domain: 'Languages',
    items: 'Python, C++, TypeScript, JavaScript, SQL, HTML5 / CSS3',
  },
  {
    domain: 'AI & Multi-Agent',
    items: 'LLM Tooling, Prompt Compression, Multi-Agent Orchestration, RAG',
  },
  {
    domain: 'Backend & Quant',
    items: 'FastAPI, Quantitative Modeling, Document Processing, pytest',
  },
  {
    domain: 'Web & Delivery',
    items: 'React, Next.js, Tailwind CSS, Vite, GitHub Actions, Vercel',
  },
];

export const App: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [copiedHandle, setCopiedHandle] = useState(false);

  const filteredProjects =
    selectedFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedFilter);

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText('@debugwithinimits');
      setCopiedHandle(true);
      setTimeout(() => setCopiedHandle(false), 1800);
    } catch {
      setCopiedHandle(false);
    }
  };

  return (
    <div className="min-h-[100svh] bg-paper text-ink">
      {/* Top Editorial Navigation */}
      <header className="border-b border-hairline">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-medium tracking-tight">
            <Terminal size={18} className="text-accent" />
            <span>Parteek Joon</span>
            <span className="hidden font-mono text-xs text-muted sm:inline">
              / @debugwithinimits
            </span>
          </a>

          <nav className="flex items-center gap-6 text-sm text-muted">
            <a href="#work" className="transition hover:text-ink">
              Work
            </a>
            <a href="#stack" className="transition hover:text-ink">
              Stack
            </a>
            <a href="#connect" className="transition hover:text-ink">
              Connect
            </a>
            <a
              href="https://github.com/debugwithinimits"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-ink"
            >
              <GithubLogo size={14} />
              <span>GitHub</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Asymmetric Editorial Hero */}
        <section className="grid grid-cols-1 gap-12 border-b border-hairline py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-8 reveal-up" style={{ '--stagger': 0 } as React.CSSProperties}>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              AI Systems · Quantitative Platforms · Full-Stack
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Systems that think clearly, run lean, and ship within limits.
            </h1>
            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
              I am Parteek Joon, an engineer building token-efficient LLM tooling, quantitative
              investor platforms, and multi-agent business intelligence workflows.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition hover:bg-accent active:scale-[0.98]"
              >
                <span>Read Selected Work</span>
                <BookOpen size={16} />
              </a>
              <a
                href="https://github.com/debugwithinimits"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline px-6 py-3 text-sm font-medium text-ink transition hover:border-ink active:scale-[0.98]"
              >
                <span>@debugwithinimits</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Editorial Metadata Rail */}
          <aside
            className="flex flex-col justify-between border-t border-hairline pt-6 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0 reveal-up"
            style={{ '--stagger': 2 } as React.CSSProperties}
          >
            <div className="space-y-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Flagship Research
                </div>
                <div className="mt-1 text-sm font-medium text-ink">
                  CompactLM — 45.5% avg token savings
                </div>
              </div>
              <div className="border-t border-hairline pt-4">
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Core Focus
                </div>
                <div className="mt-1 text-sm text-ink">
                  LLM Optimization, Multi-Agent RAG &amp; Quant Systems
                </div>
              </div>
              <div className="border-t border-hairline pt-4">
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Handle
                </div>
                <button
                  type="button"
                  onClick={handleCopyHandle}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm text-ink transition hover:text-accent"
                >
                  <span>@debugwithinimits</span>
                  {copiedHandle ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-hairline pt-4 font-mono text-xs text-muted">
              Edition 02 · Updated Dec 2026
            </div>
          </aside>
        </section>

        {/* Selected Work — Editorial Case Study Index */}
        <section id="work" className="border-b border-hairline py-16 md:py-24">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                Selected Work
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Engineering Case Studies
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => {
                const isActive = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedFilter(filter)}
                    className={`rounded-full px-4 py-1.5 font-mono text-xs transition active:scale-[0.98] ${
                      isActive
                        ? 'bg-ink text-paper'
                        : 'border border-hairline text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 divide-y divide-hairline border-y border-hairline">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-start reveal-up"
                style={{ '--stagger': idx } as React.CSSProperties}
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-mono text-xs text-muted">{project.index}</span>
                  <div>
                    <h3 className="font-serif text-3xl tracking-tight text-ink transition group-hover:text-accent">
                      {project.title}
                    </h3>
                    <div className="mt-1 font-mono text-xs text-muted">
                      {project.category} · {project.year}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-muted sm:text-base">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2 text-xs font-medium text-ink transition hover:border-ink active:scale-[0.98]"
                  >
                    <span>Case Study</span>
                  </button>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} on GitHub`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink transition hover:border-ink hover:text-accent active:scale-[0.98]"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Stack & Craft */}
        <section id="stack" className="grid grid-cols-1 gap-12 border-b border-hairline py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Technical Specification
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Debugging within limits.
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted">
              Whether compressing LLM prompts, structuring multi-agent retrieval pipelines, or
              shipping full-stack analytics, the goal stays the same: measurable efficiency without
              sacrificing clarity.
            </p>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline md:col-span-7">
            {STACK_ROWS.map((row) => (
              <div
                key={row.domain}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-muted sm:col-span-4">
                  {row.domain}
                </div>
                <div className="text-sm font-medium text-ink sm:col-span-8">{row.items}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Connect Footer */}
        <footer id="connect" className="py-16 md:py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Connect</p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Open to building ambitious AI &amp; software systems.
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <a
                href="https://github.com/debugwithinimits"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-accent active:scale-[0.98]"
              >
                <GithubLogo size={16} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=Parteek%20Joon"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink active:scale-[0.98]"
              >
                <LinkedinLogo size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-hairline pt-6 font-mono text-xs text-muted sm:flex-row">
            <span>Parteek Joon · @debugwithinimits</span>
            <span>Built with React, TypeScript &amp; Tailwind CSS</span>
          </div>
        </footer>
      </main>

      <CaseStudyDrawer project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
};

export default App;
