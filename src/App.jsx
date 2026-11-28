import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import NavigationTabs from './components/NavigationTabs';
import ImageUpload from './components/ImageUpload';
import WebcamModal from './components/WebcamModal';
import SamplePicker from './components/SamplePicker';
import StressControls from './components/StressControls';
import ComparisonViewer from './components/ComparisonViewer';
import Top1Card from './components/Top1Card';
import Top5Distribution from './components/Top5Distribution';
import BenchmarksView from './components/BenchmarksView';
import { Camera, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { predictSign, fetchModelInfo, checkServerHealth } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('demo');
  const [isOnline, setIsOnline] = useState(false);
  const [modelInfo, setModelInfo] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Input states
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [activeSampleId, setActiveSampleId] = useState(null);
  const [isWebcamOpen, setIsWebcamOpen] = useState(false);

  // Environmental stress filter states
  const [filters, setFilters] = useState({
    low_light: false,
    motion_blur: false,
    sensor_noise: false,
  });

  // Inference prediction states
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Server health polling
  useEffect(() => {
    let isMounted = true;
    const pollServer = async () => {
      const online = await checkServerHealth();
      if (!isMounted) return;
      setIsOnline(online);
      if (online && !modelInfo) {
        try {
          const info = await fetchModelInfo();
          if (isMounted) setModelInfo(info);
        } catch (e) {
          console.warn('Could not fetch model info:', e);
        }
      }
    };

    pollServer();
    const interval = setInterval(pollServer, 4000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [modelInfo]);

  // Core inference runner
  const runInference = useCallback(async (fileToClassify, currentFilters) => {
    if (!fileToClassify) return;
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const result = await predictSign(fileToClassify, currentFilters);
      setPrediction(result);
    } catch (err) {
      console.error('Inference error:', err);
      setErrorMessage(err.message || 'Classification request failed. Please check backend server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // When a user selects a file (upload or webcam)
  const handleImageSelected = (file, url) => {
    setSelectedFile(file);
    setPreviewUrl(url);
    setActiveSampleId(null);
    runInference(file, filters);
  };

  // When user picks a preset sample
  const handleSelectSample = (file, url, sampleId) => {
    setSelectedFile(file);
    setPreviewUrl(url);
    setActiveSampleId(sampleId);
    runInference(file, filters);
  };

  // When stress filters change: immediately re-infer if an image is loaded
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    if (selectedFile) {
      runInference(selectedFile, newFilters);
    }
  };

  // Clear current image
  const handleClearImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setActiveSampleId(null);
    setPrediction(null);
    setErrorMessage(null);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      
      {/* 1. Header */}
      <Header
        isOnline={isOnline}
        latency={prediction?.inference_time_ms}
        classCount={modelInfo?.num_classes || 38}
      />

      {/* Server Offline Alert Banner */}
      {!isOnline && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Backend server is offline or initializing. Start the backend with{' '}
              <code className="font-mono bg-black/40 px-1.5 py-0.5 rounded text-white">
                python -m uvicorn main:app --reload
              </code>{' '}
              in <code className="font-mono">signlens-server</code>.
            </span>
          </div>
          <span className="font-mono text-[10px] text-amber-400/80 shrink-0">PORT 8000</span>
        </div>
      )}

      {/* Error Message Toast */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-[11px] font-mono hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 2. Navigation Tabs */}
      <NavigationTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* TAB 1: Live Stress Demonstration */}
      {activeTab === 'demo' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT COLUMN: Input Acquisition & Stress Simulator (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            
            {/* Input Selection Card */}
            <div className="card-surface rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  1. Input Acquisition
                </h2>
                <span className="text-[11px] font-mono text-slate-500">Live Feeds</span>
              </div>

              {/* Mode Selectors */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setIsWebcamOpen(true)}
                  className="py-2.5 px-3 rounded-xl card-surface-subtle hover:bg-slate-800 text-xs font-medium text-slate-200 transition-all flex items-center justify-center gap-2 hover:border-slate-700"
                >
                  <Camera className="w-4 h-4 text-blue-400" />
                  <span>Open Webcam</span>
                </button>

                <div className="py-2.5 px-3 rounded-xl bg-blue-600/10 border border-blue-500/20 text-xs font-medium text-blue-300 flex items-center justify-center gap-2">
                  <ImageIcon className="w-4 h-4 text-blue-400" />
                  <span>File Dropzone</span>
                </div>
              </div>

              {/* File Dropzone */}
              <ImageUpload
                onImageSelected={handleImageSelected}
                currentPreview={previewUrl}
                currentFile={selectedFile}
                onClear={handleClearImage}
              />

              {/* One-Click Preset Samples */}
              <SamplePicker
                onSelectSample={handleSelectSample}
                activeSampleId={activeSampleId}
              />
            </div>

            {/* Environmental Degradation Stress Simulator */}
            <StressControls
              filters={filters}
              onChange={handleFilterChange}
            />

          </div>

          {/* RIGHT COLUMN: Side-by-Side Comparison & Predictions (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">

            {/* Side-by-Side Optical Comparison */}
            <ComparisonViewer
              originalUrl={previewUrl}
              degradedUrl={prediction?.degraded_image}
              isLoading={isLoading}
              appliedFilters={filters}
            />

            {/* Inference Dashboard: Top-1 Hero & Top-5 Probabilities */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              
              <div className="md:col-span-5">
                <Top1Card
                  prediction={prediction}
                  isLoading={isLoading}
                />
              </div>

              <div className="md:col-span-7">
                <Top5Distribution
                  top5={prediction?.top5}
                  isLoading={isLoading}
                />
              </div>

            </div>

          </div>

        </div>
      ) : (
        /* TAB 2: Model Evaluation Benchmarks */
        <BenchmarksView />
      )}

      {/* Webcam Live Capture Modal */}
      <WebcamModal
        isOpen={isWebcamOpen}
        onClose={() => setIsWebcamOpen(false)}
        onCapture={handleImageSelected}
      />

    </div>
  );
}
