import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, MessageSquare, Send } from 'lucide-react';
import './BookingForm.css';

export default function BookingForm({ services, config }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    duration: '60',
    date: '',
    time: ''
  });

  // Set initial service value once dynamic services data loads
  useEffect(() => {
    if (services && services.length > 0 && !formData.service) {
      setFormData(prev => ({ ...prev, service: services[0].title }));
    }
  }, [services, formData.service]);

  // Listen to hash changes to prefill services/duration from the CTA clicks
  useEffect(() => {
    const handlePrefill = () => {
      const hash = window.location.hash;
      if (hash.includes('?')) {
        const queryParams = new URLSearchParams(hash.split('?')[1]);
        const serviceParam = queryParams.get('service');
        const durationParam = queryParams.get('duration');
        
        if (serviceParam) {
          setFormData(prev => ({ ...prev, service: decodeURIComponent(serviceParam) }));
        }
        if (durationParam) {
          setFormData(prev => ({ ...prev, duration: durationParam }));
        }
      }
    };

    window.addEventListener('hashchange', handlePrefill);
    handlePrefill(); // Initial check

    return () => window.removeEventListener('hashchange', handlePrefill);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const { name, phone, service, duration, date, time } = formData;
    
    if (!name || !phone || !date || !time) {
      alert('Please fill in all the details.');
      return;
    }

    const messageText = `Hi Buddham Spa, I would like to book a spa appointment:
- Name: ${name}
- Phone: ${phone}
- Service: ${service}
- Duration: ${duration} Minutes
- Date: ${date}
- Time: ${time}`;

    const encodedMessage = encodeURIComponent(messageText);
    const cleanPhone = config.phone.replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const cleanPhoneLink = `tel:${config.phone.replace(/[^0-9+]/g, '')}`;
  const whatsappChatLink = `https://wa.me/${config.phone.replace(/[^0-9]/g, '')}?text=Hi Buddham Spa, I want to inquire about your massage therapies.`;

  return (
    <section id="booking" className="booking-section section">
      <div className="container booking-container">
        {/* Left Side: Contact Information Card */}
        <div className="contact-info-block">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="contact-title">Visit Our Wellness Sanctuary</h2>
          <p className="contact-intro">
            Whether you want to consult on the best therapy or secure a premium slot, 
            our wellness counselors are available. You can book online by filling out the form, 
            or reach us directly.
          </p>

          <div className="contact-details-stack">
            <div className="contact-item">
              <div className="contact-icon-box">
                <MapPin />
              </div>
              <div className="contact-text-box">
                <h4>Location & Address</h4>
                <p>{config.address}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <Phone />
              </div>
              <div className="contact-text-box">
                <h4>Phone / Reservation Contact</h4>
                <p>{config.phone}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <Clock />
              </div>
              <div className="contact-text-box">
                <h4>Operating Hours</h4>
                <p>{config.hours}</p>
              </div>
            </div>
          </div>

          {/* Quick Chat CTAs */}
          <div className="quick-chat-container">
            <a 
              href={whatsappChatLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="quick-chat-btn whatsapp-chat"
            >
              <MessageSquare size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Right Side: Interactive Booking Form */}
        <div className="booking-form-card card-glass">
          <h3 className="form-header-title">Reserve Your Session</h3>
          <p className="form-header-desc">Choose your preferred therapy and slots below. Submitting will redirect you to WhatsApp to finalize your booking.</p>
          
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 99999 99999" 
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="service">Select Therapy</label>
                <select 
                  id="service" 
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="duration">Session Duration</label>
                <select 
                  id="duration" 
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                >
                  <option value="45">45 Minutes</option>
                  <option value="60">60 Minutes</option>
                  <option value="90">90 Minutes</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Appointment Date</label>
                <input 
                  type="date" 
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Preferred Time</label>
                <input 
                  type="time" 
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-submit-form">
              <Send size={16} /> Request Booking via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
