import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, MessageCircle, Share2, Users, Video } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import './Footer.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Technologies', to: '/technologies' },
  { label: 'Contact Us', to: '/contact' },
];

const SERVICES = [
  { label: 'Mobile & Web Apps', to: '/services#mobile-apps' },
  { label: 'SAP, Oracle & ERP', to: '/services#sap-solutions' },
  { label: '.NET & ServiceNow', to: '/services#dotnet-solutions' },
  { label: 'Cloud, AI & BPO', to: '/services#other-domains' },
];

const SOCIAL = [
  { icon: Globe, label: 'LinkedIn', href: '#' },
  { icon: MessageCircle, label: 'X (Twitter)', href: '#' },
  { icon: Share2, label: 'Facebook', href: '#' },
  { icon: Users, label: 'Instagram', href: '#' },
  { icon: Video, label: 'YouTube', href: '#' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          {/* Brand column */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-wordmark">
                Jnan-<span className="footer__logo-accent">Vexa</span>
                <small>Technologies</small>
              </span>
            </Link>
            <p className="footer__tagline">{COMPANY_INFO.tagline}</p>
            <p className="footer__desc">
              Your trusted software development partner — delivering end-to-end Mobile, Web,
              SAP, Oracle, ERP, .NET, ServiceNow, Cloud, and BPO solutions. Open for all projects.
            </p>
            <div className="footer__social" aria-label="Social media links">
              {SOCIAL.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="footer__social-link"
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={16} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="footer__col">
            <h3 className="footer__col-heading">Quick Links</h3>
            <ul className="footer__links">
              {NAV_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="footer__link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h3 className="footer__col-heading">Our Services</h3>
            <ul className="footer__links">
              {SERVICES.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="footer__link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h3 className="footer__col-heading">Contact</h3>
            <ul className="footer__contact-list">
              <li>
                <Mail size={15} strokeWidth={1.75} />
                <span>
                  <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: 'inherit' }}>
                    {COMPANY_INFO.email}
                  </a>
                </span>
              </li>
              <li>
                <Phone size={15} strokeWidth={1.75} />
                <span>
                  <a href={COMPANY_INFO.phoneHref} style={{ color: 'inherit' }}>
                    {COMPANY_INFO.phone}
                  </a>
                </span>
              </li>
              <li>
                <MapPin size={15} strokeWidth={1.75} />
                <span>
                  2nd floor, Saroja Tower, 33, Hosur Rd,<br />Post, Adugodi, Bengaluru, Karnataka 560030
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} {COMPANY_INFO.name}. All Rights Reserved.
          </p>
          <p className="footer__legal">
            End-to-End Software Solutions · Open for All Projects
          </p>
        </div>
      </div>
    </footer>
  );
}
