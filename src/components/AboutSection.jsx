import { Link } from 'react-router-dom';
import { Eye, Target, Code2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import './AboutSection.css';

const PILLARS = [
  {
    icon: Eye,
    color: 'cyan',
    title: 'Our Vision',
    desc: COMPANY_INFO.vision,
  },
  {
    icon: Target,
    color: 'purple',
    title: 'Our Mission',
    desc: COMPANY_INFO.mission,
  },
  {
    icon: Code2,
    color: 'teal',
    title: 'Open for All Projects',
    desc: 'From startup MVPs and custom web/mobile apps to enterprise SAP, Oracle, ERP, .NET, ServiceNow, and BPO engagements.',
  },
];

export default function AboutSection() {
  return (
    <section className="about section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about__layout">
          {/* Left content */}
          <div className="about__content">
            <span className="section-label">Who We Are</span>
            <h2 className="section-heading" id="about-heading">
              Your Trusted Software<br />Development Partner
            </h2>
            <p className="about__desc">
              Jnan-Vexa Technologies Private Limited is an end-to-end software development company
              built to engineer reliable, scalable digital solutions for businesses of every size.
            </p>
            <p className="about__desc about__desc--mt">
              Whether you need custom web and mobile applications, enterprise SAP, Oracle, or ERP
              systems, .NET and ServiceNow workflows, cloud modernization, or dedicated BPO support —
              our team is ready to build, innovate, and scale alongside you.
            </p>
            <Link to="/about" className="btn btn-outline about__cta">
              About Our Company
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Right Vision & Mission blocks */}
          <div className="about__features">
            {PILLARS.map(({ icon: Icon, color, title, desc }, i) => (
              <div
                key={title}
                className={`about__feature about__feature--${color} fade-in fade-in-delay-${i + 1}`}
              >
                <div className={`about__feature-icon about__feature-icon--${color}`}>
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="about__feature-title">{title}</h3>
                  <p className="about__feature-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
