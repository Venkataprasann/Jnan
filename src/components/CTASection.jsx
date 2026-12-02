import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CTASection.css';

export default function CTASection() {
  return (
    <section className="cta-section" aria-labelledby="cta-heading">
      <div className="cta-section__bg" aria-hidden="true">
        <div className="cta-section__shape cta-section__shape--1" />
        <div className="cta-section__shape cta-section__shape--2" />
      </div>
      <div className="container">
        <div className="cta-section__content">
          <span className="cta-section__label">Let&apos;s Build Together</span>
          <h2 className="cta-section__heading" id="cta-heading">
            Partner with Jnan-Vexa Technologies for Your Next Project.
          </h2>
          <p className="cta-section__desc">
            Available and open for projects across Mobile &amp; Web Apps, SAP, Oracle, ERP, .NET,
            ServiceNow, Cloud, Analytics, and BPO — let&apos;s turn your vision into reality.
          </p>
          <div className="cta-section__actions">
            <Link to="/contact" className="btn btn-primary cta-section__btn-primary">
              Contact Us
              <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="btn btn-ghost">
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
