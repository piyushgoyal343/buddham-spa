import React from 'react';
import { MapPin, Clock, Calendar } from 'lucide-react';
import './Hero.css';
import heroImage from '../assets/hero_spa_interior.jpg';

export default function Hero({ config }) {
  const directionsUrl = `https://maps.google.com/?q=${encodeURIComponent(config.address)}`;

  return (
    <section id="home" className="hero-section">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="hero-bg" 
        style={{ backgroundImage: `linear-gradient(rgba(250, 248, 245, 0.90), rgba(250, 248, 245, 0.98)), url(${heroImage})` }}
      />
      
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">Sanctuary of Wellness & Peace</span>
          <h1 className="hero-title">
            Rejuvenate Your Mind, Body & <span className="gold-text">Soul</span>
          </h1>
          <p className="hero-description">
            Experience absolute tranquility at <strong>Buddham Spa</strong> in Sector 52 Gurgaon. 
            Indulge in professional massage therapies, premium aromatherapy, and traditional Ayurvedic treatments 
            delivered by certified therapists in a luxurious, hygienic sanctuary.
          </p>
          
          <div className="hero-actions">
            <a href="#booking" className="btn btn-primary animate-pulse-gold">
              Book Appointment
            </a>
            <a href="#services" className="btn btn-secondary">
              View Services
            </a>
          </div>
        </div>

        {/* Floating Quick Info Cards */}
        <div className="hero-info-grid">
          <div className="info-card">
            <div className="info-icon-wrapper">
              <MapPin className="info-icon" />
            </div>
            <div className="info-card-content">
              <h3>Our Location</h3>
              <p>{config.address}</p>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="info-link">
                Get Directions &rarr;
              </a>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon-wrapper">
              <Clock className="info-icon" />
            </div>
            <div className="info-card-content">
              <h3>Opening Hours</h3>
              <p>{config.hours}</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon-wrapper">
              <Calendar className="info-icon" />
            </div>
            <div className="info-card-content">
              <h3>Quick Booking</h3>
              <p>Call or WhatsApp to book instantly</p>
              <p className="highlight-text">{config.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
