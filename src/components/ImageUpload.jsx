import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

export default function ImageUpload({ onImageSelected, currentPreview, currentFile, onClear }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (.jpg, .jpeg, .png)');
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    onImageSelected(file, previewUrl);
  };

  return (
    <div className="space-y-3">
      {currentPreview ? (
        /* Image Loaded State */
        <div className="relative rounded-xl border border-slate-700 bg-slate-900/60 p-3 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <img
              src={currentPreview}
              alt="Uploaded hand sign"
              className="w-12 h-12 rounded-lg object-cover border border-slate-700 shrink-0"
            />
            <div className="truncate text-xs">
              <p className="font-medium text-slate-200 truncate">
                {currentFile?.name || 'Selected Sign'}
              </p>
              <p className="text-slate-500 font-mono text-[10px]">
                {currentFile?.size ? `${(currentFile.size / 1024).toFixed(1)} KB` : 'Ready for inference'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              Replace
            </button>
            {onClear && (
              <button
                onClick={onClear}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                title="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Drag & Drop Zone */
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-blue-500 bg-blue-500/10'
              : 'border-slate-700/80 hover:border-blue-500/60 bg-slate-900/40 hover:bg-blue-500/[0.02]'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-slate-800/80 flex items-center justify-center mx-auto mb-2 text-slate-400">
            <Upload className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-xs font-medium text-slate-200">
            Drag & drop sign image, or <span className="text-blue-400 underline decoration-blue-400/40">browse</span>
          </p>
          <p className="text-[11px] text-slate-500 mt-1 font-mono">
            JPG, PNG • Auto-scaled to 128×128
          </p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/jpg"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
