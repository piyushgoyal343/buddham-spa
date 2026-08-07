import React from 'react';
import './Gallery.css';
import massage_1 from '../assets/massage_1.jpg';
import massage_2 from '../assets/massage_2.jpg';
import massage_3 from '../assets/massage_3.jpg';
import massage_4 from '../assets/massage_4.jpg';

const imageMap = {
  massage_1,
  massage_2,
  massage_3,
  massage_4
};

export default function Gallery({ galleryItems }) {
  if (!galleryItems || galleryItems.length === 0) return null;

  return (
    <section id="gallery" className="gallery-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Visual Sanctuary</span>
          <h2 className="section-title">Explore Our Gallery</h2>
          <p>
            Explore our professional massage services in action. We maintain the highest standards 
            of hygiene, care, and luxury in every session.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item) => {
            const imageSource = imageMap[item.imageName] || massage_1;
            
            return (
              <div key={item.id} className="gallery-item-wrapper">
                <div className="gallery-item card-glass">
                  <div className="gallery-img-container">
                    <img src={imageSource} alt={item.title} className="gallery-img" />
                  </div>
                  <div className="gallery-info">
                    <h3 className="gallery-item-title">{item.title}</h3>
                    <p className="gallery-item-subtitle">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
