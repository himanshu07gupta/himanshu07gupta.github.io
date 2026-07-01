export function initNodeGraph(canvas: HTMLCanvasElement): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;
  type P = { x: number; y: number; vx: number; vy: number };
  let pts: P[] = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    w = canvas.offsetWidth;
    h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(72, Math.max(24, Math.floor((w * h) / 16000)));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  window.addEventListener('mouseout', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  const rgb = () =>
    document.documentElement.classList.contains('light') ? '17,17,19' : '237,237,238';

  const accent = () => {
    const v = getComputedStyle(document.documentElement)
      .getPropertyValue('--color-accent-rgb')
      .trim();
    return v || '99, 102, 241';
  };

  function frame() {
    ctx!.clearRect(0, 0, w, h);
    const c = rgb();
    const ac = accent();
    for (const p of pts) {
      if (!reduce) {
        p.x += p.vx;
        p.y += p.vy;
      }
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      if (!reduce) {
        const dx = mouse.x - p.x, dy = mouse.y - p.y;
        const d = Math.hypot(dx, dy);
        if (d < 150) {
          p.x += dx * 0.0009 * ((150 - d) / 150);
          p.y += dy * 0.0009 * ((150 - d) / 150);
        }
      }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          ctx!.strokeStyle = `rgba(${c},${(1 - d / 120) * 0.12})`;
          ctx!.lineWidth = 1;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(b.x, b.y);
          ctx!.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 170) {
        ctx!.strokeStyle = `rgba(${ac},${(1 - dm / 170) * 0.45})`;
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(mouse.x, mouse.y);
        ctx!.stroke();
      }
    }
    for (const p of pts) {
      ctx!.fillStyle = `rgba(${c},0.5)`;
      ctx!.beginPath();
      ctx!.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
      ctx!.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
}
