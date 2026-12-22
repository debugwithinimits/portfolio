import React from 'react';
import { Cpu, ChartLineUp, GitBranch, TerminalWindow } from '@phosphor-icons/react';

interface ProjectVisualPreviewProps {
  projectId: string;
}

export const ProjectVisualPreview: React.FC<ProjectVisualPreviewProps> = ({ projectId }) => {
  if (projectId === 'compactlang') {
    const bars = [
      { label: 'Code Review', saved: '55.3%', width: '55.3%', ratio: '2.24x' },
      { label: 'Entity Extraction', saved: '51.8%', width: '51.8%', ratio: '2.08x' },
      { label: 'Sentiment Analysis', saved: '47.9%', width: '47.9%', ratio: '1.92x' },
      { label: 'Average Across Suite', saved: '45.5%', width: '45.5%', ratio: '1.88x' },
    ];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
            <TerminalWindow size={16} />
            <span>BENCHMARK TELEMETRY · REAL API CALLS</span>
          </div>
          <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
            100% Quality
          </span>
        </div>

        <div className="space-y-3.5">
          {bars.map((bar) => (
            <div key={bar.label} className="space-y-1.5">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-gray-300">{bar.label}</span>
                <span className="text-emerald-400">
                  {bar.saved} saved ({bar.ratio})
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#0B0D11] overflow-hidden border border-white/5">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: bar.width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'quantplatform-investor-cloud') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
            <ChartLineUp size={16} />
            <span>INVESTOR CLOUD · ARCHITECTURE VIEW</span>
          </div>
          <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-gray-300">
            FastAPI + Next.js
          </span>
        </div>

        <svg viewBox="0 0 420 110" className="w-full h-28 rounded-lg bg-[#0B0D11] border border-white/5 p-2">
          <polyline
            fill="none"
            stroke="#10B981"
            strokeWidth="2.5"
            points="10,88 60,72 110,78 160,52 210,58 260,34 310,40 360,22 410,16"
          />
          <polyline
            fill="none"
            stroke="#334155"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            points="10,92 80,86 160,78 240,68 320,62 410,52"
          />
        </svg>

        <div className="grid grid-cols-3 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-white/10 bg-[#0B0D11] p-3">
            <div className="text-gray-500 text-[10px]">BACKEND</div>
            <div className="mt-1 text-gray-200">Python API</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#0B0D11] p-3">
            <div className="text-gray-500 text-[10px]">FRONTEND</div>
            <div className="mt-1 text-gray-200">Investor UI</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#0B0D11] p-3">
            <div className="text-gray-500 text-[10px]">QA</div>
            <div className="mt-1 text-emerald-400">pytest</div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'v-business-intelligence') {
    const nodes = [
      { step: '01', name: 'Document Processing', detail: 'PDFs, tables & unstructured filings' },
      { step: '02', name: 'RAG Retrieval Layer', detail: 'Grounded knowledge library indexing' },
      { step: '03', name: 'Finance & BI Agents', detail: 'Multi-agent synthesis & forecasting' },
      { step: '04', name: 'Analyst UI & Briefs', detail: 'Interactive outputs & presentations' },
    ];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
            <GitBranch size={16} />
            <span>MULTI-AGENT PIPELINE</span>
          </div>
          <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-gray-300">
            Python · RAG
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {nodes.map((node) => (
            <div
              key={node.step}
              className="rounded-lg border border-white/10 bg-[#0B0D11] p-3.5"
            >
              <div className="font-mono text-[11px] text-emerald-400">STAGE {node.step}</div>
              <div className="mt-1 text-sm font-medium text-gray-100">{node.name}</div>
              <div className="mt-1 text-xs text-gray-400">{node.detail}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
          <Cpu size={16} />
          <span>C++ SYSTEMS &amp; ALGORITHMS</span>
        </div>
        <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-gray-300">
          Zero-Overhead
        </span>
      </div>
      <pre className="overflow-x-auto rounded-lg border border-white/10 bg-[#0B0D11] p-4 font-mono text-xs text-gray-300 leading-relaxed">
{`// Deterministic performance & clean STL idioms
template <typename T>
auto optimize_window(const std::vector<T>& data) -> T {
  // O(n) single-pass evaluation
  ...
}`}
      </pre>
    </div>
  );
};
