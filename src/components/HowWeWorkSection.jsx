import { DEV_PROCESS } from '../data/companyData';
import './HowWeWorkSection.css';

export default function HowWeWorkSection() {
  return (
    <section className="howwework section" id="how-we-work" aria-labelledby="hww-heading">
      <div className="container">
        <div className="howwework__header">
          <span className="section-label">Our Development Process</span>
          <h2 className="section-heading" id="hww-heading">
            From Idea to Production — Seamless Execution
          </h2>
          <p className="section-desc">
            A transparent, agile software delivery lifecycle designed to ship quality solutions on time.
          </p>
        </div>

        <div className="howwework__steps">
          {DEV_PROCESS.map((step, i) => (
            <div key={step.num} className={`howwework__step fade-in fade-in-delay-${i + 1}`}>
              {i < DEV_PROCESS.length - 1 && (
                <div className="howwework__connector" aria-hidden="true" />
              )}
              <div className="howwework__step-num" aria-hidden="true">
                {step.num}
              </div>
              <div className="howwework__step-body">
                <h3 className="howwework__step-title">{step.title}</h3>
                <p className="howwework__step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
