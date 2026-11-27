import React from 'react';
import { Zap, BarChart3 } from 'lucide-react';

export default function NavigationTabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
      {/* Segmented Tab Buttons */}
      <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
        <button
          onClick={() => setActiveTab('demo')}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
            activeTab === 'demo'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-400" />
          <span>Live Stress Evaluation</span>
        </button>

        <button
          onClick={() => setActiveTab('benchmarks')}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
            activeTab === 'benchmarks'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-sky-400" />
          <span>Model Benchmarks (70/30 Split)</span>
        </button>
      </div>

      {/* System Status Tag */}
      <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-mono">
        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
        <span>Dynamic Inference Mode</span>
      </div>
    </div>
  );
}
