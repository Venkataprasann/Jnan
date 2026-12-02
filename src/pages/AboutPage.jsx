import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Rocket, Users, ShieldCheck, Layers3,
  ArrowRight, Code2, Cpu, RefreshCw
} from 'lucide-react';
import CTASection from '../components/CTASection';
import { COMPANY_INFO } from '../data/companyData';
import { useFadeIn } from '../hooks/useFadeIn';
import './PageStyles.css';

const CORE_VALUES = [
  {
    icon: Rocket,
    color: 'cyan',
    label: 'Innovative Solutions',
    desc: 'Engineering modern software using current cloud, AI, web, mobile, and enterprise architectures.',
  },
  {
    icon: Users,
    color: 'purple',
    label: 'Dedicated Expert Team',
    desc: 'Specialists across React, Node.js, Python, .NET, SAP, Java, ServiceNow, and Flutter.',
  },
  {
    icon: ShieldCheck,
    color: 'teal',
    label: 'On-Time Delivery',
    desc: 'Disciplined agile sprints, milestone visibility, and rigorous QA from kickoff to launch.',
  },
  {
    icon: Layers3,
    color: 'cyan',
    label: 'Scalable Architecture',
    desc: 'Production-grade systems built to handle enterprise workloads and future business growth.',
  },
];

const IDENTITY_PILLARS = [
  {
    icon: Code2,
    color: 'cyan',
    title: 'Build',
    desc: 'Clean, modular, production-ready engineering for custom software, enterprise ERPs, and web/mobile apps.',
  },
  {
    icon: Cpu,
    color: 'purple',
    title: 'Innovate',
    desc: 'Modernizing business workflows with cloud platforms, ServiceNow automation, and intelligent analytics.',
  },
  {
    icon: RefreshCw,
    color: 'teal',
    title: 'Scale',
    desc: 'Long-term maintenance, performance engineering, and BPO support that grows seamlessly with your business.',
  },
];

export default function AboutPage() {
  useFadeIn();

  useEffect(() => {
    document.title = 'About Us – Jnan-Vexa Technologies';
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
          <span className="section-label" style={{ color: 'var(--cyan)' }}>About Jnan-Vexa</span>
          <h1 className="page-hero__title">Your Trusted Software Development Partner</h1>
          <p className="page-hero__desc">
            {COMPANY_INFO.heroSubheadline} — A dedicated software engineering and enterprise IT
            services company open for all projects.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section">
        <div className="container">
          <div className="about-page__mv-grid">
            <div className="about-page__mv-card about-page__mv-card--mission fade-in">
              <span className="about-page__mv-label">Our Vision</span>
              <h2>Global Software Innovation</h2>
              <p>{COMPANY_INFO.vision}</p>
            </div>
            <div className="about-page__mv-card about-page__mv-card--vision fade-in fade-in-delay-2">
              <span className="about-page__mv-label about-page__mv-label--purple">Our Mission</span>
              <h2>Empowering Digital Businesses</h2>
              <p>{COMPANY_INFO.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="about-page__story">
            <div className="about-page__story-content fade-in">
              <span className="section-label">Who We Are</span>
              <h2 className="section-heading">
                End-to-End Software Solutions, Open for All Projects
              </h2>
              <p>
                <strong>{COMPANY_INFO.name}</strong> is a pure-play software development and
                enterprise IT partner headquartered in Bengaluru. We collaborate with startups,
                growing businesses, and global enterprises to design, build, and maintain dependable
                software systems.
              </p>
              <p style={{ marginTop: '1rem' }}>
                Our capabilities span full-stack Web and Mobile applications, enterprise SAP
                (S/4HANA, ECC, BW4/HANA, GRC), Oracle Projects (Fusion Cloud, EBS, APEX), ERP
                Systems (ERPNext, Odoo, custom ERPs), .NET Solutions, ServiceNow ITSM/ITOM
                workflows, Cloud infrastructure (AWS, Azure, GCP), Data Analytics, Cybersecurity,
                and BPO operations.
              </p>
              <p style={{ marginTop: '1rem' }}>
                From initial discovery and architecture design through deployment and ongoing
                support, we operate as an extension of your team — turning ideas into powerful
                digital solutions.
              </p>
              <Link to="/services" className="btn btn-outline" style={{ marginTop: '1.5rem' }}>
                Explore Our Services <ArrowRight size={16} />
              </Link>
            </div>

            <div className="about-page__features fade-in fade-in-delay-2">
              {IDENTITY_PILLARS.map(({ icon: Icon, color, title, desc }) => (
                <div key={title} className={`about-feature about-feature--${color}`}>
                  <div className={`about-feature__icon about-feature__icon--${color}`}>
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="about-feature__title">{title}</h3>
                    <p className="about-feature__desc">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="section">
        <div className="container">
          <div className="about-page__values-header">
            <span className="section-label">What Drives Delivery</span>
            <h2 className="section-heading">Built on Engineering Excellence</h2>
          </div>
          <div className="about-page__values-grid">
            {CORE_VALUES.map(({ icon: Icon, color, label, desc }, i) => (
              <div key={label} className={`about-value fade-in fade-in-delay-${i + 1}`}>
                <div className={`about-value__icon about-value__icon--${color}`}>
                  <Icon size={24} strokeWidth={1.75} />
                </div>
                <h3 className="about-value__title">{label}</h3>
                <p className="about-value__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="section" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="about-page__tagline fade-in">
            <h2 className="about-page__tagline-text">
              Build <span className="about-page__tagline-dot">|</span>{' '}
              Innovate <span className="about-page__tagline-dot">|</span>{' '}
              Scale
            </h2>
            <p>
              Ready to partner with Jnan-Vexa Technologies for your next project? Let&apos;s build
              together.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1rem' }}>
              <Link to="/contact" className="btn btn-primary">
                Contact Us <ArrowRight size={16} />
              </Link>
              <Link to="/technologies" className="btn btn-outline">
                View Tech Stack
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
