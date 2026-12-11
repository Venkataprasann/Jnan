import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, Cloud, Code2,
  GitBranch, Layers, ShieldCheck, Terminal
} from 'lucide-react';
import './BuildTimelapseSection.css';

const STAGES = [
  {
    day: 1,
    phase: '01 · Blueprint & Spec',
    title: 'From an empty repository to clear system specs',
    desc: 'Mapping business requirements, domain models, SAP/Oracle integration points, and cloud architecture.',
    badge: 'INIT_SPEC',
    accent: 'cyan',
  },
  {
    day: 14,
    phase: '02 · UI & System Design',
    title: 'Interactive prototypes and scalable schema',
    desc: 'High-contrast responsive UI/UX systems, API contracts, database topologies, and security guardrails.',
    badge: 'UX_ARCH',
    accent: 'purple',
  },
  {
    day: 30,
    phase: '03 · Core Engineering',
    title: 'Clean full-stack code across Web, Mobile & ERP',
    desc: 'Sprint-driven React, Node.js, Python, Flutter, .NET Core, SAP S/4HANA, Oracle, and ServiceNow builds.',
    badge: 'DEV_SPRINT',
    accent: 'cyan',
  },
  {
    day: 45,
    phase: '04 · QA & Security Audit',
    title: 'Automated test suites and zero-trust hardening',
    desc: 'Cross-device verification, load benchmarks, SAP GRC audits, and automated CI/CD quality gates.',
    badge: 'QA_PASSED',
    accent: 'teal',
  },
  {
    day: 60,
    phase: '05 · Launch & Global Scale',
    title: 'Live cloud production with 24/7 engineering support',
    desc: 'Multi-region AWS, Azure, and GCP deployment with real-time observability and ongoing feature growth.',
    badge: 'LIVE_PROD',
    accent: 'cyan',
  },
];

