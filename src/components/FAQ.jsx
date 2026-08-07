import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'Where is Buddham Spa located in Sector 52?',
      answer: 'Buddham Spa is conveniently located on the 2nd Floor, SCO-17, near the Domino\'s building in the HUDA Market of Koyal Vihar, Sector 52, Gurugram, Haryana 122003, India. We are easily accessible from all parts of Gurgaon and have ample parking spaces.'
    },
    {
      question: 'Is advance booking required or can I walk in?',
      answer: 'While walk-ins are welcome depending on therapist availability, we strongly recommend advance booking to secure your preferred slot and therapist. You can easily book online via our WhatsApp integrated booking form or call us directly at +91 93559 32533.'
    },
    {
      question: 'Do you offer any discounts for first-time clients?',
      answer: 'Yes! We offer a special 20% discount on first-time visits for new clients. Please mention this promotional offer to our front desk when you arrive or during your booking process.'
    },
    {
      question: 'What are the spa timings?',
      answer: 'Buddham Spa is open 7 days a week, from 10:00 AM to 10:00 PM. We offer flexible slots throughout the morning, afternoon, and evening to suit your busy schedule.'
    },
    {
      question: 'What does the Couple Massage packages include?',
      answer: 'Our Couple therapies are performed in an exclusive, private VIP suite. It includes parallel treatment tables with rose petals and candlelight. Couples can choose any of our standard therapies (such as Deep Tissue or Swedish Aromatherapy) performed in synchronization by two dedicated, certified therapists.'
    },
    {
      question: 'Are the therapists at Buddham Spa certified?',
      answer: 'Absolutely. All our wellness therapists are professionally trained, certified, and possess years of experience in various Indian and international bodywork techniques (Swedish, Ayurvedic, deep tissue, and stretching).'
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Common Queries</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p>
            Find quick answers to common questions about our therapies, booking policies, 
            and location details.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            
            return (
              <div 
                key={index} 
                className={`faq-item card-glass ${isOpen ? 'active-faq' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question-block">
                  <h3 className="faq-question">{faq.question}</h3>
                  <ChevronDown className={`faq-arrow-icon ${isOpen ? 'rotate' : ''}`} />
                </div>
                
                <div className={`faq-answer-block ${isOpen ? 'show' : ''}`}>
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
