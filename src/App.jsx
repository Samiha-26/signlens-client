import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import NavigationTabs from './components/NavigationTabs';
import ImageUpload from './components/ImageUpload';
import WebcamModal from './components/WebcamModal';
import SamplePicker from './components/SamplePicker';
import StressControls from './components/StressControls';
import ComparisonViewer from './components/ComparisonViewer';
import Top1Card from './components/Top1Card';
import Top3Distribution from './components/Top3Distribution';
import CompareModelsView from './components/CompareModelsView';
import BenchmarksView from './components/BenchmarksView';
import { Camera, Image as ImageIcon, AlertCircle, ChevronDown, Cpu } from 'lucide-react';
import { predictSign, fetchModelInfo, checkServerHealth } from './services/api';

const MODEL_OPTIONS = [
  { value: 'yolov8n', label: 'YOLOv8n (Ultralytics)' },
  { value: 'mobilenetv2', label: 'MobileNetV2 (Keras)' },
  { value: 'efficientnetb0', label: 'EfficientNetB0 (Keras)' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('single');
  const [selectedModel, setSelectedModel] = useState('yolov8n');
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

  // Inference states (kept separate for single vs compare-all)
  const [singleResult, setSingleResult] = useState(null);
  const [compareResult, setCompareResult] = useState(null);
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
  const runInference = useCallback(async (fileToClassify, currentFilters, mode) => {
    if (!fileToClassify) return;
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const result = await predictSign(fileToClassify, currentFilters, mode);
      if (mode === 'all') {
        setCompareResult(result);
      } else {
        setSingleResult(result);
      }
    } catch (err) {
      console.error('Inference error:', err);
      setErrorMessage(err.message || 'Classification request failed. Please check backend server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Determine active mode based on current tab
  const getModeForTab = (tab, modelKey) => (tab === 'compare' ? 'all' : modelKey);

  // Tab switch handler: auto-run inference if an image is already loaded
  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    if (selectedFile && (newTab === 'single' || newTab === 'compare')) {
      const mode = getModeForTab(newTab, selectedModel);
      runInference(selectedFile, filters, mode);
    }
  };

  // Single model dropdown change
  const handleModelChange = (newModel) => {
    setSelectedModel(newModel);
    if (selectedFile && activeTab === 'single') {
      runInference(selectedFile, filters, newModel);
    }
  };

  // File or webcam image selected
  const handleImageSelected = (file, url) => {
    setSelectedFile(file);
    setPreviewUrl(url);
    setActiveSampleId(null);
    setSingleResult(null);
    setCompareResult(null);
    runInference(file, filters, getModeForTab(activeTab, selectedModel));
  };

  // Sample preset selected
  const handleSelectSample = (file, url, sampleId) => {
    setSelectedFile(file);
    setPreviewUrl(url);
    setActiveSampleId(sampleId);
    setSingleResult(null);
    setCompareResult(null);
    runInference(file, filters, getModeForTab(activeTab, selectedModel));
  };

  // Stress filter toggled: immediately re-infer on active tab
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    if (selectedFile && (activeTab === 'single' || activeTab === 'compare')) {
      runInference(selectedFile, newFilters, getModeForTab(activeTab, selectedModel));
    }
  };

  // Clear current image
  const handleClearImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setActiveSampleId(null);
    setSingleResult(null);
    setCompareResult(null);
    setErrorMessage(null);
  };

  const activeResult = activeTab === 'compare' ? compareResult : singleResult;
  const activeLatency =
    activeTab === 'compare'
      ? compareResult?.ensemble?.inference_time_ms
      : singleResult?.inference_time_ms;
  const activeModelObj = MODEL_OPTIONS.find((m) => m.value === selectedModel);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      {/* 1. Header */}
      <Header
        isOnline={isOnline}
        latency={activeLatency}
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
                .\.venv\Scripts\python.exe -m uvicorn main:app --reload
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

      {/* 2. 3-Tab Navigation */}
      <NavigationTabs
        activeTab={activeTab}
        setActiveTab={handleTabChange}
      />

      {/* TABS 1 & 2: Single Model & Compare All Models */}
      {activeTab === 'single' || activeTab === 'compare' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN: Input Acquisition, Model Selector (if Single), Stress Simulator */}
          <div className="lg:col-span-4 space-y-5">
            {/* Input Selection Card */}
            <div className="card-surface rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  1. Input Acquisition
                </h2>
                <span className="text-[11px] font-mono text-slate-500">Live Feeds</span>
              </div>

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

              <ImageUpload
                onImageSelected={handleImageSelected}
                currentPreview={previewUrl}
                currentFile={selectedFile}
                onClear={handleClearImage}
              />

              <SamplePicker
                onSelectSample={handleSelectSample}
                activeSampleId={activeSampleId}
              />
            </div>

            {/* Single Model Selector Dropdown (shown in Single Model tab) */}
            {activeTab === 'single' && (
              <div className="card-surface rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-400" />
                    <span>Model Architecture</span>
                  </span>
                  <span className="text-[10px] font-mono text-blue-400">Single Mode</span>
                </div>

                <div className="relative">
                  <select
                    value={selectedModel}
                    onChange={(e) => handleModelChange(e.target.value)}
                    className="w-full appearance-none rounded-xl bg-slate-950 border border-slate-700 hover:border-blue-500/60 focus:border-blue-500 focus:outline-none px-3.5 py-2.5 pr-9 text-xs font-medium text-slate-100 cursor-pointer transition-colors"
                  >
                    {MODEL_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            )}

            {/* Environmental Degradation Stress Simulator */}
            <StressControls
              filters={filters}
              onChange={handleFilterChange}
            />
          </div>

          {/* RIGHT COLUMN: Side-by-Side Viewer + Tab-Specific Results */}
          <div className="lg:col-span-8 space-y-6">
            <ComparisonViewer
              originalUrl={previewUrl}
              degradedUrl={activeResult?.degraded_image}
              isLoading={isLoading}
              appliedFilters={filters}
            />

            {activeTab === 'single' ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-5">
                  <Top1Card
                    prediction={singleResult}
                    isLoading={isLoading}
                    modelLabel={activeModelObj?.label.split(' ')[0] || 'YOLOv8n'}
                  />
                </div>
                <div className="md:col-span-7">
                  <Top3Distribution
                    top3={singleResult?.top3}
                    isLoading={isLoading}
                  />
                </div>
              </div>
            ) : (
              <CompareModelsView
                comparisonResult={compareResult}
                isLoading={isLoading}
              />
            )}
          </div>
        </div>
      ) : (
        /* TAB 3: Thesis Benchmarks */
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
