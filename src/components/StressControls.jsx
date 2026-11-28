import React from 'react';
import { AlertTriangle, Moon, Wind, Radio, RotateCcw, Zap } from 'lucide-react';

export default function StressControls({ filters, onChange }) {
  const activeCount = Object.values(filters).filter(Boolean).length;

  const handleToggle = (key) => {
    onChange({
      ...filters,
      [key]: !filters[key],
    });
  };

  const handleApplyAll = () => {
    onChange({
      low_light: true,
      motion_blur: true,
      sensor_noise: true,
    });
  };

  const handleReset = () => {
    onChange({
      low_light: false,
      motion_blur: false,
      sensor_noise: false,
    });
  };

  return (
    <div className="card-surface rounded-2xl p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
            2. Camera Stress Simulator
          </h2>
        </div>
        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
          activeCount > 0 
            ? 'bg-amber-500/10 text-amber-300 border-amber-500/20'
            : 'bg-slate-800 text-slate-400 border-slate-700'
        }`}>
          {activeCount === 0 ? 'Clean' : `${activeCount} Active`}
        </span>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        Apply real-time environmental degradations to evaluate model feature extraction resilience:
      </p>

      {/* Stress Toggles */}
      <div className="space-y-2.5">

        {/* 1. Low Light */}
        <div className="p-3 rounded-xl card-surface-subtle flex items-center justify-between hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
              <Moon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">Low-Light Exposure</div>
              <div className="text-[10px] text-slate-400 font-mono">50% Luminance (0.5× factor)</div>
            </div>
          </div>
          <label className="relative inline-block w-10 h-5 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(filters.low_light)}
              onChange={() => handleToggle('low_light')}
              className="sr-only peer"
            />
            <div className="w-10 h-5 bg-slate-700 peer-checked:bg-blue-600 rounded-full transition-colors duration-200">
              <div className="absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform duration-200 peer-checked:translate-x-5 shadow-sm" />
            </div>
          </label>
        </div>

        {/* 2. Motion Blur */}
        <div className="p-3 rounded-xl card-surface-subtle flex items-center justify-between hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
              <Wind className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">Severe Motion Blur</div>
              <div className="text-[10px] text-slate-400 font-mono">32×32 Spatial Downsampling</div>
            </div>
          </div>
          <label className="relative inline-block w-10 h-5 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(filters.motion_blur)}
              onChange={() => handleToggle('motion_blur')}
              className="sr-only peer"
            />
            <div className="w-10 h-5 bg-slate-700 peer-checked:bg-blue-600 rounded-full transition-colors duration-200">
              <div className="absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform duration-200 peer-checked:translate-x-5 shadow-sm" />
            </div>
          </label>
        </div>

        {/* 3. Sensor Noise */}
        <div className="p-3 rounded-xl card-surface-subtle flex items-center justify-between hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">Gaussian Sensor Noise</div>
              <div className="text-[10px] text-slate-400 font-mono">&mu; = 0, &sigma; = 25.5</div>
            </div>
          </div>
          <label className="relative inline-block w-10 h-5 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(filters.sensor_noise)}
              onChange={() => handleToggle('sensor_noise')}
              className="sr-only peer"
            />
            <div className="w-10 h-5 bg-slate-700 peer-checked:bg-blue-600 rounded-full transition-colors duration-200">
              <div className="absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform duration-200 peer-checked:translate-x-5 shadow-sm" />
            </div>
          </label>
        </div>

      </div>

      {/* Batch Actions */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          onClick={handleApplyAll}
          className="py-2 px-3 text-xs font-medium rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all flex items-center justify-center gap-1.5"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Apply All Stresses</span>
        </button>
        <button
          onClick={handleReset}
          className="py-2 px-3 text-xs font-medium rounded-xl card-surface-subtle hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>
    </div>
  );
}
