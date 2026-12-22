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

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'compactlang',
    index: '01',
    title: 'CompactLM',
    subtitle: 'Compact intermediate language & prompt optimizer for LLMs',
    category: 'AI & LLMs',
    year: '2026',
    summary:
      'Transpiles minimal symbolic specs into token-efficient prompts, cutting LLM token usage by 45.5% on average while preserving 100% output quality.',
    problem:
      'Verbose natural-language system prompts inflate API latency and token bills across production LLM pipelines without improving downstream accuracy.',
    architecture: [
      'Deterministic parser and transpiler converting compact @-directives into structured model instructions.',
      'Drop-in SDK wrappers (CompactAnthropic, proxy router, and CLI) requiring a single-line integration change.',
      'Automated evaluation harness measuring token compression ratios and task quality across Sentiment, Entity Extraction, and Code Review.',
    ],
    metrics: [
      { label: 'Avg Token Savings', value: '45.5%' },
      { label: 'Compression Ratio', value: '1.88x' },
      { label: 'Code Review Savings', value: '55.3%' },
      { label: 'Eval Quality', value: '100%' },
    ],
    snippetLabel: 'CompactLM Spec',
    snippet: '@analyze:reviews | @sentiment:each | @themes:top(3) | @format:json',
    stack: ['Python', 'LLM Tooling', 'CLI', 'Parser/Transpiler', 'Zenodo DOI'],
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
      'Full-stack quantitative analytics platform pairing Python financial modeling APIs with a responsive investor-facing web interface.',
    problem:
      'Quantitative research notebooks are rarely accessible to stakeholders who need live portfolio diagnostics, risk breakdowns, and clean reporting.',
    architecture: [
      'Modular Python backend (api & investor_cloud) exposing structured quantitative endpoints and automated report generation.',
      'Dedicated frontend client designed for fast portfolio inspection and deployment on Vercel.',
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
      'End-to-end multi-agent intelligence system uniting document processing, RAG retrieval, financial analysis, and interactive UI workflows.',
    problem:
      'Enterprise analysts spend hours reconciling unstructured PDFs, financial tables, and fragmented knowledge bases before reaching a decision.',
    architecture: [
      'Coordinated agent modules (agents, tools_hub, inference) specialized for retrieval, synthesis, and presentation generation.',
      'Document processing and knowledge library pipeline supporting structured extraction and grounded Q&A.',
      'Unified app and UI layer connecting dataset ingestion directly to analyst outputs.',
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
      'Structured C++ solutions and algorithmic exercises focused on deterministic performance, clean abstractions, and edge-case rigor.',
    problem:
      'High-level AI abstractions still rely on strong fundamentals in memory layout, algorithmic complexity, and predictable control flow.',
    architecture: [
      'Curated C++ solutions covering data structures, string/numeric parsing, and algorithmic optimization.',
      'Emphasis on standard library idioms, zero-overhead abstractions, and clear unit-testable functions.',
    ],
    metrics: [
      { label: 'Language', value: 'C++' },
      { label: 'Focus', value: 'Algorithms' },
    ],
    stack: ['C++', 'Algorithms', 'Data Structures'],
    repoUrl: 'https://github.com/debugwithinimits/cpp',
  },
];
