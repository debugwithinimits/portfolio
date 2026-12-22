import React, { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
} from '@phosphor-icons/react';
import { EXPERIENCE, PROJECTS, ProjectCaseStudy, ProjectCategory } from './data/projects';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';

const FILTERS: Array<'All' | ProjectCategory> = ['All', 'AI & LLMs', 'Quant & BI', 'Systems'];

const CAPABILITIES = [
  {
    domain: 'AI & LLM Engineering',
    items: 'Prompt Optimization, Multi-Agent Systems, RAG Pipelines, Evaluation Harnesses',
  },
  {
    domain: 'Full-Stack Product',
    items: 'Python, FastAPI, TypeScript, React, Next.js, Tailwind CSS',
  },
  {
    domain: 'Systems & Foundations',
    items: 'C++, SQL, REST APIs, Automated Testing (pytest), CI/CD & Vercel',
  },
  {
    domain: 'Creative & Media Craft',
    items: 'Technical Storytelling, Product Demos, Final Cut Pro, Color & Sound Design',
  },
];

export const App: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const filteredProjects =
    selectedFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('joonasha4@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${inquiryName || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${inquiryName}\nEmail: ${inquiryEmail}\n\n${inquiryMessage}`
    );
    window.location.href = `mailto:joonasha4@gmail.com?subject=${subject}&body=${body}`;
    setInquirySent(true);
  };

  return (
    <div className="min-h-[100svh] bg-paper text-ink">
      {/* Top Editorial Navigation */}
      <header className="border-b border-hairline">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
          <a href="#top" className="text-sm font-semibold tracking-tight text-ink">
            Parteek Joon
          </a>

          <nav className="flex items-center gap-6 text-sm text-muted">
            <a href="#work" className="transition hover:text-ink">
              Work
            </a>
            <a href="#experience" className="hidden transition hover:text-ink sm:inline">
              Experience
            </a>
            <a href="#capabilities" className="transition hover:text-ink">
              Capabilities
            </a>
            <a
              href="#contact"
              className="rounded-full border border-hairline px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-ink"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Asymmetric Editorial Hero */}
        <section className="grid grid-cols-1 gap-12 border-b border-hairline py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-8 reveal-up" style={{ '--stagger': 0 } as React.CSSProperties}>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              AI Systems Engineer &amp; Full-Stack Builder
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Building intelligent software, from lean AI systems to full-stack products.
            </h1>
            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
              I am Parteek Joon. I design token-efficient LLM tooling, quantitative analytics
              platforms, and multi-agent software—combining systems rigor with sharp product craft.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition hover:bg-accent active:scale-[0.98]"
              >
                <span>View Selected Work</span>
                <BookOpen size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-hairline px-6 py-3 text-sm font-medium text-ink transition hover:border-ink active:scale-[0.98]"
              >
                <span>Contact Me</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Editorial Metadata Rail */}
          <aside
            className="flex flex-col justify-between border-t border-hairline pt-6 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0 reveal-up"
            style={{ '--stagger': 2 } as React.CSSProperties}
          >
            <div className="space-y-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Availability
                </div>
                <div className="mt-1 text-sm font-medium text-ink">
                  Open to Engineering Roles &amp; Collaborations
                </div>
              </div>
              <div className="border-t border-hairline pt-4">
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Location
                </div>
                <div className="mt-1 text-sm text-ink">Rohtak, India · Remote Worldwide</div>
              </div>
              <div className="border-t border-hairline pt-4">
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Languages
                </div>
                <div className="mt-1 text-sm text-ink">English (Professional) · Hindi (Native)</div>
              </div>
              <div className="border-t border-hairline pt-4">
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Direct Email
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-xs text-ink transition hover:text-accent"
                >
                  <span>joonasha4@gmail.com</span>
                  {copiedEmail ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-hairline pt-4 font-mono text-xs text-muted">
              Portfolio · Parteek Joon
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
                Projects &amp; Case Studies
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
                    aria-label={`Open ${project.title} source`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink transition hover:border-ink hover:text-accent active:scale-[0.98]"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-b border-hairline py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                Background
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Experience
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                A mix of systems engineering, applied AI research, and fast-turnaround digital media
                production.
              </p>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline md:col-span-8">
              {EXPERIENCE.map((exp) => (
                <div key={exp.role} className="py-7 first:pt-6 last:pb-6">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-lg font-semibold text-ink">
                      {exp.role} · <span className="font-normal text-muted">{exp.organization}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted">{exp.period}</span>
                  </div>
                  <div className="mt-1 font-mono text-xs text-muted">{exp.location}</div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/90 sm:text-base">
                    {exp.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-l border-hairline pl-4 text-sm text-muted">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities & Technical Stack */}
        <section
          id="capabilities"
          className="grid grid-cols-1 gap-12 border-b border-hairline py-16 md:grid-cols-12 md:py-24"
        >
          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Capabilities
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Crafted for clarity and measurable impact.
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted">
              Whether compressing LLM prompts, architecting multi-agent retrieval pipelines, or
              shipping clean web interfaces, the focus is reliability under real constraints.
            </p>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline md:col-span-7">
            {CAPABILITIES.map((row) => (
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

        {/* Contact & Inquiry Section */}
        <footer id="contact" className="py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Contact</p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                Let&apos;s build something meaningful together.
              </h2>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted">
                Reach out for engineering roles, AI tooling collaborations, or product builds.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:joonasha4@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-accent active:scale-[0.98]"
                >
                  <EnvelopeSimple size={16} />
                  <span>joonasha4@gmail.com</span>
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
                <a
                  href="https://github.com/debugwithinimits"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink active:scale-[0.98]"
                >
                  <GithubLogo size={16} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleInquirySubmit}
              className="space-y-4 border-t border-hairline pt-6 md:col-span-6 md:border-l md:border-t-0 md:pl-10 md:pt-0"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-mono text-xs uppercase text-muted">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-md border border-hairline bg-white/70 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-ink"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-mono text-xs uppercase text-muted">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="rounded-md border border-hairline bg-white/70 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-ink"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-xs uppercase text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={3}
                  required
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or idea..."
                  className="rounded-md border border-hairline bg-white/70 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-ink"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-accent active:scale-[0.98]"
                >
                  <PaperPlaneTilt size={15} />
                  <span>Send Message</span>
                </button>
                {inquirySent && (
                  <span className="font-mono text-xs text-accent">
                    Opened in your email client.
                  </span>
                )}
              </div>
            </form>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-2 border-t border-hairline pt-6 font-mono text-xs text-muted sm:flex-row">
            <span>© 2026 Parteek Joon</span>
            <span>Rohtak, India · AI Systems &amp; Full-Stack Engineering</span>
          </div>
        </footer>
      </main>

      <CaseStudyDrawer project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
};

export default App;
