import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Server, ShieldCheck, Cpu } from 'lucide-react';
import * as THREE from 'three';
import './SplitShowcaseSection.css';

const PIPELINE_STAGES = [
  { label: '01 · Discovery', code: 'SPEC // v1.0', throughput: 'REQ_SYNC' },
  { label: '02 · Architecture', code: 'MESH // v2.4', throughput: 'CLOUD_READY' },
  { label: '03 · Engineering', code: 'CI/CD // v3.8', throughput: '99.9% PASS' },
  { label: '04 · Global Scale', code: 'PROD // v4.2', throughput: '<18ms SLA' },
];

const MARQUEE_ITEMS = [
  'MOBILE APPS',
  'WEB PLATFORMS',
  'SAP S/4HANA',
  'ORACLE CLOUD',
  'ERP SYSTEMS',
  '.NET CORE',
  'SERVICENOW',
  'CLOUD & AI',
  'BPO SERVICES',
];

export default function SplitShowcaseSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const progressRef = useRef(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [manualOffset, setManualOffset] = useState(null);

  // Real Three.js 3D Moving Server Cluster riding along the top architectural rail
  useEffect(() => {
    const wrap = canvasWrapRef.current;
    if (!wrap) return undefined;

    let renderer;
    let animId = 0;
    const disposables = [];

    try {
      const scene = new THREE.Scene();
      const w = wrap.clientWidth || 800;
      const h = wrap.clientHeight || 240;
      const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
      camera.position.set(0, 1.4, 7.6);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      renderer.setClearColor(0x000000, 0);
      wrap.appendChild(renderer.domElement);

      const amb = new THREE.AmbientLight(0xffffff, 1.15);
      const dir = new THREE.DirectionalLight(0x00cfff, 2.2);
      dir.position.set(4, 6, 5);
      const rim = new THREE.DirectionalLight(0x7547e8, 1.8);
      rim.position.set(-5, 2, -4);
      scene.add(amb, dir, rim);

      // Architectural Horizon Rail
      const railGeo = new THREE.BoxGeometry(16, 0.04, 0.12);
      const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5, roughness: 0.4 });
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.y = -1.05;
      scene.add(rail);
      disposables.push(railGeo, railMat);

      // 3D Software Carrier Rig (sleek obsidian + cyan + purple chassis)
      const carrier = new THREE.Group();
      scene.add(carrier);

      const baseGeo = new THREE.BoxGeometry(2.6, 0.38, 1.15);
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x071b49, metalness: 0.7, roughness: 0.25 });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = -0.65;
      carrier.add(base);
      disposables.push(baseGeo, baseMat);

      // Three glowing server blades on carrier
      const bladeColors = [0x00cfff, 0x7547e8, 0x08b99d];
      const blades = bladeColors.map((col, idx) => {
        const bGeo = new THREE.BoxGeometry(0.68, 0.95, 0.85);
        const bMat = new THREE.MeshStandardMaterial({
          color: 0x0b1e4d,
          metalness: 0.65,
          roughness: 0.2,
        });
        const mesh = new THREE.Mesh(bGeo, bMat);
        mesh.position.set((idx - 1) * 0.78, 0.05, 0);

        const edgeGeo = new THREE.EdgesGeometry(bGeo);
        const edgeMat = new THREE.LineBasicMaterial({ color: col });
        mesh.add(new THREE.LineSegments(edgeGeo, edgeMat));
        carrier.add(mesh);

        disposables.push(bGeo, bMat, edgeGeo, edgeMat);
        return mesh;
      });

      // Gyro data halo above carrier
      const haloGeo = new THREE.TorusGeometry(0.75, 0.025, 10, 48);
      const haloMat = new THREE.MeshBasicMaterial({ color: 0x00cfff, transparent: true, opacity: 0.75 });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.y = 0.82;
      halo.rotation.x = Math.PI * 0.42;
      carrier.add(halo);
      disposables.push(haloGeo, haloMat);

      const onResize = () => {
        if (!wrap || !renderer) return;
        const nw = wrap.clientWidth || 800;
        const nh = wrap.clientHeight || 240;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();
        const p = progressRef.current;

        const targetX = (p - 0.5) * 4.4;
        carrier.position.x += (targetX - carrier.position.x) * 0.08;
        carrier.rotation.y = Math.sin(t * 0.7) * 0.14 + (p - 0.5) * 0.35;
        halo.rotation.z = t * 1.1;

        blades.forEach((b, idx) => {
          b.position.y = 0.05 + Math.sin(t * 2.2 + idx * 0.9) * 0.08;
        });

        renderer.render(scene, camera);
        animId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        if (animId) cancelAnimationFrame(animId);
        window.removeEventListener('resize', onResize);
        disposables.forEach((d) => d?.dispose?.());
        if (renderer?.domElement?.parentNode === wrap) wrap.removeChild(renderer.domElement);
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  // Scroll-coupled dual-axis progress observer
  useEffect(() => {
    const onScroll = () => {
      if (manualOffset !== null) return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh + rect.height);
      const p = Math.max(0, Math.min(1, raw));
      progressRef.current = p;

      const idx = Math.min(3, Math.floor(p * 4));
      setStageIdx(idx);

      if (trackRef.current && window.innerWidth > 768) {
        const shift = -(p * 28); // Smooth horizontal glide (-28%)
        trackRef.current.style.transform = `translate3d(${shift}%, 0, 0)`;
      } else if (trackRef.current) {
        trackRef.current.style.transform = 'none';
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [manualOffset]);

  const selectStage = (idx) => {
    const p = idx / 3;
    setManualOffset(p);
    progressRef.current = p;
    setStageIdx(idx);
    if (trackRef.current && window.innerWidth > 768) {
      trackRef.current.style.transform = `translate3d(${-(p * 28)}%, 0, 0)`;
    }
  };

  const currentStage = PIPELINE_STAGES[stageIdx];

  return (
    <section ref={sectionRef} className="split-showcase" aria-labelledby="split-heading">
      {/* ── TOP HALF: Bright Fog Studio Stage + Moving 3D Three.js Rig ── */}
      <div className="split-showcase__top">
        <div className="container split-showcase__top-inner">
          <div className="split-showcase__top-copy">
            <span className="split-showcase__eyebrow">
              SYSTEM DELIVERY PIPELINE · {currentStage.code}
            </span>
            <h2 id="split-heading" className="split-showcase__headline">
              We engineer, integrate, and scale the software systems modern businesses run on.
            </h2>
          </div>

          <div className="split-showcase__controls">
            <div className="split-showcase__pills" role="tablist" aria-label="Pipeline stages">
              {PIPELINE_STAGES.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  role="tab"
                  aria-selected={stageIdx === i}
                  className={`split-showcase__pill${stageIdx === i ? ' is-active' : ''}`}
                  onClick={() => selectStage(i)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="split-showcase__telemetry">
              <span className="split-showcase__dot" />
              <span>{currentStage.throughput}</span>
            </div>
          </div>
        </div>

        {/* Interactive Three.js 3D Module Carrier Canvas */}
        <div ref={canvasWrapRef} className="split-showcase__canvas" aria-hidden="true" />
      </div>

      {/* ── Kinetic Marquee Seam Divider ── */}
      <div className="split-showcase__marquee" aria-hidden="true">
        <div className="split-showcase__marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="split-showcase__marquee-item">
              {item}
              <i className="split-showcase__marquee-node" />
            </span>
          ))}
        </div>
      </div>

      {/* ── BOTTOM HALF: Dark Horizontal-Scrolling Engineering Track ── */}
      <div className="split-showcase__bottom">
        <div className="split-showcase__mobile-nav">
          <button
            type="button"
            className="split-showcase__nav-btn"
            aria-label="Previous stage"
            onClick={() => selectStage(Math.max(0, stageIdx - 1))}
          >
            <ChevronLeft size={16} />
          </button>
          <span>SCROLL / SWIPE TRACK</span>
          <button
            type="button"
            className="split-showcase__nav-btn"
            aria-label="Next stage"
            onClick={() => selectStage(Math.min(3, stageIdx + 1))}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div ref={trackRef} className="split-showcase__track">
          {/* Card 1: Architectural CAD Schematic */}
          <div className="track-card track-card--blueprint">
            <div className="track-card__bp-header">
              <span>ARCH // JNAN-VEXA-v4</span>
              <span>ALL PROJECTS OPEN</span>
            </div>
            <svg viewBox="0 0 260 130" className="track-card__svg" aria-hidden="true">
              <rect x="16" y="18" width="66" height="32" rx="6" fill="none" stroke="#00CFFF" strokeWidth="1.5" />
              <text x="49" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="Manrope, sans-serif" fontWeight="700">CLIENT UI</text>

              <line x1="82" y1="34" x2="104" y2="34" stroke="#00CFFF" strokeDasharray="3 3" strokeWidth="1.3" />
              <rect x="104" y="18" width="68" height="32" rx="6" fill="rgba(0,207,255,0.12)" stroke="#00CFFF" strokeWidth="1.5" />
              <text x="138" y="38" textAnchor="middle" fill="#00CFFF" fontSize="9" fontFamily="Manrope, sans-serif" fontWeight="700">API MESH</text>

              <line x1="172" y1="34" x2="192" y2="34" stroke="#7547E8" strokeDasharray="3 3" strokeWidth="1.3" />
              <rect x="192" y="18" width="54" height="32" rx="6" fill="rgba(117,71,232,0.16)" stroke="#7547E8" strokeWidth="1.5" />
              <text x="219" y="38" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="Manrope, sans-serif" fontWeight="700">CLOUD</text>

              <line x1="138" y1="50" x2="138" y2="74" stroke="#08B99D" strokeWidth="1.3" />
              <rect x="44" y="74" width="188" height="36" rx="7" fill="rgba(8,185,157,0.10)" stroke="#08B99D" strokeWidth="1.4" />
              <text x="138" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="Manrope, sans-serif" fontWeight="700">SAP · ORACLE · ERP · .NET · SERVICENOW</text>
            </svg>
            <p className="track-card__bp-note">Modular blueprints engineered for enterprise reliability.</p>
          </div>

          {/* Card 2: Ice-White Architectural Contrast Card */}
          <div className="track-card track-card--white">
            <div className="track-card__badge-dark">
              <Cpu size={16} />
              <span>01 // PRODUCT ENGINEERING</span>
            </div>
            <h3>Mobile &amp; Web Apps</h3>
            <p>MERN Stack, Python (Django/Flask), Flutter &amp; React Native built for speed and scale.</p>
            <Link to="/services#mobile-apps" className="track-card__link-dark">
              Inspect Scope <ArrowRight size={14} />
            </Link>
          </div>

          {/* Card 3: Electric Cyan Contrast Card */}
          <div className="track-card track-card--cyan">
            <div className="track-card__badge-light">
              <Server size={16} />
              <span>02 // ENTERPRISE CORE</span>
            </div>
            <h3>SAP, Oracle &amp; ERP</h3>
            <p>SAP S/4HANA &amp; ECC, Oracle Fusion Cloud &amp; DB, ERPNext, Odoo, and automation.</p>
            <Link to="/services#sap-solutions" className="track-card__link-light">
              Inspect Scope <ArrowRight size={14} />
            </Link>
          </div>

          {/* Card 4: Tabular KPI + Stepped Chart Card */}
          <div className="track-card track-card--metrics">
            <div className="track-card__kpis">
              <div>
                <span className="track-card__kpi-num">12+</span>
                <span className="track-card__kpi-lbl">Tech Stacks</span>
              </div>
              <div>
                <span className="track-card__kpi-num">08</span>
                <span className="track-card__kpi-lbl">Core Domains</span>
              </div>
              <div>
                <span className="track-card__kpi-num">100%</span>
                <span className="track-card__kpi-lbl">Project Open</span>
              </div>
            </div>
            <div className="track-card__chart" aria-hidden="true">
              <span style={{ height: '30%' }} />
              <span style={{ height: '48%' }} />
              <span style={{ height: '65%' }} />
              <span style={{ height: '82%' }} />
              <span style={{ height: '100%' }} className="is-accent" />
            </div>
          </div>

          {/* Card 5: White Contrast Card — .NET & ServiceNow */}
          <div className="track-card track-card--white">
            <div className="track-card__badge-dark">
              <ShieldCheck size={16} />
              <span>03 // WORKFLOW &amp; CLOUD</span>
            </div>
            <h3>.NET, ServiceNow &amp; BPO</h3>
            <p>ASP.NET Core, ITSM/ITOM automation, AWS/Azure/GCP, Cybersecurity &amp; Back-Office BPO.</p>
            <Link to="/services#dotnet-solutions" className="track-card__link-dark">
              Inspect Scope <ArrowRight size={14} />
            </Link>
          </div>

          {/* Card 6: Final Prompt CTA Card */}
          <div className="track-card track-card--cta">
            <span className="track-card__cta-tag">OPEN FOR ALL PROJECTS</span>
            <h3>Got an ambitious build in mind?</h3>
            <Link to="/contact" className="btn track-card__cta-btn">
              Start a Project <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
