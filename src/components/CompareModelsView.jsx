import React from 'react';
import { Clock, Layers, Sparkles, CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';

const MODEL_CARDS = [
  {
    key: 'mobilenetv2',
    name: 'MobileNetV2',
    framework: 'TensorFlow / Keras',
    accent: 'border-cyan-500/40',
    badgeClass: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    barClass: 'from-cyan-500 to-blue-400',
  },
  {
    key: 'efficientnetb0',
    name: 'EfficientNetB0',
    framework: 'TensorFlow / Keras',
    accent: 'border-indigo-500/40',
    badgeClass: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
    barClass: 'from-indigo-500 to-purple-400',
  },
  {
    key: 'yolov8n',
    name: 'YOLOv8n-cls',
    framework: 'Ultralytics PyTorch',
    accent: 'border-blue-500/40',
    badgeClass: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    barClass: 'from-blue-500 to-emerald-400',
  },
];

function getAgreementStyle(agreement) {
  if (agreement === 'All 3 Agree') {
    return {
      bg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      Icon: CheckCircle2,
    };
  }
  if (agreement === '2 of 3 Agree') {
    return {
      bg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      Icon: AlertTriangle,
    };
  }
  return {
    bg: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    Icon: HelpCircle,
  };
}

export default function CompareModelsView({ comparisonResult, isLoading }) {
  if (isLoading) {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card-surface rounded-2xl p-5 space-y-4 animate-pulse">
              <div className="h-4 bg-slate-800 rounded w-28" />
              <div className="h-9 bg-slate-800 rounded w-32" />
              <div className="h-2 bg-slate-800 rounded-full w-full" />
              <div className="h-4 bg-slate-800 rounded w-20" />
            </div>
          ))}
        </div>
        <div className="card-surface rounded-2xl p-6 animate-pulse space-y-3">
          <div className="h-4 bg-slate-800 rounded w-48" />
          <div className="h-10 bg-slate-800 rounded w-40" />
        </div>
      </div>
    );
  }

  if (!comparisonResult || !comparisonResult.models) {
    return (
      <div className="card-surface rounded-2xl p-10 text-center text-slate-500 space-y-2">
        <Layers className="w-10 h-10 mx-auto text-slate-600 stroke-[1.5]" />
        <p className="text-xs font-medium text-slate-300">
          Ready for Multi-Model Comparison
        </p>
        <p className="text-[11px] text-slate-500">
          Upload a sign image, capture from webcam, or pick a preset to run MobileNetV2, EfficientNetB0, and YOLOv8n simultaneously.
        </p>
      </div>
    );
  }

  const { models, ensemble } = comparisonResult;
  const agreementInfo = getAgreementStyle(ensemble?.agreement);
  const AgreementIcon = agreementInfo.Icon;

  return (
    <div className="space-y-5">
      {/* Three Side-by-Side Model Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MODEL_CARDS.map((cfg) => {
          const res = models[cfg.key];
          if (!res) return null;

          return (
            <div
              key={cfg.key}
              className={`card-surface rounded-2xl p-5 border ${cfg.accent} flex flex-col justify-between space-y-4`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{cfg.name}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${cfg.badgeClass}`}>
                    {cfg.framework}
                  </span>
                </div>

                <div className="pt-1">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">
                    Predicted Class
                  </div>
                  <div className="text-3xl font-extrabold text-white mt-0.5">
                    Sign #{res.predicted_class}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Confidence</span>
                    <span className="font-mono font-bold text-emerald-400">
                      {Number(res.confidence).toFixed(2)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${cfg.barClass} transition-all duration-300`}
                      style={{ width: `${Math.min(res.confidence, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-500" />
                    <span>Speed</span>
                  </span>
                  <span className="text-slate-200 font-semibold">{res.inference_time_ms} ms</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fourth Highlighted Combined Ensemble Result Card */}
      {ensemble && (
        <div className="rounded-2xl p-6 bg-gradient-to-br from-slate-900 via-blue-950/30 to-emerald-950/20 border border-emerald-500/35 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white tracking-tight">
                  Combined Ensemble Result
                </h3>
                <p className="text-xs text-slate-400">
                  Averaged 38-class softmax probability vector across all three architectures
                </p>
              </div>
            </div>

            <div className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold border flex items-center gap-1.5 self-start sm:self-auto ${agreementInfo.bg}`}>
              <AgreementIcon className="w-3.5 h-3.5" />
              <span>{ensemble.agreement}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                Final Ensemble Prediction
              </div>
              <div className="text-4xl sm:text-5xl font-black text-white">
                Sign #{ensemble.predicted_class}
              </div>
              <div className="flex items-center gap-4 pt-1 text-xs font-mono">
                <span className="text-slate-400">
                  Confidence:{' '}
                  <span className="text-emerald-400 font-bold text-sm">
                    {Number(ensemble.confidence).toFixed(2)}%
                  </span>
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">
                  Total Time: <span className="text-slate-200">{ensemble.inference_time_ms} ms</span>
                </span>
              </div>
            </div>

            {/* Ensemble Top-3 Breakdown */}
            <div className="md:col-span-7 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Ensemble Top-3 Averaged Probabilities
              </div>
              {ensemble.top3?.map((item, idx) => (
                <div key={item.class_idx ?? idx} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className={idx === 0 ? 'text-emerald-300 font-semibold' : 'text-slate-300'}>
                      #{idx + 1} Class {item.label}
                    </span>
                    <span className="font-mono text-slate-300">
                      {Number(item.confidence).toFixed(2)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-950/80 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        idx === 0 ? 'bg-gradient-to-r from-emerald-500 to-blue-400' : 'bg-slate-600'
                      }`}
                      style={{ width: `${Math.min(item.confidence, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
