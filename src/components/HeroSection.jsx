import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, HERO_PILLARS } from '../data/companyData';
import './HeroSection.css';

const DESKTOP_CHIPS = [
  { label: 'Mobile & Web Apps', color: 'cyan', pos: 1 },
  { label: 'SAP S/4HANA', color: 'teal', pos: 2 },
  { label: 'Oracle & ERP', color: 'purple', pos: 3 },
  { label: '.NET & Java', color: 'cyan', pos: 4 },
  { label: 'ServiceNow', color: 'teal', pos: 5 },
  { label: 'Cloud & AI', color: 'purple', pos: 6 },
];

export default function HeroSection() {
  return (
    <section className="hero" aria-label="Hero">
      {/* ── Background Layer ── */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__bg-base" />
        <svg className="hero__bg-grid" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <pattern id="heroGrid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(0,207,255,0.05)" strokeWidth="1" />
            </pattern>
            <pattern id="heroDots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="rgba(0,207,255,0.14)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
          <rect width="100%" height="100%" fill="url(#heroDots)" />
        </svg>
        <div className="hero__blob hero__blob--cyan" />
        <div className="hero__blob hero__blob--purple" />
        <div className="hero__blob hero__blob--teal" />
        <div className="hero__accent-line hero__accent-line--1" />
        <div className="hero__accent-line hero__accent-line--2" />
      </div>

      {/* ── Main Hero Container ── */}
      <div className="container hero__container">
        {/* Text Content */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            Software Development · Open for All Projects
          </div>

          <h1 className="hero__headline">
            {COMPANY_INFO.heroHeadlineTop}
            <br />
            <span className="hero__headline-accent">{COMPANY_INFO.heroHeadlineAccent}</span>
          </h1>

          <p className="hero__subheadline">{COMPANY_INFO.heroSubheadline}</p>

          <p className="hero__desc">{COMPANY_INFO.heroDesc}</p>

          <div className="hero__actions">
            <Link to="/services" className="btn hero__btn-primary">
              Explore Our Services
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn hero__btn-secondary">
              Start a Project
            </Link>
          </div>

          <div className="hero__highlights">
            {HERO_PILLARS.map(({ icon: Icon, text }) => (
              <div key={text} className="hero__highlight">
                <span className="hero__highlight-icon" aria-hidden="true">
                  <Icon size={14} strokeWidth={2.5} />
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right / Top — 3D Logo Stage (Desktop & Tablet) ── */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__stage">
            <div className="hero__stage-aura hero__stage-aura--cyan" />
            <div className="hero__stage-aura hero__stage-aura--purple" />

            <div className="hero__stage-ring hero__stage-ring--1" />
            <div className="hero__stage-ring hero__stage-ring--2" />
            <div className="hero__stage-ring hero__stage-ring--3" />

            {/* Flex-centered 3D logo wrapper — never shifts position */}
            <div className="hero__logo-platform">
              <img
                src="/logo-3d-transparent.png"
                alt="Jnan-Vexa Technologies JV Logo"
                width={1024}
                height={512}
                loading="eager"
                decoding="sync"
                className="hero__logo-3d-img"
              />
              <div className="hero__logo-ground" />
            </div>

            {DESKTOP_CHIPS.map(({ label, color, pos }) => (
              <span
                key={label}
                className={`hero__chip hero__chip--${pos} hero__chip--${color}`}
              >
                {label}
              </span>
            ))}

            <div className="hero__stage-tagline">
              <span>Build</span>
              <span className="hero__stage-tagline-sep">|</span>
              <span>Innovate</span>
              <span className="hero__stage-tagline-sep">|</span>
              <span>Scale</span>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          MOBILE HERO — Strictly Centered 3D Logo
          ══════════════════════════════════════ */}
      <div className="hero__mobile-visual" aria-hidden="true">
        <div className="hero__m-stage">
          {/* Atmospheric halos */}
          <div className="hero__m-halo hero__m-halo--outer" />
          <div className="hero__m-halo hero__m-halo--mid" />
          <div className="hero__m-halo hero__m-halo--inner" />

          {/* Pulsing scan rings */}
          <div className="hero__m-ring hero__m-ring--1" />
          <div className="hero__m-ring hero__m-ring--2" />
          <div className="hero__m-ring hero__m-ring--3" />

          {/* Rock-solid flex-centered 3D logo */}
          <div className="hero__m-platform">
            <img
              src="/logo-3d-transparent.png"
              alt="Jnan-Vexa Technologies"
              width={1024}
              height={512}
              loading="eager"
              decoding="sync"
              className="hero__m-logo-img"
            />
            <div className="hero__m-ground" />
          </div>

          {/* Floating chips */}
          <span className="hero__m-chip hero__m-chip--1">Web & Mobile</span>
          <span className="hero__m-chip hero__m-chip--2">SAP & Oracle</span>
          <span className="hero__m-chip hero__m-chip--3">.NET & Cloud</span>
          <span className="hero__m-chip hero__m-chip--4">ServiceNow</span>

          {/* Tagline */}
          <div className="hero__m-tagline">
            <span>Build</span>
            <span className="hero__m-tagline-sep">|</span>
            <span>Innovate</span>
            <span className="hero__m-tagline-sep">|</span>
            <span>Scale</span>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,40 C360,80 720,0 1440,40 L1440,80 L0,80 Z" fill="#F5F8FC" />
        </svg>
      </div>
    </section>
  );
}
