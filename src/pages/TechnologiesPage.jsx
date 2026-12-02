import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, Users, Briefcase, Cloud } from 'lucide-react';
import TechStackSection from '../components/TechStackSection';
import HowWeWorkSection from '../components/HowWeWorkSection';
import CTASection from '../components/CTASection';
import { useFadeIn } from '../hooks/useFadeIn';
import './PageStyles.css';

const DOMAIN_MATRIX = [
  {
    icon: Layers,
    color: 'cyan',
    title: 'Web & Mobile Engineering',
    items: ['React & Next.js', 'Node.js & Express', 'Python (Django, Flask)', 'Flutter & React Native', 'iOS (Swift) & Android (Kotlin)', 'MERN Full-Stack Systems'],
  },
  {
    icon: Briefcase,
    color: 'purple',
    title: 'Enterprise Platforms (SAP, Oracle & ERP)',
    items: ['SAP S/4HANA & ECC', 'SAP SD · MM · FI · CO · PP · QM · PM', 'Oracle Fusion Cloud, EBS & APEX', 'Oracle Database & Analytics', 'ERPNext & Odoo', 'Custom ERP Automation'],
  },
  {
    icon: Cloud,
    color: 'teal',
    title: '.NET, Java & Cloud Infrastructure',
    items: ['ASP.NET Core & C#', 'Java Enterprise Microservices', 'ServiceNow (ITSM & ITOM)', 'Microsoft Azure & AWS', 'Google Cloud Platform (GCP)', 'Cybersecurity & Data BI'],
  },
];

const ENGAGEMENT_MODELS = [
  {
    title: 'Fixed-Scope Project Delivery',
    badge: 'Best for Defined Products',
    desc: 'Clear milestones, upfront timeline, and predictable budget for MVPs, web platforms, mobile apps, and system integrations.',
  },
  {
    title: 'Dedicated Engineering Team',
    badge: 'Best for Ongoing Scale',
    desc: 'Extend your organization with dedicated full-stack, SAP, .NET, or ServiceNow engineers aligned to your sprints.',
  },
  {
    title: 'Enterprise Support & BPO',
    badge: 'Best for Operations',
    desc: 'Long-term AMS, cloud monitoring, workflow automation, data processing, and back-office support tailored to SLAs.',
  },
];

export default function TechnologiesPage() {
  useFadeIn();

  useEffect(() => {
    document.title = 'Technologies & Engagement – Jnan-Vexa Technologies';
  }, []);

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
            Technology Ecosystem
          </span>
          <h1 className="page-hero__title">Modern Stack. Enterprise Reliability.</h1>
          <p className="page-hero__desc">
            From React, Node.js, Python, and Flutter to SAP, Oracle, .NET, Java, ServiceNow, Azure,
            and AWS — our engineers build future-proof software open for every project type.
          </p>
        </div>
      </section>

      <TechStackSection />

      {/* Technical Capability Matrix */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>
              Technical Depth
            </span>
            <h2 className="section-heading">Full-Spectrum Engineering Capabilities</h2>
          </div>

          <div className="about-page__values-grid about-page__values-grid--3">
            {DOMAIN_MATRIX.map(({ icon: Icon, color, title, items }, idx) => (
              <div key={title} className={`about-value fade-in fade-in-delay-${idx + 1}`}>
                <div className={`about-value__icon about-value__icon--${color}`}>
                  <Icon size={24} strokeWidth={1.75} />
                </div>
                <h3 className="about-value__title">{title}</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                  {items.map((it) => (
                    <li
                      key={it}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '0.84rem',
                        color: 'var(--body-text)',
                      }}
                    >
                      <CheckCircle2 size={14} style={{ color: 'var(--teal)', flexShrink: 0 }} />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open for All Projects — Engagement Models */}
      <section className="section" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>
              Flexible Collaboration
            </span>
            <h2 className="section-heading">Open for All Projects — How We Engage</h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>
              Choose the engagement structure that fits your roadmap, budget, and project scope.
            </p>
          </div>

          <div className="about-page__values-grid about-page__values-grid--3">
            {ENGAGEMENT_MODELS.map(({ title, badge, desc }, idx) => (
              <div
                key={title}
                className={`about-value fade-in fade-in-delay-${idx + 1}`}
                style={{ background: 'var(--white)' }}
              >
                <span className="about-page__mv-label" style={{ marginBottom: 0 }}>
                  <Users size={12} style={{ marginRight: '4px', verticalAlign: '-1px' }} />
                  {badge}
                </span>
                <h3 className="about-value__title" style={{ fontSize: '1.1rem' }}>{title}</h3>
                <p className="about-value__desc" style={{ flex: 1 }}>{desc}</p>
                <Link
                  to="/contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--navy)',
                    marginTop: '0.5rem',
                  }}
                >
                  Discuss This Model <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HowWeWorkSection />
      <CTASection />
    </>
  );
}
