import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  GraduationCap,
  LinkedinLogo,
  MapPin,
  PaperPlaneTilt,
  Sparkle,
} from '@phosphor-icons/react';
import { PROJECTS, ProjectCaseStudy } from './data/projects';
import { HeroConsole } from './components/HeroConsole';
import { ProjectVisualPreview } from './components/ProjectVisualPreview';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';

const SKILL_GROUPS = [
  {
    title: 'AI & LLM Systems',
    items: ['Prompt Compression', 'Multi-Agent Systems', 'RAG Pipelines', 'Evaluation Harnesses'],
  },
  {
    title: 'Languages & Core',
    items: ['Python', 'C++', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frameworks & Cloud',
    items: ['FastAPI', 'React', 'Next.js', 'Tailwind CSS', 'GitHub Actions', 'Vercel'],
  },
];

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy>(PROJECTS[0]);
  const [drawerProject, setDrawerProject] = useState<ProjectCaseStudy | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('parteekjoon10@gmail.com');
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
    window.location.href = `mailto:parteekjoon10@gmail.com?subject=${subject}&body=${body}`;
    setInquirySent(true);
  };

  return (
    <div className="min-h-[100svh] bg-[#0B0D11] text-[#F3F4F6] bg-grid-subtle">
      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0D11]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Parteek Joon</span>
          </a>

          <nav className="flex items-center gap-6 text-sm text-gray-400">
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#education" className="hidden transition hover:text-white sm:inline">
              Education
            </a>
            <a href="#stack" className="transition hover:text-white">
              Stack
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-emerald-400/50 hover:bg-emerald-500/10"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Asymmetric Interactive Hero */}
        <section className="grid grid-cols-1 gap-10 border-b border-white/10 py-14 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-6 reveal-up" style={{ '--stagger': 0 } as React.CSSProperties}>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
              <Sparkle size={13} weight="fill" />
              <span>B.Tech CS &amp; AI · 1st Year · NST, Rishihood University</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Engineering lean AI systems &amp; full-stack software.
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-gray-400">
              I&apos;m <strong className="font-medium text-gray-200">Parteek Joon</strong>, a
              Computer Science &amp; AI student from Rohtak, Haryana building token-efficient LLM
              tooling, quantitative analytics platforms, and multi-agent intelligence workflows.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#0B0D11] transition hover:bg-emerald-400 active:scale-[0.98]"
              >
                <Code size={16} weight="bold" />
                <span>Explore Projects</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#11151C] px-4 py-2.5 font-mono text-xs text-gray-200 transition hover:border-white/30 active:scale-[0.98]"
              >
                <span>parteekjoon10@gmail.com</span>
                {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-xs text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-emerald-400" />
                Rohtak, Haryana, India
              </span>
              <a
                href="https://github.com/debugwithinimits"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-gray-400 transition hover:text-white"
              >
                <GithubLogo size={14} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=Parteek%20Joon"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-gray-400 transition hover:text-white"
              >
                <LinkedinLogo size={14} />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 reveal-up" style={{ '--stagger': 2 } as React.CSSProperties}>
            <HeroConsole />
          </div>
        </section>

        {/* Interactive Project Switcher + Visual Preview */}
        <section id="projects" className="border-b border-white/10 py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                Selected Builds
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Interactive Project Showcase
              </h2>
            </div>
            <p className="font-mono text-xs text-gray-400">
              Select a build to inspect live architecture &amp; benchmarks
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Selector List */}
            <div className="space-y-3 lg:col-span-5">
              {PROJECTS.map((project) => {
                const isSelected = selectedProject.id === project.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`w-full text-left rounded-xl border p-4 transition active:scale-[0.99] ${
                      isSelected
                        ? 'border-emerald-500/50 bg-[#151A23] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                        : 'border-white/10 bg-[#11151C] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-emerald-400">
                        {project.index} · {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-gray-500">{project.year}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-400 line-clamp-2">
                      {project.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Preview Panel */}
            <div className="rounded-xl border border-white/10 bg-[#11151C] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:col-span-7 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-400">{selectedProject.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDrawerProject(selectedProject)}
                      className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-emerald-400/50"
                    >
                      Full Case Study
                    </button>
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${selectedProject.title} on GitHub`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-gray-300 transition hover:border-white/40 hover:text-white"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                {/* Live Visual Widget */}
                <div className="rounded-xl border border-white/10 bg-[#151A23] p-5">
                  <ProjectVisualPreview projectId={selectedProject.id} />
                </div>

                <p className="text-sm leading-relaxed text-gray-300">{selectedProject.summary}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-[#0B0D11] px-2.5 py-1 font-mono text-[11px] text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education & Stack Bento */}
        <section id="education" className="border-b border-white/10 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Education Card */}
            <div className="rounded-xl border border-white/10 bg-[#11151C] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                <GraduationCap size={16} />
                <span>EDUCATION</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                Newton School of Technology
              </h2>
              <p className="mt-1 text-sm text-gray-300">Rishihood University</p>
              <div className="mt-4 inline-block rounded-md border border-white/10 bg-[#0B0D11] px-3 py-1.5 font-mono text-xs text-gray-300">
                B.Tech in Computer Science &amp; AI · 1st Year
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                Pursuing an industry-focused CS &amp; AI curriculum while shipping open-source LLM
                tooling, quantitative dashboards, and multi-agent systems outside the classroom.
              </p>
            </div>

            {/* Stack Grid */}
            <div
              id="stack"
              className="rounded-xl border border-white/10 bg-[#11151C] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:col-span-7"
            >
              <div className="font-mono text-xs text-emerald-400">TECHNICAL STACK</div>
              <div className="mt-5 divide-y divide-white/10">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title} className="py-4 first:pt-0 last:pb-0">
                    <div className="font-mono text-xs uppercase tracking-wider text-gray-400">
                      {group.title}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-white/10 bg-[#0B0D11] px-3 py-1 text-xs font-medium text-gray-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Footer */}
        <footer id="contact" className="py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                Get in Touch
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Open to internships, AI builds, and engineering collaborations.
              </h2>
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-gray-400 sm:text-base">
                Have a project, startup idea, or engineering role in mind? Reach out directly.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="mailto:parteekjoon10@gmail.com"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#0B0D11] transition hover:bg-emerald-400 active:scale-[0.98]"
                >
                  <EnvelopeSimple size={16} weight="bold" />
                  <span>parteekjoon10@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/search/results/all/?keywords=Parteek%20Joon"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#11151C] px-4 py-2.5 text-sm font-medium text-gray-200 transition hover:border-white/35 active:scale-[0.98]"
                >
                  <LinkedinLogo size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/debugwithinimits"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#11151C] px-4 py-2.5 text-sm font-medium text-gray-200 transition hover:border-white/35 active:scale-[0.98]"
                >
                  <GithubLogo size={16} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleInquirySubmit}
              className="rounded-xl border border-white/10 bg-[#11151C] p-6 space-y-4 lg:col-span-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-mono text-xs text-gray-400">
                    NAME
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-lg border border-white/10 bg-[#0B0D11] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-mono text-xs text-gray-400">
                    EMAIL
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="rounded-lg border border-white/10 bg-[#0B0D11] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-xs text-gray-400">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  rows={3}
                  required
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or idea..."
                  className="rounded-lg border border-white/10 bg-[#0B0D11] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#0B0D11] transition hover:bg-emerald-400 active:scale-[0.98]"
                >
                  <PaperPlaneTilt size={15} weight="bold" />
                  <span>Send Message</span>
                </button>
                {inquirySent && (
                  <span className="font-mono text-xs text-emerald-400">
                    Opened in your email client.
                  </span>
                )}
              </div>
            </form>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-xs text-gray-500 sm:flex-row">
            <span>© 2026 Parteek Joon</span>
            <span>Rohtak, Haryana · B.Tech CS &amp; AI · NST, Rishihood University</span>
          </div>
        </footer>
      </main>

      <CaseStudyDrawer project={drawerProject} onClose={() => setDrawerProject(null)} />
    </div>
  );
};

export default App;
