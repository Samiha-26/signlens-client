import React from 'react';
import { Target, Zap, Clock } from 'lucide-react';

export default function Top1Card({ prediction, isLoading, modelLabel = 'Selected Model' }) {
  if (isLoading) {
    return (
      <div className="card-surface rounded-2xl p-6 flex flex-col justify-between accent-border h-full min-h-[220px]">
        <div className="space-y-3 animate-pulse">
          <div className="h-4 bg-slate-800 rounded w-28" />
          <div className="h-12 bg-slate-800 rounded w-40 mt-2" />
          <div className="h-3 bg-slate-800 rounded w-48" />
        </div>
        <div className="space-y-3 pt-6 animate-pulse">
          <div className="h-4 bg-slate-800 rounded w-full" />
          <div className="h-2 bg-slate-800 rounded-full w-full" />
        </div>
      </div>
    );
  }

  if (!prediction || (!prediction.predicted_class && !prediction.top1_label)) {
    return (
      <div className="card-surface rounded-2xl p-6 flex flex-col justify-center items-center text-center accent-border h-full min-h-[220px] text-slate-500 space-y-2">
        <Target className="w-10 h-10 text-slate-600 stroke-[1.5]" />
        <p className="text-xs font-medium text-slate-400">Awaiting Prediction</p>
        <p className="text-[10px] text-slate-600">Acquire an image to evaluate class likelihood</p>
      </div>
    );
  }

  const label = prediction.predicted_class ?? prediction.top1_label;
  const conf = Number(prediction.confidence ?? prediction.top1_confidence ?? 0);
  const inference_time_ms = prediction.inference_time_ms ?? 0;
  const fps = inference_time_ms > 0 ? Math.round(1000 / inference_time_ms) : '~140';

  const isHighConfidence = conf >= 80;
  const isMediumConfidence = conf >= 50 && conf < 80;

  const confColor = isHighConfidence
    ? 'text-emerald-400'
    : isMediumConfidence
      ? 'text-amber-400'
      : 'text-rose-400';

  const barGradient = isHighConfidence
    ? 'bg-gradient-to-r from-blue-500 to-emerald-400'
    : isMediumConfidence
      ? 'bg-gradient-to-r from-amber-500 to-amber-300'
      : 'bg-gradient-to-r from-rose-500 to-rose-400';

  return (
    <div className="card-surface rounded-2xl p-6 flex flex-col justify-between accent-border h-full relative overflow-hidden">
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" />
            <span>Predicted Sign Class</span>
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
            {modelLabel}
          </span>
        </div>

        <div className="pt-2">
          <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Sign #{label}
          </span>
        </div>
        <p className="text-xs text-slate-400 pt-0.5">
          Single-model classification output
        </p>
      </div>

      <div className="pt-6 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 font-medium">Confidence Score:</span>
          <span className={`text-base font-bold font-mono ${confColor}`}>
            {conf.toFixed(2)}%
          </span>
        </div>

        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barGradient}`}
            style={{ width: `${Math.min(conf, 100)}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono">
          <div className="p-2.5 rounded-lg card-surface-subtle flex flex-col justify-center">
            <div className="text-slate-500 text-[10px] flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>SPEED</span>
            </div>
            <div className="text-blue-400 font-semibold mt-0.5">
              {inference_time_ms} ms
            </div>
          </div>

          <div className="p-2.5 rounded-lg card-surface-subtle flex flex-col justify-center">
            <div className="text-slate-500 text-[10px] flex items-center gap-1">
              <Zap className="w-3 h-3 text-slate-400" />
              <span>THROUGHPUT</span>
            </div>
            <div className="text-emerald-400 font-semibold mt-0.5">
              ~{fps} FPS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
