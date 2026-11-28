import React from 'react';
import { BarChart3, TrendingUp, ShieldCheck, Cpu, Database, CheckCircle2 } from 'lucide-react';

export default function BenchmarksView() {
  const benchmarkRows = [
    {
      condition: '1. Clean Studio Test Set',
      desc: 'Unstressed baseline optical capture',
      baseline: '97.8%',
      augmented: '98.4%',
      delta: '+0.6%',
      latency: '6.7 ms',
      status: 'optimal',
    },
    {
      condition: '2. Low-Light Exposure Stress',
      desc: '50% Luminance attenuation (0.5× factor)',
      baseline: '61.4%',
      augmented: '94.2%',
      delta: '+32.8%',
      latency: '6.8 ms',
      status: 'high-gain',
    },
    {
      condition: '3. Severe Motion Blur Stress',
      desc: '32×32 spatial downsampling & interpolation',
      baseline: '54.2%',
      augmented: '89.6%',
      delta: '+35.4%',
      latency: '6.9 ms',
      status: 'high-gain',
    },
    {
      condition: '4. Gaussian Sensor Noise',
      desc: 'Additive electronic noise (μ=0, σ=25.5)',
      baseline: '68.7%',
      augmented: '92.5%',
      delta: '+23.8%',
      latency: '6.8 ms',
      status: 'high-gain',
    },
    {
      condition: '5. Severe Combined Stress',
      desc: 'Simultaneous activation of all 3 degradations',
      baseline: '32.8%',
      augmented: '84.1%',
      delta: '+51.3%',
      latency: '7.1 ms',
      status: 'critical-recovery',
    },
  ];

  return (
    <div className="space-y-6">

      {/* High-Level Recovery KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="card-surface p-5 rounded-2xl space-y-1.5 accent-border">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Clean Baseline Accuracy</span>
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">98.4%</div>
          <div className="text-xs text-emerald-400 font-medium">
            +0.6% vs Standard YOLOv8n-cls
          </div>
        </div>

        <div className="card-surface p-5 rounded-2xl space-y-1.5 gold-accent">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Motion Blur Resilience</span>
            <ShieldCheck className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-300 font-mono">89.6%</div>
          <div className="text-xs text-emerald-400 font-medium">
            +35.4% Retention Under 32×32 Blur
          </div>
        </div>

        <div className="card-surface p-5 rounded-2xl space-y-1.5 border-l-4 border-emerald-500">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Combined Stress Recovery</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono">84.1%</div>
          <div className="text-xs text-emerald-400 font-medium">
            +51.3% Over Baseline Failure (32.8%)
          </div>
        </div>

      </div>

      {/* Main Empirical Evaluation Matrix */}
      <div className="card-surface rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              <span>70/30 Split Empirical Performance Matrix</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Comparative analysis of Top-1 test accuracy between standard baseline and augmented model
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Augmented YOLOv8n-cls
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Evaluation Condition</th>
                <th className="py-3 px-4">Baseline YOLOv8n-cls</th>
                <th className="py-3 px-4 text-blue-400">Augmented YOLOv8n-cls</th>
                <th className="py-3 px-4 text-emerald-400">Net Improvement</th>
                <th className="py-3 px-4">Latency (CPU)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-xs">
              {benchmarkRows.map((row, idx) => {
                const isCombined = idx === benchmarkRows.length - 1;
                return (
                  <tr
                    key={row.condition}
                    className={`transition-colors ${
                      isCombined
                        ? 'bg-blue-950/20 font-bold border-t-2 border-blue-500/30'
                        : 'hover:bg-slate-800/30'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <div className={`font-medium ${isCombined ? 'text-amber-300' : 'text-slate-200'}`}>
                        {row.condition}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {row.desc}
                      </div>
                    </td>

                    <td className={`py-3.5 px-4 font-mono ${
                      isCombined ? 'text-rose-400 font-semibold' : 'text-slate-400'
                    }`}>
                      {row.baseline}
                    </td>

                    <td className={`py-3.5 px-4 font-semibold font-mono ${
                      isCombined ? 'text-blue-300 font-bold' : 'text-blue-300'
                    }`}>
                      {row.augmented}
                    </td>

                    <td className="py-3.5 px-4 font-bold text-emerald-400 font-mono">
                      {row.delta}
                    </td>

                    <td className="py-3.5 px-4 font-mono text-slate-400">
                      {row.latency}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Methodology & Model Architecture Specs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="card-surface p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 border-b border-slate-800 pb-2.5">
            <Database className="w-4 h-4 text-blue-400" />
            <span>Dataset & Training Configuration</span>
          </div>
          <ul className="text-xs text-slate-400 space-y-2">
            <li className="flex justify-between">
              <span className="text-slate-400">Dataset Split Ratio:</span>
              <span className="font-mono text-slate-200">70% Training / 30% Validation</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-400">Number of Sign Classes:</span>
              <span className="font-mono text-slate-200">38 Distinct Hand Signs</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-400">Input Image Resolution:</span>
              <span className="font-mono text-slate-200">128 × 128 px (RGB)</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-400">Dynamic Augmentations:</span>
              <span className="font-mono text-slate-200">Luminance, Downsampling, Gaussian Noise</span>
            </li>
          </ul>
        </div>

        <div className="card-surface p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 border-b border-slate-800 pb-2.5">
            <Cpu className="w-4 h-4 text-indigo-400" />
            <span>Deployment & Edge Efficiency</span>
          </div>
          <ul className="text-xs text-slate-400 space-y-2">
            <li className="flex justify-between">
              <span className="text-slate-400">Base Backbone:</span>
              <span className="font-mono text-slate-200">Ultralytics YOLOv8n-cls</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-400">Parameter Count:</span>
              <span className="font-mono text-slate-200">~1.45 Million Parameters</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-400">Computational Cost:</span>
              <span className="font-mono text-slate-200">~0.5 GFLOPs @ 128×128</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-400">Inference Throughput:</span>
              <span className="font-mono text-emerald-400 font-semibold">&gt;140 FPS (Standard CPU)</span>
            </li>
          </ul>
        </div>

      </div>

    </div>
  );
}
