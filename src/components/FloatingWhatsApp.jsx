import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/companyData';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  const message = encodeURIComponent(
    'Hello Jnan-Vexa Technologies! I would like to discuss a software development project.'
  );

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="floating-wa__pulse" aria-hidden="true" />
      <MessageCircle size={26} strokeWidth={2} />
      <span className="floating-wa__label">Start a Project</span>
    </a>
  );
}
