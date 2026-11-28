# SignLens — Web Application Client

Interactive web application interface for real-time sign language recognition using an **Augmented YOLOv8n-cls** deep learning model. Built with **React 19**, **Vite**, and **Tailwind CSS v4**, featuring an environmental stress simulation engine, side-by-side tensor inspection, and an empirical performance matrix.

---

## ✨ Features & Capabilities

- **Multi-Modal Input Acquisition:**
  - **Drag-and-Drop Image Uploader:** Supports `.jpg`, `.jpeg`, and `.png` image files with automatic scaling.
  - **Live Webcam Viewfinder:** Real-time camera stream with a hand alignment reticle and instant frame capture.
  - **One-Click Test Presets:** Preloaded sample signs (`Sign #23`, `Sign #04`, `Sign #15`, `Sign #32`) for instant testing without camera hardware.

- **Real-Time Camera Stress Simulator:**
  - **Low-Light Exposure:** 50% brightness reduction simulation (`0.5×` factor).
  - **Severe Motion Blur:** 32×32 spatial downsampling and resizing to model optical motion.
  - **Gaussian Sensor Noise:** High-gain electronic sensor noise ($\mu=0, \sigma=25.5$).
  - **Instant Re-Inference:** Toggling any filter updates predictions and degraded tensors on-the-fly.

- **Side-by-Side Optical Comparison Viewer:**
  - **Left Viewport:** Raw acquisition image from camera or file.
  - **Right Viewport:** Post-degradation tensor returned from the inference server, showing exactly what the convolutional neural network evaluates.

- **Inference Dashboard & Telemetry:**
  - **Top-1 Hero Card:** High-contrast display of predicted sign, dynamic confidence gauge, and execution latency in milliseconds.
  - **Top-5 Softmax Distribution:** Horizontal ranked likelihood progress bars across the 38-class vocabulary.

- **Model Benchmarks (70/30 Split):**
  - Interactive empirical performance matrix comparing standard baseline versus augmented model resilience under individual and combined environmental stresses.

---

## 🛠️ Component Hierarchy

```text
src/
├── components/
│   ├── Header.jsx             # Top bar with model telemetry and server heartbeat
│   ├── NavigationTabs.jsx     # Segmented switcher between Live Demo and Benchmarks
│   ├── ImageUpload.jsx        # Drag-and-drop image file uploader with preview
│   ├── WebcamModal.jsx        # Live camera viewfinder & frame snapshot capture
│   ├── SamplePicker.jsx       # 1-click test signs gallery presets
│   ├── StressControls.jsx     # Independent camera degradation toggle switches
│   ├── ComparisonViewer.jsx   # Side-by-side optical input vs degraded tensor
│   ├── Top1Card.jsx           # ArgMax predicted sign card with latency metrics
│   ├── Top5Distribution.jsx   # Top-5 softmax probability distribution chart
│   └── BenchmarksView.jsx     # 70/30 empirical evaluation matrix & methodology
├── services/
│   └── api.js                 # Fetch client for prediction, info, and samples endpoints
├── App.jsx                    # Core reactive state management & workflow orchestration
├── main.jsx                   # Application entrypoint
└── index.css                  # Tailwind CSS v4 styling & theme configuration
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- Backend server running on `http://127.0.0.1:8000` ([signlens-server](https://github.com/Samiha-26/signlens-server))

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/Samiha-26/signlens-client.git
cd signlens-client

# Install dependencies
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 4. Build for Production
```bash
npm run build
```
Generates an optimized production bundle in `dist/`.

---

## 🔌 API Proxy Configuration

The development server is pre-configured in `vite.config.js` to automatically forward all `/api` requests to the local backend:

```javascript
server: {
  port: 5173,
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:8000',
      changeOrigin: true,
    }
  }
}
```
