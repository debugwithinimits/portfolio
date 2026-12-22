import React, { useState } from 'react';
import { Play, Terminal, CheckCircle } from '@phosphor-icons/react';

type TabKey = 'compactlm' | 'quant' | 'vbi';

const CONSOLE_DATA: Record<
  TabKey,
  {
    label: string;
    command: string;
    outputLines: string[];
    badge: string;
  }
> = {
  compactlm: {
    label: 'CompactLM',
    command: '@analyze:reviews | @sentiment:each | @themes:top(3) | @format:json',
    outputLines: [
      'transpiler: parsed 4 directives -> 18 tokens',
      'baseline_prompt: 42 tokens -> compressed: 18 tokens',
      'saved: 57.1% | quality_eval: 100% | format: JSON',
    ],
    badge: '45.5% avg saved',
  },
  quant: {
    label: 'QuantPlatform',
    command: 'pytest tests/ && uvicorn api.main:app --port 8000',
    outputLines: [
      'investor_cloud: loaded risk & return models',
      'api: GET /v1/portfolio/metrics -> 200 OK (14ms)',
      'frontend: synced with Vercel deployment target',
    ],
    badge: 'API + UI',
  },
  vbi: {
    label: 'V-BI Agents',
    command: 'python -m app.run --pipeline multi-agent --rag',
    outputLines: [
      'retrieval_agent: indexed 128 financial chunks',
      'finance_agent: computed YoY margin variance',
      'presenter: exported structured executive brief',
    ],
    badge: 'Multi-Agent',
  },
};

export const HeroConsole: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('compactlm');
  const [isRunning, setIsRunning] = useState(false);
  const [runCount, setRunCount] = useState(0);

  const current = CONSOLE_DATA[activeTab];

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setRunCount((c) => c + 1);
    }, 380);
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#11151C] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#151A23] px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
          <Terminal size={15} className="text-emerald-400" />
          <span>parteek@systems</span>
        </div>

        <div className="flex items-center gap-1">
          {(Object.keys(CONSOLE_DATA) as TabKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                activeTab === key
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {CONSOLE_DATA[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Command Input */}
      <div className="p-5 space-y-4">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 mb-2">
            <span>INPUT SPEC</span>
            <span className="text-emerald-400">{current.badge}</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#0B0D11] p-3.5 font-mono text-xs text-gray-200 leading-relaxed">
            <span className="text-emerald-400 mr-2">$</span>
            {current.command}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-3.5 py-2 font-mono text-xs font-semibold text-[#0B0D11] transition hover:bg-emerald-400 active:scale-[0.98]"
          >
            <Play size={13} weight="fill" />
            <span>{isRunning ? 'Running...' : 'Simulate Run'}</span>
          </button>
          <span className="font-mono text-[11px] text-gray-500">
            {runCount > 0 ? `Executed (${runCount})` : 'Interactive preview'}
          </span>
        </div>

        {/* Output */}
        <div
          key={`${activeTab}-${runCount}`}
          className={`rounded-lg border border-white/10 bg-[#0B0D11] p-3.5 font-mono text-xs space-y-2 transition-opacity duration-300 ${
            isRunning ? 'opacity-40' : 'opacity-100'
          }`}
        >
          {current.outputLines.map((line, i) => (
            <div key={i} className="flex items-start gap-2 text-gray-300">
              <CheckCircle size={14} className="text-emerald-400 mt-0.5 shrink-0" />
              <span>{line}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
