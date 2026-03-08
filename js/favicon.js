/* ─── PNG Favicon (iOS / Android fallback) ───────────────────── */
const size = 180;
const c    = document.createElement('canvas');
c.width = c.height = size;
const x  = c.getContext('2d');
const r  = size * 0.22;

const grad = x.createLinearGradient(0, 0, size, size);
grad.addColorStop(0, '#6366f1');
grad.addColorStop(1, '#8b5cf6');
x.fillStyle = grad;
x.beginPath();
x.moveTo(r, 0);
x.lineTo(size - r, 0);
x.quadraticCurveTo(size, 0, size, r);
x.lineTo(size, size - r);
x.quadraticCurveTo(size, size, size - r, size);
x.lineTo(r, size);
x.quadraticCurveTo(0, size, 0, size - r);
x.lineTo(0, r);
x.quadraticCurveTo(0, 0, r, 0);
x.closePath();
x.fill();

x.fillStyle    = '#ffffff';
x.font         = `700 ${size * 0.55}px Inter, Arial, sans-serif`;
x.textAlign    = 'center';
x.textBaseline = 'middle';
x.fillText('N', size / 2, size / 2 + size * 0.04);

const dataUrl = c.toDataURL('image/png');
document.getElementById('pngFavicon').href     = dataUrl;
document.getElementById('appleTouchIcon').href = dataUrl;
