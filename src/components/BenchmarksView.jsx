import React, { useState } from 'react';
import { BarChart3, Award, ShieldCheck, Database, Cpu } from 'lucide-react';

const BEFORE_DATA = [
  {
    model: 'MobileNetV2',
    clean: 75.23,
    lowLight: null,
    motionBlur: 32.0,
    sensorNoise: 30.54,
    isBest: false,
  },
  {
    model: 'EfficientNetB0',
    clean: 75.54,
    lowLight: null,
    motionBlur: 35.59,
    sensorNoise: 44.87,
    isBest: false,
  },
  {
    model: 'YOLOv8n',
    clean: 77.79,
    lowLight: null,
    motionBlur: 59.54,
    sensorNoise: 37.26,
    isBest: false,
  },
];

const AFTER_DATA = [
  {
    model: 'MobileNetV2',
    clean: 75.23,
    lowLight: 73.1,
    motionBlur: 58.82,
    sensorNoise: 55.31,
    isBest: false,
  },
  {
    model: 'EfficientNetB0',
    clean: 75.54,
    lowLight: 74.0,
    motionBlur: 57.76,
    sensorNoise: 68.2,
    isBest: false,
  },
  {
    model: 'YOLOv8n (Best Overall)',
    shortName: 'YOLOv8n',
    clean: 74.65,
    lowLight: 74.41,
    motionBlur: 68.2,
    sensorNoise: 65.92,
    isBest: true,
  },
];

const CONDITIONS = [
  { key: 'clean', label: 'Clean Test' },
  { key: 'lowLight', label: 'Low Light (50%)' },
  { key: 'motionBlur', label: 'Motion Blur (32×32)' },
  { key: 'sensorNoise', label: 'Sensor Noise (σ=25.5)' },
];

