import { useEffect, useRef, useState } from 'react';
import { Code2, Cloud, Cpu, Smartphone, ShieldCheck } from 'lucide-react';
import './HeroScene3D.css';

export default function HeroScene3D({ variant = 'desktop' }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [kickSwing, setKickSwing] = useState(false);

  // Subtle 60fps floating particle field inside the 3D stage
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: variant === 'mobile' ? 18 : 30 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: (i % 3) * 0.65 + 1.1,
      vx: (Math.random() - 0.5) * 0.0005,
      vy: (Math.random() - 0.5) * 0.0005 - 0.00025,
      color: i % 3 === 0 ? '0, 207, 255' : i % 3 === 1 ? '117, 71, 232' : '8, 185, 157',
      alpha: Math.random() * 0.45 + 0.25,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      if (width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!prefersReduced) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = 1;
            if (p.x > 1) p.x = 0;
            if (p.y < 0) p.y = 1;
            if (p.y > 1) p.y = 0;
          }

          const px = p.x * width;
          const py = p.y * height;

          // Subtle connecting lines between nearby nodes
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const qx = q.x * width;
            const qy = q.y * height;
            const dist = Math.hypot(px - qx, py - qy);
            if (dist < (variant === 'mobile' ? 75 : 105)) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(0, 207, 255, ${(1 - dist / 110) * 0.14})`;
              ctx.lineWidth = 0.8;
              ctx.moveTo(px, py);
              ctx.lineTo(qx, qy);
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [variant]);

  // Smooth zero-rerender CSS variable 3D tilt parallax on mouse move
  const handleMouseMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--mx', nx.toFixed(3));
    el.style.setProperty('--my', ny.toFixed(3));
  };

  const handleMouseLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  };

  const triggerPendulum = () => {
    setKickSwing(false);
    requestAnimationFrame(() => setKickSwing(true));
  };

  return (
    <div
      ref={stageRef}
      className={`scene3d scene3d--${variant}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
    >
      {/* Neural particle mesh canvas */}
      <canvas ref={canvasRef} className="scene3d__canvas" />

      {/* Top volumetric stage spotlight */}
      <div className="scene3d__spotlight" />
      <div className="scene3d__aura scene3d__aura--cyan" />
      <div className="scene3d__aura scene3d__aura--purple" />

      {/* Perspective floor grid */}
      <div className="scene3d__floor-grid" />

      {/* Massive layered split typography behind pendulum (Reel 2 signature style) */}
      <div className="scene3d__backdrop-type">
        <span className="scene3d__type-line scene3d__type-line--solid">BUILD</span>
        <span className="scene3d__type-line scene3d__type-line--outline">INNOVATE</span>
        <span className="scene3d__type-line scene3d__type-line--glow">SCALE.</span>
      </div>

      {/* Left-Upper 3D Rotating Glassmorphic Tech Cube (Extra 3D Tech Object) */}
      <div className="scene3d__cube-orbit">
        <div className="scene3d__cube">
          <div className="scene3d__cube-face scene3d__cube-face--front">&lt;/&gt;</div>
          <div className="scene3d__cube-face scene3d__cube-face--back">AI</div>
          <div className="scene3d__cube-face scene3d__cube-face--right">{'{ }'}</div>
          <div className="scene3d__cube-face scene3d__cube-face--left">API</div>
          <div className="scene3d__cube-face scene3d__cube-face--top">DB</div>
          <div className="scene3d__cube-face scene3d__cube-face--bottom">01</div>
        </div>
      </div>

      {/* Right-Upper 3D Holographic Code Terminal Card (Extra 3D Tech Object) */}
      <div className="scene3d__holo-card scene3d__holo-card--code">
        <div className="scene3d__holo-top">
          <span className="scene3d__dot scene3d__dot--cyan" />
          <span className="scene3d__dot scene3d__dot--purple" />
          <span className="scene3d__dot scene3d__dot--teal" />
          <Code2 size={12} className="scene3d__holo-ico" />
        </div>
        <div className="scene3d__code-lines">
          <span style={{ width: '78%' }} className="c-cyan" />
          <span style={{ width: '54%' }} className="c-purple" />
          <span style={{ width: '88%' }} className="c-white" />
          <span style={{ width: '64%' }} className="c-teal" />
        </div>
      </div>

      {/* Left-Lower 3D Isometric Cloud & Enterprise Stack (Extra 3D Tech Object) */}
      <div className="scene3d__iso-stack">
        <div className="scene3d__iso-plate scene3d__iso-plate--1">
          <Cloud size={15} />
        </div>
        <div className="scene3d__iso-plate scene3d__iso-plate--2">
          <Cpu size={15} />
        </div>
        <div className="scene3d__iso-plate scene3d__iso-plate--3">
          <ShieldCheck size={15} />
        </div>
      </div>

      {/* Right-Lower 3D Floating Mobile App Glass Card */}
      <div className="scene3d__holo-card scene3d__holo-card--mobile">
        <div className="scene3d__mobile-hdr">
          <Smartphone size={13} />
          <span>99.9% Uptime</span>
        </div>
        <div className="scene3d__bars">
          <i style={{ height: '42%' }} />
          <i style={{ height: '72%' }} />
          <i style={{ height: '58%' }} />
          <i style={{ height: '92%' }} />
          <i style={{ height: '80%' }} />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          CENTERPIECE: 3D Suspended JV Pendulum Emblem
          (Deterministic top-center pivot, never drops)
          ══════════════════════════════════════════════════ */}
      <div className="scene3d__pendulum-anchor">
        <div className="scene3d__pivot-node" />
        <div
          className={`scene3d__pendulum-arm${kickSwing ? ' is-kicked' : ''}`}
          onClick={triggerPendulum}
          onAnimationEnd={() => setKickSwing(false)}
          title="Interactive 3D Emblem"
        >
          <div className="scene3d__cord" />
          <div className="scene3d__clasp" />

          {/* 3D Beveled Obsidian-Glass Medallion housing the JV Logo */}
          <div className="scene3d__pendant">
            <div className="scene3d__pendant-rim" />
            <div className="scene3d__pendant-sheen" />
            <div className="scene3d__pendant-inner">
              <img
                src="/logo-3d-transparent.png"
                alt="Jnan-Vexa Technologies 3D JV Logo"
                width={1024}
                height={512}
                loading="eager"
                decoding="sync"
                className="scene3d__jv-logo"
              />
            </div>
            <div className="scene3d__pendant-glow" />
          </div>
        </div>
      </div>

      {/* Floating Glass Service Pills */}
      <span className="scene3d__chip scene3d__chip--1 scene3d__chip--cyan">Web &amp; Mobile</span>
      <span className="scene3d__chip scene3d__chip--2 scene3d__chip--teal">SAP &amp; Oracle</span>
      <span className="scene3d__chip scene3d__chip--3 scene3d__chip--purple">.NET &amp; ServiceNow</span>
      <span className="scene3d__chip scene3d__chip--4 scene3d__chip--cyan">Cloud &amp; AI</span>

      {/* Bottom micro-caption anchored cleanly like Reel 2 */}
      <div className="scene3d__caption">
        <span>Build</span>
        <span className="scene3d__caption-dot">·</span>
        <span>Innovate</span>
        <span className="scene3d__caption-dot">·</span>
        <span>Scale</span>
        <span className="scene3d__caption-sep">|</span>
        <span className="scene3d__caption-open">Open for All Projects</span>
      </div>
    </div>
  );
}
