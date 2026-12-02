import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TECH_STACK } from '../data/companyData';
import './TechStackSection.css';

export default function TechStackSection() {
  return (
    <section className="techstack section" id="tech-stack" aria-labelledby="techstack-heading">
      <div className="techstack__bg" aria-hidden="true">
        <div className="techstack__glow techstack__glow--1" />
        <div className="techstack__glow techstack__glow--2" />
      </div>

      <div className="container techstack__inner">
        <div className="techstack__header">
          <span className="section-label" style={{ color: 'var(--cyan)' }}>
            Our Technology Stack
          </span>
          <h2 className="section-heading light" id="techstack-heading">
            Built with Modern, Battle-Tested Technologies
          </h2>
          <p className="section-desc light">
            We choose the right engineering stack for your project — combining speed, enterprise
            security, and cloud-native scalability.
          </p>
        </div>

        <div className="techstack__grid">
          {TECH_STACK.map(({ name, tag, color, short }, index) => (
            <div
              key={name}
              className="techstack__card fade-in"
              style={{ transitionDelay: `${(index % 6) * 0.05}s` }}
            >
              <div
                className="techstack__badge"
                style={{
                  borderColor: `${color}45`,
                  background: `${color}15`,
                  color,
                }}
                aria-hidden="true"
              >
                {short}
              </div>
              <div className="techstack__info">
                <h3 className="techstack__name">{name}</h3>
                <p className="techstack__tag">{tag}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="techstack__footer">
          <Link to="/technologies" className="btn btn-ghost">
            Explore Full Technology Capabilities
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
