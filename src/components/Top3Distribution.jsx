import React from 'react';
import { BarChart2 } from 'lucide-react';

export default function Top3Distribution({ top3 = [], isLoading }) {
  if (isLoading) {
    return (
      <div className="card-surface rounded-2xl p-6 space-y-4 h-full">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 animate-pulse">
          <div className="h-4 bg-slate-800 rounded w-44" />
          <div className="h-4 bg-slate-800 rounded w-16" />
        </div>
        <div className="space-y-4 pt-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-1.5 animate-pulse">
              <div className="flex justify-between">
                <div className="h-3 bg-slate-800 rounded w-24" />
                <div className="h-3 bg-slate-800 rounded w-12" />
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card-surface rounded-2xl p-6 space-y-4 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Top-3 Class Probabilities
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
            Softmax Top-3
          </span>
        </div>

        <div className="space-y-4 pt-4">
          {top3 && top3.length > 0 ? (
            top3.slice(0, 3).map((item, idx) => {
              const isTop1 = idx === 0;
              return (
                <div key={item.class_idx ?? idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className={`flex items-center gap-1.5 ${
                      isTop1 ? 'text-blue-300 font-semibold' : 'text-slate-300'
                    }`}>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isTop1 ? 'bg-blue-500/20 text-blue-300 font-bold' : 'bg-slate-800 text-slate-400'
                      }`}>
                        #{idx + 1}
                      </span>
                      <span>Class {item.label}</span>
                      {isTop1 && (
                        <span className="text-[9px] font-mono uppercase text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                          Top Match
                        </span>
                      )}
                    </span>

                    <span className={`font-mono text-xs ${
                      isTop1 ? 'text-emerald-400 font-bold' : 'text-slate-400'
                    }`}>
                      {Number(item.confidence).toFixed(2)}%
                    </span>
                  </div>

                  <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isTop1
                          ? 'bg-gradient-to-r from-blue-500 to-emerald-400'
                          : 'bg-slate-600'
                      }`}
                      style={{ width: `${Math.min(item.confidence, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-slate-500 text-xs">
              Top-3 probability distribution will appear after image evaluation.
            </div>
          )}
        </div>
      </div>

      <div className="pt-2 text-[10px] font-mono text-slate-500 flex justify-between border-t border-slate-800/80">
        <span>38 Bangla Sign Classes</span>
        <span>Shared Index Mapping</span>
      </div>
    </div>
  );
}
