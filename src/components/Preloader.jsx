import { useEffect, useState } from 'react';
import './Preloader.css';

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('jv_boot_done');
    } catch {
      return true;
    }
  });
  const [closing, setClosing] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;

    const start = performance.now();
    const duration = 1150; // Crisp 1.15s cinematic intro
    let raf = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setClosing(true);
        try {
          sessionStorage.setItem('jv_boot_done', '1');
        } catch {
          // Ignore storage error
        }
        setTimeout(() => setVisible(false), 550);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  const handleSkip = () => {
    setClosing(true);
    try {
      sessionStorage.setItem('jv_boot_done', '1');
    } catch {
      // Ignore storage error
    }
    setTimeout(() => setVisible(false), 350);
  };

  if (!visible) return null;

  return (
    <div
      className={`preloader${closing ? ' is-closing' : ''}`}
      role="status"
      aria-label="Loading Jnan-Vexa Technologies"
    >
      {/* Top laser cable lifting the JV badge */}
      <div className="preloader__rig">
        <div
          className="preloader__cable"
          style={{ height: `${Math.max(48, 120 - progress * 0.55)}px` }}
        />
        <div className="preloader__badge">
          <img
            src="/logo-3d-transparent.png"
            alt="Jnan-Vexa JV"
            width={1024}
            height={512}
            loading="eager"
            decoding="sync"
            className="preloader__logo"
          />
        </div>
        <div className="preloader__wordmark">
          <span className="preloader__name">JNAN-VEXA</span>
          <span className="preloader__sub">SOFTWARE DEVELOPMENT PARTNER</span>
        </div>
      </div>

      {/* Bottom HUD matching @web.love.ed preloader layout */}
      <div className="preloader__footer">
        <div className="preloader__counter">
          <span className="preloader__pct">{String(progress).padStart(3, '0')}</span>
          <span className="preloader__sym">%</span>
        </div>

        <div className="preloader__meta">
          <span className="preloader__status">INITIALIZING SOFTWARE ARCHITECTURE</span>
          <button type="button" className="preloader__skip" onClick={handleSkip}>
            Skip Intro
          </button>
        </div>

        <div className="preloader__rail">
          <div className="preloader__fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
