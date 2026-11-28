import React from 'react';
import { Eye, Layers, ShieldCheck, AlertCircle, RefreshCw } from 'lucide-react';

export default function ComparisonViewer({
  originalUrl,
  degradedUrl,
  isLoading,
  appliedFilters = {},
}) {
  const activeTags = [];
  if (appliedFilters.low_light) activeTags.push('Low-Light');
  if (appliedFilters.motion_blur) activeTags.push('Motion-Blur');
  if (appliedFilters.sensor_noise) activeTags.push('Sensor-Noise');

  return (
    <div className="card-surface rounded-2xl p-5 sm:p-6 space-y-4">
      {/* Viewer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Eye className="w-4 h-4 text-blue-400" />
            <span>3. Optical Input vs Degraded Model Tensor</span>
          </h2>
          <p className="text-xs text-slate-400">
            Real-time side-by-side inspection of visual features fed to YOLOv8n-cls
          </p>
        </div>

        {/* Status Badge */}
        <div className={`text-xs font-mono px-3 py-1 rounded-full border flex items-center gap-1.5 self-start ${
          activeTags.length > 0
            ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
            : 'bg-slate-800 text-slate-300 border-slate-700'
        }`}>
          <span className={`w-2 h-2 rounded-full ${
            activeTags.length > 0 ? 'bg-amber-400 animate-ping' : 'bg-slate-500'
          }`} />
          <span>
            {activeTags.length > 0 ? `${activeTags.join(' + ')} Active` : 'Clean Optical Feed'}
          </span>
        </div>
      </div>

      {/* Side-by-Side Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* LEFT VIEWPORT: Original Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-200 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              <span>Original Acquisition</span>
            </span>
            <span className="font-mono text-[10px]">RGB Raw</span>
          </div>

          <div className="aspect-square rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden relative flex items-center justify-center group shadow-inner">
            {originalUrl ? (
              <img
                src={originalUrl}
                alt="Original hand sign"
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="text-center p-6 text-slate-500 space-y-2">
                <Layers className="w-10 h-10 mx-auto text-slate-600 stroke-[1.5]" />
                <p className="text-xs">No input image acquired</p>
                <p className="text-[10px] text-slate-600">Select upload, webcam, or preset</p>
              </div>
            )}

            {originalUrl && (
              <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-sm text-[10px] font-mono text-slate-300 border border-white/5">
                Resolution: 128×128
              </div>
            )}
          </div>
        </div>

        {/* RIGHT VIEWPORT: Degraded Model Tensor */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-amber-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Model Sensory Input</span>
            </span>
            <span className="font-mono text-[10px] text-amber-400/90">
              {activeTags.length > 0 ? activeTags.join('+') : 'BGR_EVAL'}
            </span>
          </div>

          <div className="aspect-square rounded-2xl bg-slate-950 border border-amber-500/25 overflow-hidden relative flex items-center justify-center shadow-inner">
            {isLoading ? (
              <div className="text-center space-y-3 p-6">
                <RefreshCw className="w-8 h-8 animate-spin text-amber-400 mx-auto" />
                <p className="text-xs text-amber-300 font-mono">Filtering tensor & inferring...</p>
              </div>
            ) : degradedUrl ? (
              <img
                src={degradedUrl}
                alt="Degraded model input"
                className="w-full h-full object-contain"
              />
            ) : originalUrl ? (
              <img
                src={originalUrl}
                alt="Evaluated input"
                className="w-full h-full object-contain opacity-90"
              />
            ) : (
              <div className="text-center p-6 text-slate-500 space-y-2">
                <ShieldCheck className="w-10 h-10 mx-auto text-slate-600 stroke-[1.5]" />
                <p className="text-xs">Awaiting input acquisition</p>
                <p className="text-[10px] text-slate-600">Post-stress output renders here</p>
              </div>
            )}

            {(degradedUrl || originalUrl) && (
              <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-amber-950/80 backdrop-blur-sm text-[10px] font-mono text-amber-300 border border-amber-500/30">
                imgsz=128
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
