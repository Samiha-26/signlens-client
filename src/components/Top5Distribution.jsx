import React from 'react';
import { BarChart2 } from 'lucide-react';

export default function Top5Distribution({ top5 = [], isLoading }) {
  if (isLoading) {
    return (
      <div className="card-surface rounded-2xl p-6 space-y-4 h-full">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 animate-pulse">
          <div className="h-4 bg-slate-800 rounded w-44" />
          <div className="h-4 bg-slate-800 rounded w-16" />
        </div>
        <div className="space-y-3 pt-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="space-y-1.5 animate-pulse">
              <div className="flex justify-between">
                <div className="h-3 bg-slate-800 rounded w-24" />
                <div className="h-3 bg-slate-800 rounded w-12" />
              </div>
              <div className="h-2 bg-slate-800 rounded-full w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card-surface rounded-2xl p-6 space-y-4 h-full flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Top-5 Class Probabilities
            </h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
            Softmax &Sigma; = 1.00
          </span>
        </div>

        {/* Probability Bars List */}
        <div className="space-y-3 pt-3">
          {top5.length > 0 ? (
            top5.map((item, idx) => {
              const isTop1 = idx === 0;
              return (
                <div key={item.class_idx || idx} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className={`flex items-center gap-1.5 ${
                      isTop1 ? 'text-blue-300 font-semibold' : 'text-slate-300'
                    }`}>
                      <span className={`text-[10px] font-mono px-1 rounded ${
                        isTop1 ? 'bg-blue-500/20 text-blue-300 font-bold' : 'bg-slate-800 text-slate-400'
                      }`}>
                        #{idx + 1}
                      </span>
                      <span>Class {item.label}</span>
                      {isTop1 && (
                        <span className="text-[9px] font-mono uppercase text-emerald-400 bg-emerald-500/10 px-1 rounded border border-emerald-500/20">
                          Identified
                        </span>
                      )}
                    </span>

                    <span className={`font-mono text-xs ${
                      isTop1 ? 'text-emerald-400 font-bold' : 'text-slate-400'
                    }`}>
                      {item.confidence.toFixed(2)}%
                    </span>
                  </div>

                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isTop1
                          ? 'bg-gradient-to-r from-blue-500 to-emerald-400'
                          : 'bg-slate-700'
                      }`}
                      style={{ width: `${Math.min(item.confidence, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-slate-500 text-xs">
              Candidate distribution will appear after input evaluation.
            </div>
          )}
        </div>
      </div>

      <div className="pt-2 text-[10px] font-mono text-slate-500 flex justify-between border-t border-slate-800/80">
        <span>Evaluated over 38 classes</span>
        <span>Output: Probability Vector</span>
      </div>
    </div>
  );
}
