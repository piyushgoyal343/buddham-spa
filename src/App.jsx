import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { MessageCircle, Compass } from 'lucide-react';

function App() {
  const [data, setData] = useState({
    services: [],
    testimonials: [],
    gallery: [],
    config: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const parseTSV = (text) => {
      if (!text) return [];
      const lines = text.split(/\r?\n/);
      const headers = lines[0].split('\t').map(h => h.trim());
      const result = [];
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        if (!line.trim()) continue;
        const fields = line.split('\t');
        const obj = {};
        for (let j = 0; j < headers.length; j++) {
          const val = fields[j] ? fields[j].trim() : '';
          if (val === 'true') obj[headers[j]] = true;
          else if (val === 'false') obj[headers[j]] = false;
          else obj[headers[j]] = val;
        }
        result.push(obj);
      }
      return result;
    };

    const parseConfigTSV = (text) => {
      const parsed = parseTSV(text);
      const configMap = {};
      parsed.forEach(item => {
        if (item.key) {
          configMap[item.key] = item.value;
        }
      });
      return configMap;
    };

    const loadAllData = async () => {
      try {
        const [servicesRes, testimonialsRes, galleryRes, configRes] = await Promise.all([
          fetch('/services.tsv').then(r => r.text()),
          fetch('/testimonials.tsv').then(r => r.text()),
          fetch('/gallery.tsv').then(r => r.text()),
          fetch('/config.tsv').then(r => r.text())
        ]);

        setData({
          services: parseTSV(servicesRes),
          testimonials: parseTSV(testimonialsRes),
          gallery: parseTSV(galleryRes),
          config: parseConfigTSV(configRes)
        });
      } catch (err) {
        console.error('Error loading TSV content data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadAllData();
  }, []);

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        backgroundColor: '#faf8f5',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        color: '#b58d1b'
      }}>
        <Compass size={48} className="logo-icon" style={{ animation: 'rotateLogo 3s linear infinite' }} />
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', letterSpacing: '2px', fontWeight: '500' }}>
          BUDDHAM SPA
        </h2>
      </div>
    );
  }

  // Fallback default config if file fetch failed or config is empty
  const appConfig = {
    phone: data.config.phone || '+91 93559 32533',
    address: data.config.address || '2nd Floor, SCO-17, near Domino\'s HUDA Market, Koyal Vihar, Sector 52, Gurugram, Haryana 122003, India',
    hours: data.config.hours || 'Open 7 Days a Week, 10:00 AM – 10:00 PM',
    email: data.config.email || 'info@buddhamspa.com',
    discount: data.config.firstVisitDiscount || '20%'
  };

  const whatsappInquiryUrl = `https://wa.me/${appConfig.phone.replace(/[^0-9]/g, '')}?text=Hi Buddham Spa, I would like to book a relaxation treatment.`;

  return (
    <>
      {/* Navigation Header */}
      <Header config={appConfig} />

      {/* Hero Section */}
      <Hero config={appConfig} />

      {/* Services and Pricing Catalog */}
      <Services services={data.services} config={appConfig} />

      {/* Photos Gallery */}
      <Gallery galleryItems={data.gallery} />

      {/* Booking Form and Contact Details */}
      <BookingForm services={data.services} config={appConfig} />

      {/* Client Testimonials Carousel */}
      <Testimonials testimonials={data.testimonials} />

      {/* Frequently Asked Questions */}
      <FAQ />

      {/* Footer Block */}
      <Footer config={appConfig} />

      {/* Floating WhatsApp CTA */}
      <a 
        href={whatsappInquiryUrl}
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float animate-pulse-gold"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} fill="white" />
      </a>
    </>
  );
}

export default App;
