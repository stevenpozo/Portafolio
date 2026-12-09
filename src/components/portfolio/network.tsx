import { useEffect, useRef } from 'react';
import { useMotionPreference } from './use-motion-preference';

export function Network() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useMotionPreference();
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let frame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const colors = getComputedStyle(document.documentElement);
    const dotColor = colors.getPropertyValue('--network-dot').trim();
    const lineColor = colors.getPropertyValue('--network-line').trim();
    const points = Array.from({ length: width < 768 ? 28 : 65 }, () => ({ x: Math.random(), y: Math.random(), phase: Math.random() * Math.PI * 2 }));
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const positions = points.map(p => ({ x: p.x * width + Math.sin(time * 0.00012 + p.phase) * 18, y: p.y * height + Math.cos(time * 0.0001 + p.phase) * 18 }));
      for (let i = 0; i < positions.length; i++) {
        const point = positions[i];
        if (!point) continue;
        ctx.fillStyle = dotColor;
        ctx.beginPath(); ctx.arc(point.x, point.y, 1.5, 0, Math.PI * 2); ctx.fill();
        for (const other of positions.slice(i + 1)) {
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance < 180) {
            ctx.globalAlpha = (1 - distance / 180) * 0.5;
            ctx.strokeStyle = lineColor;
            ctx.beginPath(); ctx.moveTo(point.x, point.y); ctx.lineTo(other.x, other.y); ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
      if (!reduced) frame = requestAnimationFrame(render);
    };
    resize(); render(0);
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
  }, [reduced]);
  return <canvas ref={canvasRef} className="network-background" aria-hidden="true" />;
}
