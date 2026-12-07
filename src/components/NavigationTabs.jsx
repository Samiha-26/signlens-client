import React from 'react';
import { Cpu, GitCompare, BarChart3 } from 'lucide-react';

export default function NavigationTabs({ activeTab, setActiveTab }) {
  const tabs = [
    {
      id: 'single',
      label: 'Single Model',
      icon: Cpu,
      iconColor: 'text-blue-400',
    },
    {
      id: 'compare',
      label: 'Compare All Models',
      icon: GitCompare,
      iconColor: 'text-emerald-400',
    },
    {
      id: 'benchmarks',
      label: 'Benchmarks',
      icon: BarChart3,
      iconColor: 'text-amber-400',
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-900 border border-slate-800 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : tab.iconColor}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-mono">
        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
        <span>Bangla Sign Language • 38 Classes</span>
      </div>
    </div>
  );
}
