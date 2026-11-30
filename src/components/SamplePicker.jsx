import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { fetchSamples, resolveApiPath } from '../services/api';

export default function SamplePicker({ onSelectSample, activeSampleId }) {
  const [samples, setSamples] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadSamples() {
      try {
        const data = await fetchSamples();
        if (isMounted && data && data.length > 0) {
          setSamples(data);
        }
      } catch (err) {
        console.warn('Using default fallback sample presets:', err);
        // Fallback default samples if server is offline
        if (isMounted) {
          setSamples([
            { id: 'sign_23', name: 'Sign 23', url: '/api/samples/sign_23.jpg' },
            { id: 'sign_04', name: 'Sign 04', url: '/api/samples/sign_04.jpg' },
            { id: 'sign_15', name: 'Sign 15', url: '/api/samples/sign_15.jpg' },
            { id: 'sign_32', name: 'Sign 32', url: '/api/samples/sign_32.jpg' },
          ]);
        }
      }
    }
    loadSamples();
    return () => {
      isMounted = false;
    };
  }, []);

  const handlePickSample = async (sample) => {
    setIsLoading(true);
    try {
      const response = await fetch(resolveApiPath(sample.url));
      const blob = await response.blob();
      const file = new File([blob], sample.filename || `${sample.id}.jpg`, { type: 'image/jpeg' });
      const previewUrl = URL.createObjectURL(blob);
      onSelectSample(file, previewUrl, sample.id);
    } catch (err) {
      console.error('Failed to load sample sign:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-2 pt-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Quick Evaluation Presets:</span>
        </span>
        <span className="text-[10px] text-slate-500 font-mono">1-Click Test</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {samples.map((s) => {
          const isSelected = activeSampleId === s.id;
          return (
            <button
              key={s.id}
              onClick={() => handlePickSample(s)}
              disabled={isLoading}
              className={`py-1.5 px-2 text-xs font-mono rounded-lg transition-all text-center border ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                  : 'card-surface-subtle hover:bg-slate-800 text-slate-300 hover:text-white border-slate-700/60'
              }`}
            >
              {s.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
