import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import NavigationTabs from './components/NavigationTabs';
import ImageUpload from './components/ImageUpload';
import WebcamModal from './components/WebcamModal';
import { Camera, Image as ImageIcon } from 'lucide-react';
import { checkServerHealth, fetchModelInfo } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('demo');
  const [isOnline, setIsOnline] = useState(false);
  const [modelInfo, setModelInfo] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isWebcamOpen, setIsWebcamOpen] = useState(false);

  useEffect(() => {
    // Initial health & model info check
    const initServer = async () => {
      const online = await checkServerHealth();
      setIsOnline(online);
      if (online) {
        try {
          const info = await fetchModelInfo();
          setModelInfo(info);
        } catch (e) {
          console.error(e);
        }
      }
    };
    initServer();
    const interval = setInterval(initServer, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleImageSelected = (file, url) => {
    setSelectedFile(file);
    setPreviewUrl(url);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      <Header
        isOnline={isOnline}
        classCount={modelInfo?.num_classes || 38}
      />

      <NavigationTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {activeTab === 'demo' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Input Selection */}
          <div className="lg:col-span-4 space-y-5">
            <div className="card-surface rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  1. Input Acquisition
                </h2>
                <span className="text-[11px] font-mono text-slate-500">Live Feeds</span>
              </div>

              {/* Input Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setIsWebcamOpen(true)}
                  className="py-2.5 px-3 rounded-xl card-surface-subtle hover:bg-slate-800 text-xs font-medium text-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <Camera className="w-4 h-4 text-blue-400" />
                  <span>Open Webcam</span>
                </button>
                <div className="py-2.5 px-3 rounded-xl bg-blue-600/10 border border-blue-500/20 text-xs font-medium text-blue-300 flex items-center justify-center gap-2">
                  <ImageIcon className="w-4 h-4 text-blue-400" />
                  <span>Upload / Drag</span>
                </div>
              </div>

              {/* Upload Dropzone */}
              <ImageUpload
                onImageSelected={handleImageSelected}
                currentPreview={previewUrl}
                currentFile={selectedFile}
                onClear={handleClearImage}
              />
            </div>
          </div>

          {/* Right: Preview Area */}
          <div className="lg:col-span-8">
            <div className="card-surface rounded-2xl p-6 space-y-4 text-center">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300 text-left border-b border-slate-800 pb-3">
                Preview & Telemetry Viewport
              </h2>
              {previewUrl ? (
                <div className="max-w-xs mx-auto aspect-square rounded-xl overflow-hidden border border-slate-700 bg-black flex items-center justify-center">
                  <img src={previewUrl} alt="Selected Sign" className="w-full h-full object-contain" />
                </div>
              ) : (
                <div className="py-16 text-slate-500 text-xs">
                  Upload an image or capture a sign with your webcam to start classification.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="card-surface rounded-2xl p-6 text-center text-slate-400 text-sm">
          Benchmarks View loading...
        </div>
      )}

      {/* Live Camera Modal */}
      <WebcamModal
        isOpen={isWebcamOpen}
        onClose={() => setIsWebcamOpen(false)}
        onCapture={handleImageSelected}
      />
    </div>
  );
}