export default function BuildTimelapseSection() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [lockedManual, setLockedManual] = useState(false);

  useEffect(() => {
    if (lockedManual) return undefined;

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Normalize scroll progress across the viewport travel
      const raw = (vh * 0.85 - rect.top) / (rect.height + vh * 0.25);
      const p = Math.max(0, Math.min(1, raw));
      setProgress(p);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lockedManual]);

  const activeIdx = Math.min(4, Math.floor(progress * 4.99));
  const currentDay = Math.round(1 + progress * 59); // day = round(1 + p * 59)
  const portalOpen = Math.min(1, progress * 3.2); // Portal doors part early on scroll
  const activeStage = STAGES[activeIdx];

  const handleSelectStage = (idx) => {
    setLockedManual(true);
    setProgress(idx / 4);
  };

  const handleScrub = (e) => {
    setLockedManual(true);
    setProgress(parseFloat(e.target.value));
  };

  return (
    <section ref={sectionRef} className="timelapse section" aria-labelledby="timelapse-heading">
      <div className="container">
        {/* Top Portal Header */}
        <div className="timelapse__header">
          <div className="timelapse__portal-frame" aria-hidden="true">
            <span
              className="timelapse__door timelapse__door--left"
              style={{ transform: `translateX(${-portalOpen * 72}%)` }}
            />
            <span
              className="timelapse__door timelapse__door--right"
              style={{ transform: `translateX(${portalOpen * 72}%)` }}
            />
            <span className="timelapse__portal-core" />
          </div>

          <span className="section-label" style={{ color: 'var(--cyan)', justifyContent: 'center' }}>
            Interactive Build Time-Lapse
          </span>
          <h2 id="timelapse-heading" className="section-heading light">
            Watch How We Take Projects From Zero to Production
          </h2>
          <p className="section-desc light" style={{ margin: '0 auto' }}>
            Scroll or drag the timeline below — every software build evolves through structured,
            transparent milestones.
          </p>
        </div>

        {/* ── Main Same-Perspective Crossfade Cinema Stage ── */}
        <div className="timelapse__cinema">
          {/* Top HUD Overlays */}
          <div className="timelapse__hud-top">
            <div className="timelapse__hud-glass">
              <span className="timelapse__hud-pill">{activeStage.badge}</span>
              <h3>{activeStage.title}</h3>
              <p>{activeStage.desc}</p>
            </div>

            <div className="timelapse__day-box">
              <span className="timelapse__day-lbl">BUILD DAY</span>
              <span className="timelapse__day-num">
                {String(currentDay).padStart(3, '0')}
              </span>
              <span className="timelapse__day-sub">/ 060 DAYS</span>
            </div>
          </div>

          {/* Centered Same-Perspective Crossfading Architectural Canvas */}
          <div className="timelapse__viewport">
            {/* Stage 0: Blueprint Wireframe */}
            <div className={`timelapse__layer${activeIdx === 0 ? ' is-on' : ''}`}>
              <div className="tl-frame tl-frame--wire">
                <div className="tl-frame__bar">
                  <span>git init jnanvexa-project</span>
                  <GitBranch size={14} />
                </div>
                <div className="tl-wire-grid">
                  <div className="tl-wire-box tl-wire-box--wide">SYSTEM SPEC &amp; DATA MODEL</div>
                  <div className="tl-wire-box">AUTH MODULE</div>
                  <div className="tl-wire-box">API CONTRACT</div>
                  <div className="tl-wire-box">ERP / SAP LINK</div>
                </div>
              </div>
            </div>

            {/* Stage 1: Design System & Architecture */}
            <div className={`timelapse__layer${activeIdx === 1 ? ' is-on' : ''}`}>
              <div className="tl-frame tl-frame--design">
                <div className="tl-frame__bar">
                  <span>design-tokens.json · figma-sync</span>
                  <Layers size={14} />
                </div>
                <div className="tl-design-layout">
                  <div className="tl-design-sidebar">
                    <i /><i /><i /><i />
                  </div>
                  <div className="tl-design-main">
                    <div className="tl-design-hero" />
                    <div className="tl-design-cards">
                      <span /><span /><span />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 2: Core Engineering */}
            <div className={`timelapse__layer${activeIdx === 2 ? ' is-on' : ''}`}>
              <div className="tl-frame tl-frame--code">
                <div className="tl-frame__bar">
                  <span>microservices / react / sap-connector.ts</span>
                  <Code2 size={14} />
                </div>
                <div className="tl-code-body">
                  <code>
                    <span className="c-p">export async function</span>{' '}
                    <span className="c-c">deployEnterpriseCore</span>(project) &#123;
                  </code>
                  <code>
                    &nbsp;&nbsp;<span className="c-p">await</span> stack.integrate([&apos;React&apos;, &apos;.NET&apos;, &apos;SAP&apos;, &apos;Oracle&apos;]);
                  </code>
                  <code>
                    &nbsp;&nbsp;<span className="c-p">return</span> cloud.scale(&#123; region: &apos;multi&apos;, sla: &apos;99.99%&apos; &#125;);
                  </code>
                  <code>&#125;</code>
                  <div className="tl-code-pills">
                    <span>API Ready</span>
                    <span>ERP Connected</span>
                    <span>Mobile Build OK</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 3: QA & Security Hardening */}
            <div className={`timelapse__layer${activeIdx === 3 ? ' is-on' : ''}`}>
              <div className="tl-frame tl-frame--qa">
                <div className="tl-frame__bar">
                  <span>ci-pipeline · security &amp; load verification</span>
                  <ShieldCheck size={14} />
                </div>
                <div className="tl-qa-list">
                  <div className="tl-qa-row"><CheckCircle2 size={15} /> Unit &amp; E2E Test Suite — 428 / 428 Passed</div>
                  <div className="tl-qa-row"><CheckCircle2 size={15} /> OWASP &amp; SAP GRC Security Scan — 0 Critical</div>
                  <div className="tl-qa-row"><CheckCircle2 size={15} /> Stress Test — 10,000 req/s @ 14ms p95</div>
                </div>
              </div>
            </div>

            {/* Stage 4: Production Cloud Launch */}
            <div className={`timelapse__layer${activeIdx === 4 ? ' is-on' : ''}`}>
              <div className="tl-frame tl-frame--prod">
                <div className="tl-frame__bar">
                  <span>production-cluster · AWS / Azure / GCP Live</span>
                  <Cloud size={14} />
                </div>
                <div className="tl-prod-grid">
                  <div className="tl-prod-stat">
                    <strong>99.99%</strong>
                    <span>LIVE UPTIME</span>
                  </div>
                  <div className="tl-prod-stat">
                    <strong>&lt;18ms</strong>
                    <span>API LATENCY</span>
                  </div>
                  <div className="tl-prod-stat">
                    <strong>24/7</strong>
                    <span>AMS SUPPORT</span>
                  </div>
                </div>
                <div className="tl-prod-pulse">
                  <Terminal size={14} />
                  <span>Production live · Continuous monitoring &amp; scaling active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Scrubber & Phase Selector */}
          <div className="timelapse__controls">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={progress}
              onChange={handleScrub}
              className="timelapse__slider"
              aria-label="Scrub build progression day 1 to day 60"
            />

            <div className="timelapse__tabs" role="tablist" aria-label="Build stages">
              {STAGES.map((st, idx) => (
                <button
                  key={st.phase}
                  type="button"
                  role="tab"
                  aria-selected={activeIdx === idx}
                  className={`timelapse__tab${activeIdx === idx ? ' is-active' : ''}`}
                  onClick={() => handleSelectStage(idx)}
                >
                  {st.phase}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="timelapse__cta-row">
          <Link to="/contact" className="btn btn-primary">
            Start Your Build Today
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
