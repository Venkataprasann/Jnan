import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, HERO_PILLARS } from '../data/companyData';
import HeroScene3D from './HeroScene3D';
import HeroWebGLCanvas from './HeroWebGLCanvas';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero" aria-label="Hero">
      {/* ── Background Layer (Real-Time Three.js WebGL 3D Architecture + Ambient Lighting) ── */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__bg-base" />
        <HeroWebGLCanvas />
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

      {/* ── Mobile Top 3D Stage ── */}
      <div className="hero__mobile-visual">
        <HeroScene3D variant="mobile" />
      </div>

      {/* ── Main Hero Container ── */}
      <div className="container hero__container">
        {/* Left — Text Content */}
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

        {/* Right / Tablet Top — Cinematic 3D Pendulum & Tech Stage */}
        <div className="hero__visual">
          <HeroScene3D variant="desktop" />
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,40 C360,80 720,0 1440,40 L1440,80 L0,80 Z" fill="#F5F8FC" />
        </svg>
      </div>
    </section>
  );
}
