export const API_BASE = (import.meta.env.VITE_API_BASE || '/api').replace(/\/+$/, '');

/**
 * Resolves a backend-relative /api/... path against the configured API_BASE.
 * @param {string} path
 * @returns {string}
 */
export function resolveApiPath(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/api') ? path.slice(4) : path;
  return `${API_BASE}${normalized.startsWith('/') ? '' : '/'}${normalized}`;
}

/**
 * Predicts sign class and applies camera stress degradation filters.
 * @param {File|Blob} file - Hand sign image file or canvas blob.
 * @param {Object} filters - Stress simulation toggles.
 * @param {boolean} filters.low_light - 50% brightness reduction.
 * @param {boolean} filters.motion_blur - 32x32 spatial downsampling.
 * @param {boolean} filters.sensor_noise - Gaussian noise (mean=0, std=25.5).
 * @param {string} modelMode - 'yolov8n' | 'mobilenetv2' | 'efficientnetb0' | 'all'
 * @returns {Promise<Object>} Prediction result(s) and base64 degraded image.
 */
export async function predictSign(file, filters = {}, modelMode = 'yolov8n') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('model_mode', modelMode);
  formData.append('low_light', Boolean(filters.low_light));
  formData.append('motion_blur', Boolean(filters.motion_blur));
  formData.append('sensor_noise', Boolean(filters.sensor_noise));

  const response = await fetch(`${API_BASE}/predict`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `Prediction failed with status ${response.status}`);
  }

  return response.json();
}

/**
 * Retrieves model architecture specifications and 38-class mapping.
 * @returns {Promise<Object>}
 */
export async function fetchModelInfo() {
  const response = await fetch(`${API_BASE}/info`);
  if (!response.ok) {
    throw new Error(`Failed to fetch model info (Status: ${response.status})`);
  }
  return response.json();
}

/**
 * Retrieves preloaded sample sign presets for 1-click test evaluations.
 * @returns {Promise<Array>}
 */
export async function fetchSamples() {
  const response = await fetch(`${API_BASE}/samples`);
  if (!response.ok) {
    throw new Error(`Failed to fetch sample signs (Status: ${response.status})`);
  }
  return response.json();
}

/**
 * Checks server health and model readiness.
 * @returns {Promise<boolean>}
 */
export async function checkServerHealth() {
  try {
    const response = await fetch(`${API_BASE}/health`);
    if (!response.ok) return false;
    const data = await response.json();
    return Boolean(data.model_loaded);
  } catch {
    return false;
  }
}
