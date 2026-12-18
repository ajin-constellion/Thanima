import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';
import { FOOTER_BG_IMAGE } from '../data/catalog';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="vastra-footer">
      <img
        src={FOOTER_BG_IMAGE}
        alt=""
        aria-hidden="true"
        className="vastra-footer-bg"
      />
      <div className="container vastra-footer-inner">
        <div className="vastra-footer-grid">
          <div className="vastra-footer-brand">
            <Link to="/" className="vastra-footer-logo">
              Thanima
            </Link>
            <p className="vastra-footer-tagline">
              Draped in Kerala Heritage — Handwoven Kasavu sarees, Kuthampully silks and Kerala mural sarees from master looms.
            </p>
          </div>

          <div className="vastra-footer-col">
            <h4>Top Saree Collections</h4>
            <ul>
              <li>
                <Link to="/kasavu-sarees">Kasavu Sarees</Link>
              </li>
              <li>
                <Link to="/kuthampully-silk">Kuthampully Silk</Link>
              </li>
              <li>
                <Link to="/tissue-mural">Tissue &amp; Mural</Link>
              </li>
            </ul>
          </div>

          <div className="vastra-footer-col">
            <h4>Customer Support</h4>
            <div className="vastra-support-item">
              <span className="vastra-support-label">Call Us:</span>
              <a href="tel:+910000000000" className="vastra-support-link">
                <Phone size={14} /> +91 00000 00000
              </a>
            </div>
            <div className="vastra-support-item">
              <span className="vastra-support-label">Write to Us:</span>
              <a href="mailto:hello@thanima.in" className="vastra-support-link">
                <Mail size={14} /> hello@thanima.in
              </a>
            </div>
          </div>
        </div>

        <div className="vastra-footer-bottom">
          <p>© 2026 Thanima. All rights reserved.</p>
          <div className="vastra-footer-policies">
            <Link to="/policies/privacy-policy">Privacy Policy</Link>
            <span>·</span>
            <Link to="/policies/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