export default function BenchmarksView() {
  const [selectedCondition, setSelectedCondition] = useState('motionBlur');

  const activeCondObj = CONDITIONS.find((c) => c.key === selectedCondition) || CONDITIONS[0];

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-surface p-5 rounded-2xl space-y-1.5 accent-border">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Evaluation Dataset</span>
            <Database className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-extrabold text-white font-mono">2,931 Images</div>
          <div className="text-xs text-slate-400">70/30 Split • 38 Bangla Sign Classes</div>
        </div>

        <div className="card-surface p-5 rounded-2xl space-y-1.5 border-l-4 border-emerald-500">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Best Overall (Augmented)</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono">YOLOv8n</div>
          <div className="text-xs text-emerald-400/90">74.41% Low Light • 68.20% Motion Blur</div>
        </div>

        <div className="card-surface p-5 rounded-2xl space-y-1.5 gold-accent">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Motion Blur Gain</span>
            <ShieldCheck className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-300 font-mono">+26.82%</div>
          <div className="text-xs text-slate-400">MobileNetV2: 32.00% → 58.82%</div>
        </div>

        <div className="card-surface p-5 rounded-2xl space-y-1.5 border-l-4 border-indigo-500">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Sensor Noise Peak</span>
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-300 font-mono">68.20%</div>
          <div className="text-xs text-slate-400">EfficientNetB0 (+23.33% vs Baseline)</div>
        </div>
      </div>

      {/* Interactive Bar Chart: Before vs After Augmentation */}
      <div className="card-surface rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              <span>Before vs. After Augmentation Accuracy Chart</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Select a camera stress condition to compare Clean Training vs. Augmented Training (1/3 Clean, 1/3 Blur, 1/3 Noise)
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CONDITIONS.map((cond) => (
              <button
                key={cond.key}
                onClick={() => setSelectedCondition(cond.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all border ${
                  selectedCondition === cond.key
                    ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                    : 'card-surface-subtle text-slate-400 hover:text-white border-slate-700/60'
                }`}
              >
                {cond.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grouped Bars */}
        <div className="space-y-5 pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-slate-300">
              Condition: <span className="text-blue-400 font-semibold">{activeCondObj.label}</span>
            </span>
            <div className="flex items-center gap-4 text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-3 rounded-sm bg-slate-600 inline-block" />
                Before Augmentation
              </span>
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span className="w-3 h-3 rounded-sm bg-gradient-to-r from-blue-500 to-emerald-400 inline-block" />
                After Augmentation
              </span>
            </div>
          </div>

          <div className="space-y-5">
            {AFTER_DATA.map((afterRow, idx) => {
              const beforeRow = BEFORE_DATA[idx];
              const beforeVal = beforeRow[selectedCondition];
              const afterVal = afterRow[selectedCondition];
              const delta = beforeVal !== null ? (afterVal - beforeVal).toFixed(2) : null;

              return (
                <div key={afterRow.model} className="p-4 rounded-xl card-surface-subtle space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{afterRow.model}</span>
                      {afterRow.isBest && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          Recommended
                        </span>
                      )}
                    </div>
                    {delta !== null && (
                      <span className={`text-xs font-mono font-bold ${
                        Number(delta) >= 0 ? 'text-emerald-400' : 'text-amber-400'
                      }`}>
                        {Number(delta) >= 0 ? `+${delta}%` : `${delta}%`}
                      </span>
                    )}
                  </div>

                  {/* Before Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>Before Augmentation (Clean Only)</span>
                      <span>{beforeVal !== null ? `${beforeVal.toFixed(2)}%` : 'N/A (Not Evaluated)'}</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                      <div
                        className="h-full rounded-full bg-slate-600 transition-all duration-500"
                        style={{ width: `${beforeVal ?? 0}%` }}
                      />
                    </div>
                  </div>

                  {/* After Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-emerald-300">
                      <span>After Augmentation (1/3 Clean, 1/3 Blur, 1/3 Noise)</span>
                      <span className="font-bold">{afterVal.toFixed(2)}%</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-500"
                        style={{ width: `${afterVal}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Comparison Tables: Before vs After */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Table 1: Before Augmentation */}
        <div className="card-surface rounded-2xl p-6 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">
              Before Augmentation (Clean Training Only)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              2,931 unseen test images • Severe accuracy drop under blur &amp; noise
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                  <th className="py-2.5 px-3">Model</th>
                  <th className="py-2.5 px-3">Clean</th>
                  <th className="py-2.5 px-3">Motion Blur</th>
                  <th className="py-2.5 px-3">Sensor Noise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono">
                {BEFORE_DATA.map((row) => (
                  <tr key={row.model} className="hover:bg-slate-800/30">
                    <td className="py-3 px-3 font-sans font-semibold text-slate-200">{row.model}</td>
                    <td className="py-3 px-3 text-slate-300">{row.clean.toFixed(2)}%</td>
                    <td className="py-3 px-3 text-rose-400">{row.motionBlur.toFixed(2)}%</td>
                    <td className="py-3 px-3 text-rose-400">{row.sensorNoise.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 2: After Augmentation */}
        <div className="card-surface rounded-2xl p-6 space-y-4 border border-emerald-500/20">
          <div className="border-b border-slate-800 pb-3 flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-white">
                After Augmentation (1/3 Clean, 1/3 Blur, 1/3 Noise)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                2,931 unseen test images • Substantially improved stress robustness
              </p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 shrink-0">
              70/30 Split
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                  <th className="py-2.5 px-3">Model</th>
                  <th className="py-2.5 px-3">Clean</th>
                  <th className="py-2.5 px-3">Low Light</th>
                  <th className="py-2.5 px-3">Motion Blur</th>
                  <th className="py-2.5 px-3">Sensor Noise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono">
                {AFTER_DATA.map((row) => (
                  <tr
                    key={row.model}
                    className={row.isBest ? 'bg-emerald-950/20 font-bold' : 'hover:bg-slate-800/30'}
                  >
                    <td className={`py-3 px-3 font-sans font-semibold ${row.isBest ? 'text-emerald-300' : 'text-slate-200'}`}>
                      {row.model}
                    </td>
                    <td className="py-3 px-3 text-slate-200">{row.clean.toFixed(2)}%</td>
                    <td className="py-3 px-3 text-blue-300">{row.lowLight.toFixed(2)}%</td>
                    <td className="py-3 px-3 text-emerald-400">{row.motionBlur.toFixed(2)}%</td>
                    <td className="py-3 px-3 text-emerald-400">{row.sensorNoise.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
