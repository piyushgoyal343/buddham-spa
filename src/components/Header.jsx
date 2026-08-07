import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, Phone } from 'lucide-react';
import './Header.css';

export default function Header({ config }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const phoneLink = `tel:${config.phone.replace(/[^0-9+]/g, '')}`;

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <a href="#home" className="logo" onClick={closeMenu}>
          <Compass className="logo-icon" />
          <span className="logo-text">BUDDHAM <span className="logo-sub">SPA</span></span>
        </a>

        {/* Desktop Menu */}
        <nav className="nav-desktop">
          <a href="#home" className="nav-link">Home</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#gallery" className="nav-link">Gallery</a>
          <a href="#faq" className="nav-link">FAQ</a>
          <a href="#booking" className="nav-link">Contact</a>
          <a href={phoneLink} className="phone-link">
            <Phone size={16} />
            {config.phone}
          </a>
        </nav>

        <a href="#booking" className="btn btn-primary btn-header-cta">
          Book Now
        </a>

        {/* Mobile Menu Toggler */}
        <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`nav-mobile ${isOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          <a href="#home" className="mobile-nav-link" onClick={closeMenu}>Home</a>
          <a href="#services" className="mobile-nav-link" onClick={closeMenu}>Services</a>
          <a href="#gallery" className="mobile-nav-link" onClick={closeMenu}>Gallery</a>
          <a href="#faq" className="mobile-nav-link" onClick={closeMenu}>FAQ</a>
          <a href="#booking" className="mobile-nav-link" onClick={closeMenu}>Contact</a>
          <a href={phoneLink} className="mobile-phone-link" onClick={closeMenu}>
            <Phone size={18} />
            {config.phone}
          </a>
          <a href="#booking" className="btn btn-primary mobile-cta" onClick={closeMenu}>
            Book Now
          </a>
        </nav>
      </div>
    </header>
  );
}
