import React from 'react';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

export default function Footer({ config }) {
  const currentYear = new Date().getFullYear();
  const phoneLink = `tel:${config.phone.replace(/[^0-9+]/g, '')}`;
  const mailLink = `mailto:${config.email}`;

  return (
    <footer className="footer-section">
      <div className="container footer-grid">
        {/* Brand Block */}
        <div className="footer-brand-block">
          <a href="#home" className="footer-logo">
            <Compass className="logo-icon" />
            <span className="logo-text">BUDDHAM <span className="logo-sub">SPA</span></span>
          </a>
          <p className="footer-brand-desc">
            A premium sanctuary of wellness and rejuvenation in Sector 52 Gurgaon. 
            We offer expert full-body therapies, couple packages, and Ayurvedic massages 
            designed to restore health, relieve stress, and revive muscles.
          </p>
          <div className="footer-social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links Block */}
        <div className="footer-links-block">
          <h3>Quick Links</h3>
          <ul className="footer-links-list">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#gallery">Photo Gallery</a></li>
            <li><a href="#faq">FAQs</a></li>
            <li><a href="#booking">Book Appointment</a></li>
          </ul>
        </div>

        {/* Contact Block */}
        <div className="footer-contact-block">
          <h3>Contact Details</h3>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={18} className="contact-link-icon" />
              <span>{config.address}</span>
            </li>
            <li>
              <Phone size={18} className="contact-link-icon" />
              <a href={phoneLink}>{config.phone}</a>
            </li>
            <li>
              <Mail size={18} className="contact-link-icon" />
              <a href={mailLink}>{config.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container bottom-container">
          <p>&copy; {currentYear} Buddham Spa. All Rights Reserved.</p>
          <p>Designed with Luxury & Wellness in Mind.</p>
        </div>
      </div>
    </footer>
  );
}
