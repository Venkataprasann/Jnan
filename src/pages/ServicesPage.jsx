import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2, ArrowRight, MessageCircle,
  ChevronDown, ChevronUp, ShieldCheck,
  Clock, Code2, Layers, Sparkles
} from 'lucide-react';
import CTASection from '../components/CTASection';
import HowWeWorkSection from '../components/HowWeWorkSection';
import TechStackSection from '../components/TechStackSection';
import { SERVICES_LIST, WHY_CHOOSE_US, WHATSAPP_NUMBER } from '../data/companyData';
import { useFadeIn } from '../hooks/useFadeIn';
import './PageStyles.css';
import './ITServicesPage.css';

const FILTER_TABS = [
  { key: 'all', label: 'All Services (8)' },
  { key: 'web-mobile', label: 'Web & Mobile Apps' },
  { key: 'enterprise', label: 'SAP · Oracle · ERP · ServiceNow' },
  { key: 'cloud-dotnet', label: '.NET Solutions' },
  { key: 'bpo-cloud', label: 'Cloud · AI · BPO' },
];

function DetailedServiceCard({ service }) {
  const [expanded, setExpanded] = useState(false);
  const {
    id, icon: Icon, accent, badge, title, subtitle,
    overview, techStack, bullets, deliverables, timeline,
  } = service;

  const waMessage = encodeURIComponent(
    `Hello Jnan-Vexa Technologies!\n\nI would like to discuss a project under:\nService: ${title}\n\nPlease share your availability and next steps.`
  );

  return (
    <article id={id} className={`its-card its-card--${accent}`}>
      <div className="its-card__header">
        <div className="its-card__header-left">
          <div className={`its-card__icon its-card__icon--${accent}`}>
            <Icon size={26} strokeWidth={1.75} />
          </div>
          <div>
            <div className="its-card__title-row">
              <h2 className="its-card__title">{title}</h2>
              <span className={`its-card__badge its-card__badge--${accent}`}>{badge}</span>
            </div>
            <p className="its-card__subtitle">{subtitle}</p>
          </div>
        </div>
      </div>

      {/* Engagement Meta */}
      <div className="its-card__meta">
        <div className="its-meta-item">
          <Clock size={15} strokeWidth={2} />
          <span><strong>Engagement:</strong> {timeline}</span>
        </div>
        <div className="its-meta-item">
          <Sparkles size={15} strokeWidth={2} />
          <span><strong>Availability:</strong> Open for New Projects</span>
        </div>
      </div>

      <p className="its-card__overview">{overview}</p>

      {/* Core Offerings (Poster Bullets) */}
      <div className="its-tech" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: '0.55rem' }}>
        <span className="its-tech__label">
          <Layers size={14} strokeWidth={2} /> Key Offerings:
        </span>
        <div className="its-features__grid" style={{ width: '100%' }}>
          {bullets.map((b) => (
            <div key={b} className="its-feature-item">
              <CheckCircle2 size={14} strokeWidth={2.5} />
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="its-tech">
        <span className="its-tech__label">
          <Code2 size={14} strokeWidth={2} /> Technologies:
        </span>
        <div className="its-tech__tags">
          {techStack.map((t) => (
            <span key={t} className={`its-tech__tag its-tech__tag--${accent}`}>{t}</span>
          ))}
        </div>
      </div>

      {/* Toggle Full Scope */}
      <button
        type="button"
        className={`its-toggle its-toggle--${accent}`}
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <ShieldCheck size={16} strokeWidth={2} />
        {expanded ? 'Hide Deliverables' : 'View Full Deliverables'}
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {expanded && (
        <div className="its-expanded">
          <div className="its-deliverables">
            <h3 className="its-deliverables__heading">What We Deliver</h3>
            <div className="its-deliverables__list">
              {deliverables.map((d) => (
                <span key={d} className={`its-deliverable its-deliverable--${accent}`}>
                  <CheckCircle2 size={13} strokeWidth={2.5} />
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="its-card__actions">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn its-btn-whatsapp"
        >
          <MessageCircle size={18} />
          Discuss Project on WhatsApp
        </a>
        <Link to="/contact" className="btn btn-outline its-btn-contact">
          Request Quote
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  useFadeIn();
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    document.title = 'Our Services – Jnan-Vexa Technologies';
    if (window.location.hash) {
      const id = window.location.hash.split('#').pop();
      if (id && id !== '/services') {
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 250);
      }
    }
  }, []);

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.category === activeFilter);

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero__bg" aria-hidden="true">
          <div className="page-hero__shape page-hero__shape--1" />
          <div className="page-hero__shape page-hero__shape--2" />
        </div>
        <div className="container page-hero__content">
          <span className="section-label" style={{ color: 'var(--cyan)' }}>
            Software Development &amp; Enterprise Solutions
          </span>
          <h1 className="page-hero__title">Turning Ideas into Powerful Digital Solutions</h1>
          <p className="page-hero__desc">
            Open for all projects — from custom Mobile and Web apps to enterprise SAP, Oracle, ERP,
            .NET, ServiceNow, Cloud, Analytics, and BPO services.
          </p>
          <div className="its-hero-badges">
            {['Mobile & Web', 'SAP & Oracle', 'ERP Systems', '.NET & ServiceNow', 'Cloud & BPO'].map((b) => (
              <span key={b} className="its-hero-badge">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Project Discussion Bar */}
      <div className="its-quick-bar">
        <div className="container its-quick-bar__inner">
          <span>
            <MessageCircle size={18} />
            Have a software requirement or RFP ready? Let&apos;s discuss it directly on WhatsApp.
          </span>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Jnan-Vexa Technologies! I have a project requirement to discuss.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="its-quick-bar__btn"
          >
            Start a Conversation
          </a>
        </div>
      </div>

      {/* Detailed Service Offerings */}
      <section className="its-section section">
        <div className="container">
          <div className="its-section__header">
            <span className="section-label">Detailed Service Offerings</span>
            <h2 className="section-heading">End-to-End Engineering Capabilities</h2>
            <p className="section-desc">
              Filter by domain or expand deliverables to explore how we can power your next software
              initiative.
            </p>
          </div>

          <div className="its-filters" role="tablist" aria-label="Filter software services">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.key}
                className={`its-filter-btn${activeFilter === tab.key ? ' active' : ''}`}
                onClick={() => setActiveFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="its-cards">
            {filteredServices.map((service) => (
              <DetailedServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <TechStackSection />
      <HowWeWorkSection />

      {/* Why Choose Us */}
      <section className="section" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Why Choose Us</span>
            <h2 className="section-heading">Why Partner With Jnan-Vexa?</h2>
          </div>
          <div className="its-why-grid">
            {WHY_CHOOSE_US.map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="its-why-card fade-in">
                <div className={`its-why-icon its-why-icon--${color}`}>
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
