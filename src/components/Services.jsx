import React from 'react';
import * as Icons from 'lucide-react';
import './Services.css';

export default function Services({ services, config }) {
  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="services-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Therapeutic Wellness</span>
          <h2 className="section-title">Our Professional Spa Services</h2>
          <p>
            Experience world-class body massages and therapeutic treatments designed to heal, 
            revitalize, and relax.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service) => {
            // Dynamically resolve icon from string name
            const IconComponent = Icons[service.iconName] || Icons.Sparkles;
            
            return (
              <div 
                key={service.id} 
                className={`service-card card-glass ${service.popular ? 'popular-card' : ''}`}
              >
                {service.popular && <span className="popular-badge">Highly Rated</span>}
                <div className="service-icon-container">
                  <IconComponent className="service-icon" />
                </div>
                
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-description">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* Promo Banner */}
        <div className="promo-banner card-glass">
          <div className="promo-content">
            <h3>Special First-Visit Offer</h3>
            <p>Get an exclusive {config.discount} discount on your very first appointment at Buddham Spa. Mention this promo when booking!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
