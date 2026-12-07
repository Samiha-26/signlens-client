import React from 'react';
import { Activity, Cpu, Layers, Sparkles } from 'lucide-react';

export default function Header({ isOnline = true, latency = null, classCount = 38 }) {
  return (
    <header className="card-surface rounded-2xl p-5 sm:p-6 relative overflow-hidden border border-slate-800">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        
        {/* Brand identity */}
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-900/30 ring-1 ring-white/10 shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                Sign<span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Lens</span>
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                YOLOv8n • MobileNetV2 • EfficientNetB0
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-normal">
              Bangla Sign Language Recognition &amp; Multi-Model Stress Evaluation
            </p>
          </div>
        </div>

        {/* Real-time telemetry badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0">
          <div className="card-surface-subtle px-3 py-1.5 rounded-lg text-xs font-mono text-slate-300 flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-slate-400">Input:</span>
            <span className="font-semibold text-slate-200">128×128</span>
          </div>

          <div className="card-surface-subtle px-3 py-1.5 rounded-lg text-xs font-mono text-slate-300 flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-slate-400">Vocabulary:</span>
            <span className="font-semibold text-slate-200">{classCount} Signs</span>
          </div>

          {latency && (
            <div className="card-surface-subtle px-3 py-1.5 rounded-lg text-xs font-mono text-slate-300 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-400">Latency:</span>
              <span className="font-semibold text-emerald-400">{latency} ms</span>
            </div>
          )}

          <div className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-2 border ${
            isOnline 
              ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-400' 
              : 'bg-rose-950/50 border-rose-500/30 text-rose-400'
          }`}>
            <span className={`w-2 h-2 rounded-full ${
              isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'
            }`} />
            <span>{isOnline ? 'Model Active' : 'Connecting Engine...'}</span>
          </div>
        </div>

      </div>
    </header>
  );
}
