import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import './Testimonials.css';

export default function Testimonials({ testimonials }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  if (!testimonials || testimonials.length === 0) return null;

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
      setIsAnimating(false);
    }, 300);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
      setIsAnimating(false);
    }, 300);
  };

  const renderStars = (rating) => {
    const starCount = parseInt(rating) || 5;
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        size={16} 
        className={i < starCount ? 'star-filled' : 'star-empty'} 
        fill={i < starCount ? 'var(--gold-primary)' : 'none'} 
      />
    ));
  };

  // Get the 3 visible testimonials starting from the current index
  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % testimonials.length;
      visible.push(testimonials[index]);
    }
    return visible;
  };

  return (
    <section id="testimonials" className="testimonials-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Client Experiences</span>
          <h2 className="section-title">What Our Guests Say</h2>
          <p>Read real experiences from clients who regularly visit Buddham Spa for relaxation and wellness therapies.</p>
        </div>

        <div className="testimonials-slider-container">
          <button className="slider-arrow-btn prev-btn" onClick={handlePrev} aria-label="Previous testimonial">
            <ChevronLeft size={24} />
          </button>

          <div className="testimonials-slide-wrapper">
            {getVisibleTestimonials().map((item, idx) => (
              <div 
                key={item.id} 
                className={`testimonial-card card-glass card-index-${idx} ${isAnimating ? 'fade' : ''}`}
              >
                <Quote className="quote-icon" />
                <div className="stars-wrapper">{renderStars(item.rating)}</div>
                <p className="testimonial-text">"{item.text}"</p>
                <div className="testimonial-author">
                  <h4 className="author-name">{item.name}</h4>
                  <p className="author-meta">{item.location}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="slider-arrow-btn next-btn" onClick={handleNext} aria-label="Next testimonial">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Navigation Dots */}
        <div className="slider-dots-container">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              className={`slider-dot ${currentIndex === idx ? 'active' : ''}`}
              onClick={() => {
                if (isAnimating || currentIndex === idx) return;
                setIsAnimating(true);
                setTimeout(() => {
                  setCurrentIndex(idx);
                  setIsAnimating(false);
                }, 300);
              }}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
