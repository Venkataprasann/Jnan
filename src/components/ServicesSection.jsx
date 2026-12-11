import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SERVICES_LIST } from '../data/companyData';
import { handleTiltMove, handleTiltLeave } from '../utils/cardTilt';
import './ServicesSection.css';

export default function ServicesSection() {
  return (
    <section className="services section" id="services" aria-labelledby="services-heading">
      <div className="container">
        {/* Header */}
        <div className="services__header">
          <span className="section-label">Our Services</span>
          <h2 className="section-heading" id="services-heading">
            Turning Ideas into Powerful Digital Solutions
          </h2>
          <p className="section-desc">
            From custom mobile and web platforms to enterprise SAP, Oracle, ERP, .NET, ServiceNow,
            Cloud, and BPO operations — we are open for all projects and built to deliver at any scale.
          </p>
          <div className="services__open-pill">
            <Sparkles size={14} strokeWidth={2.2} />
            <span>Open for All Projects · Startups, SMBs &amp; Enterprises</span>
          </div>
        </div>

        {/* 8 Core Software & Enterprise Domains Grid */}
        <div className="services__grid">
          {SERVICES_LIST.map((service, index) => {
            const { id, icon: Icon, accent, title, subtitle, bullets } = service;
            return (
              <article
                key={id}
                id={id}
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
                className={`services__card services__card--${accent} fade-in`}
                style={{ transitionDelay: `${(index % 4) * 0.08}s` }}
              >
                <div className="services__card-top">
                  <div className={`services__item-icon services__item-icon--${accent}`}>
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <span className={`services__card-num services__card-num--${accent}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="services__card-title">{title}</h3>
                <p className="services__card-sub">{subtitle}</p>

                <ul className="services__bullets">
                  {bullets.map((item) => (
                    <li key={item} className="services__bullet">
                      <CheckCircle2 size={14} strokeWidth={2.4} className={`services__bullet-icon services__bullet-icon--${accent}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="services__card-footer">
                  <Link to={`/services#${id}`} className={`services__card-link services__card-link--${accent}`}>
                    View Scope
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Section Bottom CTA */}
        <div className="services__bottom-cta">
          <Link to="/services" className="btn btn-primary">
            Explore Full Service Catalog
            <ArrowRight size={17} />
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Request Project Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
