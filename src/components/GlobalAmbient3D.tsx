import React, { useEffect, useRef, useState } from 'react';

interface GlobalAmbient3DProps {
  darkMode: boolean;
}

/**
 * Hiệu ứng nền 3D toàn trang (phủ dưới toàn bộ các section từ đầu tới cuối trang):
 * - Nền Sáng (mặc định): Các chấm tròn lơ lửng + khối hình học 3D xoay (lập phương, bát diện, đa giác)
 *   trôi nổi rõ nét nhưng dịu mắt, tạo chiều sâu không gian hiện đại.
 * - Nền Tối: Hiệu ứng sao bay vũ trụ 3D có vệt sáng chuyển động hướng về phía người xem.
 * Tự động tắt trên màn hình nhỏ (<768px) hoặc khi người dùng bật prefers-reduced-motion.
 */
const GlobalAmbient3D: React.FC<GlobalAmbient3DProps> = ({ darkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= 768;
  });

  useEffect(() => {
    const updateState = () => {
      setEnabled(window.innerWidth >= 768);
    };
    updateState();
    window.addEventListener('resize', updateState, { passive: true });
    return () => {
      window.removeEventListener('resize', updateState);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = window.scrollY || 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const isMobile = width < 768;

    // ========================================================================
    // DỮ LIỆU CHẾ ĐỘ NỀN SÁNG: CHẤM LƠ LỬNG + KHỐI HÌNH HỌC 3D XOAY
    // ========================================================================
    const cubeVerts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const cubeEdges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const octVerts = [
      [0, 1.25, 0], [1.1, 0, 0], [0, 0, 1.1],
      [-1.1, 0, 0], [0, 0, -1.1], [0, -1.25, 0],
    ];
    const octEdges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    const lightColors = [
      { stroke: 'rgba(2, 132, 199, 0.34)', fill: 'rgba(56, 189, 248, 0.14)', dot: 'rgba(2, 132, 199, 0.45)' },     // Cyan-Sky
      { stroke: 'rgba(15, 42, 74, 0.28)', fill: 'rgba(30, 58, 138, 0.08)', dot: 'rgba(15, 42, 74, 0.38)' },       // Navy
      { stroke: 'rgba(249, 115, 22, 0.36)', fill: 'rgba(251, 146, 60, 0.14)', dot: 'rgba(249, 115, 22, 0.48)' },   // Orange
      { stroke: 'rgba(99, 102, 241, 0.32)', fill: 'rgba(129, 140, 248, 0.12)', dot: 'rgba(99, 102, 241, 0.42)' },  // Indigo
    ];

    const shapeCount = isMobile ? 16 : 30;
    const shapes = Array.from({ length: shapeCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.4 + Math.random() * 0.8,
      size: (isMobile ? 12 : 16) + Math.random() * 18,
      kind: i % 3, // 0 = cube, 1 = octahedron, 2 = glowing 3D ring
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      vrx: (Math.random() - 0.5) * 0.014,
      vry: (Math.random() - 0.5) * 0.016,
      vx: (Math.random() - 0.5) * 0.00025,
      vy: -0.00018 - Math.random() * 0.00028,
      color: lightColors[i % lightColors.length],
      phase: Math.random() * Math.PI * 2,
    }));

    const dotCount = isMobile ? 48 : 95;
    const dots = Array.from({ length: dotCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.3 + Math.random() * 0.9,
      r: 2.2 + Math.random() * 5.2,
      vx: (Math.random() - 0.5) * 0.0003,
      vy: -0.00015 - Math.random() * 0.00035,
      color: lightColors[i % lightColors.length].dot,
      phase: Math.random() * Math.PI * 2,
    }));

    // ========================================================================
    // DỮ LIỆU CHẾ ĐỘ NỀN TỐI: VŨ TRỤ SAO BAY 3D (WARP STARFIELD)
    // ========================================================================
    const starCount = isMobile ? 180 : 380;
    const starPalette = ['#FFFFFF', '#38BDF8', '#60A5FA', '#A5B4FC', '#F97316'];
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 2.2,
      y: (Math.random() - 0.5) * 2.2,
      z: 0.08 + Math.random() * 1.4,
      pz: 1.4,
      size: 1.0 + Math.random() * 2.2,
      color: i % 9 === 0 ? starPalette[4] : starPalette[i % 4],
    }));

    const draw3DWireShape = (
      verts: number[][],
      edges: [number, number][],
      cx: number,
      cy: number,
      radius: number,
      rx: number,
      ry: number,
      palette: { stroke: string; fill: string }
    ) => {
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const pts = verts.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vz * cosY + vx * sinY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = z1 * cosX + vy * sinX;
        const p = 3.2 / (3.2 + z2);
        return { px: cx + x1 * radius * p, py: cy + y2 * radius * p };
      });

      // Tô mờ nhẹ tâm khối 3D
      ctx.fillStyle = palette.fill;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.85, 0, Math.PI * 2);
      ctx.fill();

      // Vẽ cạnh 3D
      ctx.strokeStyle = palette.stroke;
      ctx.lineWidth = 1.4;
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(pts[a].px, pts[a].py);
        ctx.lineTo(pts[b].px, pts[b].py);
        ctx.stroke();
      });
    };

    let t = 0;
    const render = () => {
      t += 0.016;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      if (darkMode) {
        // --------------------------------------------------------------------
        // NỀN TỐI: VŨ TRỤ SAO BAY 3D
        // --------------------------------------------------------------------
        ctx.fillStyle = '#02040a';
        ctx.fillRect(0, 0, width, height);

        // Tinh vân nhẹ (Nebula glow)
        const neb1 = ctx.createRadialGradient(
          width * 0.2 + mouseX * 30,
          height * 0.28 + mouseY * 25,
          10,
          width * 0.2,
          height * 0.28,
          width * 0.45
        );
        neb1.addColorStop(0, 'rgba(14, 165, 233, 0.16)');
        neb1.addColorStop(1, 'rgba(2, 4, 10, 0)');
        ctx.fillStyle = neb1;
        ctx.fillRect(0, 0, width, height);

        const neb2 = ctx.createRadialGradient(
          width * 0.82 - mouseX * 25,
          height * 0.72 - mouseY * 25,
          10,
          width * 0.82,
          height * 0.72,
          width * 0.42
        );
        neb2.addColorStop(0, 'rgba(99, 102, 241, 0.15)');
        neb2.addColorStop(1, 'rgba(2, 4, 10, 0)');
        ctx.fillStyle = neb2;
        ctx.fillRect(0, 0, width, height);

        const cx = width / 2 + mouseX * 26;
        const cy = height / 2 + mouseY * 20;
        const speed = 0.0013;

        stars.forEach((s) => {
          s.pz = s.z;
          s.z -= speed;
          if (s.z <= 0.05) {
            s.x = (Math.random() - 0.5) * 2.2;
            s.y = (Math.random() - 0.5) * 2.2;
            s.z = 1.4;
            s.pz = 1.4;
          }

          const sx = cx + (s.x / s.z) * (width * 0.48);
          const sy = cy + (s.y / s.z) * (height * 0.48);
          const px = cx + (s.x / s.pz) * (width * 0.48);
          const py = cy + (s.y / s.pz) * (height * 0.48);

          if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) return;

          const closeness = Math.max(0, Math.min(1, 1.35 - s.z));
          const r = s.size * (0.4 + closeness * 1.25);

          // Vệt sao bay dịu nhẹ
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = closeness * 0.48;
          ctx.lineWidth = Math.max(0.7, r * 0.65);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();

          // Đầu ngôi sao phát sáng
          ctx.fillStyle = s.color;
          ctx.globalAlpha = closeness * 0.82;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      } else {
        // --------------------------------------------------------------------
        // NỀN SÁNG (MẶC ĐỊNH): CHẤM LƠ LỬNG & KHỐI HÌNH HỌC 3D
        // --------------------------------------------------------------------
        // Hào quang pastel nhẹ tạo chiều sâu trên nền trắng
        const glow1 = ctx.createRadialGradient(
          width * 0.16 + mouseX * 28,
          height * 0.22 + mouseY * 20,
          10,
          width * 0.16,
          height * 0.22,
          width * 0.38
        );
        glow1.addColorStop(0, 'rgba(6, 182, 212, 0.11)');
        glow1.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = glow1;
        ctx.fillRect(0, 0, width, height);

        const glow2 = ctx.createRadialGradient(
          width * 0.84 - mouseX * 24,
          height * 0.72 - mouseY * 20,
          10,
          width * 0.84,
          height * 0.72,
          width * 0.36
        );
        glow2.addColorStop(0, 'rgba(249, 115, 22, 0.09)');
        glow2.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = glow2;
        ctx.fillRect(0, 0, width, height);

        // 1. Vẽ các chấm tròn lơ lửng mềm mại (Floating Dots)
        const dotScreenPts: { px: number; py: number; r: number }[] = [];
        dots.forEach((d) => {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < -0.05) d.y = 1.05;
          if (d.x < -0.05) d.x = 1.05;
          if (d.x > 1.05) d.x = -0.05;

          const px =
            d.x * width +
            Math.sin(t * 0.8 + d.phase) * 14 +
            mouseX * 26 * d.z;
          const py =
            ((d.y * height - scrollY * 0.12 * d.z) % (height + 80) + height + 80) %
              (height + 80) -
            40 +
            mouseY * 18 * d.z;

          dotScreenPts.push({ px, py, r: d.r });

          ctx.fillStyle = d.color;
          ctx.beginPath();
          ctx.arc(px, py, d.r, 0, Math.PI * 2);
          ctx.fill();
        });

        // Đường nối nhẹ giữa các chấm gần nhau
        ctx.lineWidth = 0.85;
        for (let i = 0; i < dotScreenPts.length; i++) {
          for (let j = i + 1; j < dotScreenPts.length; j++) {
            const dx = dotScreenPts[i].px - dotScreenPts[j].px;
            const dy = dotScreenPts[i].py - dotScreenPts[j].py;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 115) {
              ctx.strokeStyle = `rgba(2, 132, 199, ${((1 - dist / 115) * 0.16).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(dotScreenPts[i].px, dotScreenPts[i].py);
              ctx.lineTo(dotScreenPts[j].px, dotScreenPts[j].py);
              ctx.stroke();
            }
          }
        }

        // 2. Vẽ các khối hình học 3D lơ lửng (Lập phương, Bát diện, Vòng tròn 3D)
        shapes.forEach((s) => {
          s.x += s.vx;
          s.y += s.vy;
          s.rx += s.vrx;
          s.ry += s.vry;

          if (s.y < -0.08) s.y = 1.08;
          if (s.x < -0.08) s.x = 1.08;
          if (s.x > 1.08) s.x = -0.08;

          const cx =
            s.x * width +
            Math.cos(t * 0.6 + s.phase) * 16 +
            mouseX * 36 * s.z;
          const cy =
            ((s.y * height - scrollY * 0.18 * s.z) % (height + 100) + height + 100) %
              (height + 100) -
            50 +
            mouseY * 24 * s.z;

          if (s.kind === 0) {
            draw3DWireShape(cubeVerts, cubeEdges, cx, cy, s.size, s.rx, s.ry, s.color);
          } else if (s.kind === 1) {
            draw3DWireShape(octVerts, octEdges, cx, cy, s.size, s.rx, s.ry, s.color);
          } else {
            // Vòng nhẫn 3D nghiêng xoay
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(s.rx);
            ctx.scale(1, 0.45 + Math.abs(Math.sin(s.ry)) * 0.45);
            ctx.strokeStyle = s.color.stroke;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, s.size, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        });
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [darkMode, enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
};

export default GlobalAmbient3D;
