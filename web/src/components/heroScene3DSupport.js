/**
 * Decides whether the WebGL hero scene is worth loading AT ALL.
 *
 * Skips phones, tablets with coarse touch pointers, narrow viewports,
 * reduced-motion users, and Data Saver connections so mobile devices
 * never download three.js for background decoration.
 */
export function canRun3D() {
  if (typeof window === 'undefined') return false;

  if (window.innerWidth < 960) return false;
  if (window.matchMedia?.('(pointer: coarse)')?.matches) return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false;
  if (navigator.connection?.saveData) return false;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
