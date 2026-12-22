export type ProjectCategory = 'AI & LLMs' | 'Quant & BI' | 'Systems';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  problem: string;
  architecture: string[];
  metrics: ProjectMetric[];
  snippetLabel?: string;
  snippet?: string;
  stack: string[];
  repoUrl: string;
  doiUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'compactlang',
    index: '01',
    title: 'CompactLM',
    subtitle: 'Token-efficient intermediate language & prompt optimizer for LLMs',
    category: 'AI & LLMs',
    year: '2026',
    summary:
      'Designed and shipped a symbolic intermediate language that transpiles into optimized prompts—reducing LLM token consumption by 45.5% on average with 100% evaluation quality.',
    problem:
      'Verbose natural-language system prompts inflate API latency and operating costs across production AI pipelines without improving downstream accuracy.',
    architecture: [
      'Deterministic parser and transpiler converting compact @-directives into structured model instructions.',
      'Drop-in SDK wrappers, proxy router, and CLI requiring a single-line integration change.',
      'Automated evaluation suite benchmarking token compression and task quality across Sentiment Analysis, Entity Extraction, and Code Review.',
    ],
    metrics: [
      { label: 'Avg Token Savings', value: '45.5%' },
      { label: 'Compression Ratio', value: '1.88x' },
      { label: 'Code Review Savings', value: '55.3%' },
      { label: 'Eval Quality', value: '100%' },
    ],
    snippetLabel: 'CompactLM Spec',
    snippet: '@analyze:reviews | @sentiment:each | @themes:top(3) | @format:json',
    stack: ['Python', 'LLM Tooling', 'CLI', 'Parser / Transpiler', 'Zenodo DOI'],
    repoUrl: 'https://github.com/debugwithinimits/compactlang',
    doiUrl: 'https://doi.org/10.5281/zenodo.25416587',
  },
  {
    id: 'quantplatform-investor-cloud',
    index: '02',
    title: 'QuantPlatform Investor Cloud',
    subtitle: 'Quantitative finance & investor analytics cloud platform',
    category: 'Quant & BI',
    year: '2026',
    summary:
      'Built an end-to-end quantitative analytics platform pairing Python financial modeling APIs with a fast, investor-facing web dashboard.',
    problem:
      'Quantitative research notebooks are rarely accessible to stakeholders who need live portfolio diagnostics, risk breakdowns, and clean reporting.',
    architecture: [
      'Modular Python backend exposing structured quantitative endpoints and automated report generation.',
      'Dedicated frontend client engineered for clear portfolio inspection and Vercel deployment.',
      'Automated pytest verification suite and environment-isolated local development workflow.',
    ],
    metrics: [
      { label: 'Architecture', value: 'API + UI' },
      { label: 'Deployment', value: 'Vercel' },
      { label: 'Test Suite', value: 'pytest' },
    ],
    stack: ['Python', 'FastAPI', 'TypeScript', 'Next.js', 'Vercel'],
    repoUrl: 'https://github.com/debugwithinimits/quantplatform-investor-cloud',
  },
  {
    id: 'v-business-intelligence',
    index: '03',
    title: 'V-Business-Intelligence',
    subtitle: 'Multi-agent AI business intelligence & financial retrieval suite',
    category: 'Quant & BI',
    year: '2026',
    summary:
      'Architected a multi-agent intelligence system uniting document processing, RAG retrieval, financial analysis, and interactive analyst workflows.',
    problem:
      'Business analysts spend hours reconciling unstructured PDFs, financial tables, and fragmented knowledge bases before reaching a decision.',
    architecture: [
      'Coordinated agent modules specialized for retrieval, financial synthesis, and presentation generation.',
      'Document processing and knowledge library pipeline supporting structured extraction and grounded Q&A.',
      'Unified application and UI layer connecting dataset ingestion directly to analyst outputs.',
    ],
    metrics: [
      { label: 'Pipeline', value: 'Multi-Agent' },
      { label: 'Core Focus', value: 'RAG + Finance' },
      { label: 'Packaging', value: 'pyproject' },
    ],
    stack: ['Python', 'Multi-Agent Systems', 'RAG', 'Document AI', 'Finance'],
    repoUrl: 'https://github.com/debugwithinimits/V-Business-Intelligence',
  },
  {
    id: 'cpp-systems',
    index: '04',
    title: 'C++ Systems & Algorithmic Drills',
    subtitle: 'Low-level problem solving, memory discipline, and algorithm practice',
    category: 'Systems',
    year: '2025',
    summary:
      'Structured C++ implementations focused on deterministic performance, clean abstractions, and algorithmic rigor.',
    problem:
      'High-level AI abstractions still rely on strong fundamentals in memory layout, algorithmic complexity, and predictable control flow.',
    architecture: [
      'Curated C++ solutions covering data structures, parsing, and algorithmic optimization.',
      'Emphasis on standard library idioms, zero-overhead abstractions, and unit-testable functions.',
    ],
    metrics: [
      { label: 'Language', value: 'C++' },
      { label: 'Focus', value: 'Algorithms' },
    ],
    stack: ['C++', 'Algorithms', 'Data Structures'],
    repoUrl: 'https://github.com/debugwithinimits/cpp',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2025 — Present',
    role: 'AI Systems & Full-Stack Builder',
    organization: 'Independent Projects & Research',
    location: 'India · Remote',
    summary:
      'Designing and shipping production AI tooling, quantitative finance platforms, and multi-agent intelligence workflows.',
    highlights: [
      'Published CompactLM (Zenodo DOI), achieving 45.5% average LLM token savings across real API benchmarks.',
      'Built full-stack Python + TypeScript/React applications with automated testing and CI/CD pipelines.',
    ],
  },
  {
    period: 'Apr 2026 — Aug 2026',
    role: 'Video Editor & Post-Production Lead',
    organization: 'Xerxes',
    location: 'Rohtak, India',
    summary:
      'Led end-to-end short-form and long-form video production workflows for creators and brand campaigns.',
    highlights: [
      'Delivered high-retention vlogs, promotional edits, and 9:16 social assets using Final Cut Pro and CapCut Pro.',
      'Standardized Log-to-Rec.709 color grading, dialog EQ, and fast-turnaround delivery pipelines.',
    ],
  },
];
