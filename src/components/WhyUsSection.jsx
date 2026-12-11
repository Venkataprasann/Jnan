import { WHY_CHOOSE_US } from '../data/companyData';
import { handleTiltMove, handleTiltLeave } from '../utils/cardTilt';
import './WhyUsSection.css';

export default function WhyUsSection() {
  return (
    <section className="whyus section" id="why-us" aria-labelledby="whyus-heading">
      <div className="container">
        <div className="whyus__header">
          <span className="section-label">Why Choose Us?</span>
          <h2 className="section-heading" id="whyus-heading">
            Engineered for Reliability, Built for Partnership
          </h2>
          <p className="section-desc">
            We combine deep multi-platform expertise, agile execution, and a client-first mindset to
            turn complex requirements into dependable software.
          </p>
        </div>

        <div className="whyus__grid">
          {WHY_CHOOSE_US.map(({ icon: Icon, color, title, desc }, i) => (
            <div
              key={title}
              onMouseMove={handleTiltMove}
              onMouseLeave={handleTiltLeave}
              className={`whyus__card fade-in fade-in-delay-${i + 1}`}
            >
              <div className={`whyus__icon whyus__icon--${color}`}>
                <Icon size={24} strokeWidth={1.75} />
              </div>
              <h3 className="whyus__title">{title}</h3>
              <p className="whyus__desc">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
