import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import './Gallery.css';

// Import images
import galleryBridal1 from '../assets/images/gallery-bridal-1.jpg';
import galleryBridal2 from '../assets/images/gallery-bridal-2.jpg';
import galleryGlam1 from '../assets/images/gallery-glam-1.jpg';
import galleryHair1 from '../assets/images/gallery-hair-1.jpg';
import galleryClass from '../assets/images/gallery-class.jpg';
import hImg1 from '../assets/images/c299302a69d7bba659fb0172fce2e1ad.jpg';
import hImg2 from '../assets/images/da317437aa24867801b0f41e64df7315.jpg';
import hImg3 from '../assets/images/daea1d6c297d3b9284a6af53ce850596.jpg';
import hImg4 from '../assets/images/e0493e12eca45ae2c8d9be94116c4d4e.jpg';
import hImg5 from '../assets/images/ee89956fcb31b0d7c9477b59a5fc824a.jpg';

const categories = ['All', 'Bridal', 'Glam', 'Hair', 'Reels'];

const galleryItems = [
  { id: 1, type: 'image', category: 'Bridal', size: 'large', src: galleryBridal1 },
  { id: 2, type: 'image', category: 'Glam', size: 'medium', src: galleryGlam1 },
  { id: 3, type: 'video', category: 'Reels', size: 'tall', src: hImg1 },
  { id: 4, type: 'image', category: 'Hair', size: 'small', src: galleryHair1 },
  { id: 5, type: 'image', category: 'Bridal', size: 'medium', src: galleryBridal2 },
  { id: 6, type: 'image', category: 'Glam', size: 'large', src: hImg2 },
  { id: 7, type: 'video', category: 'Reels', size: 'tall', src: hImg3 },
  { id: 8, type: 'image', category: 'Hair', size: 'medium', src: hImg4 },
  { id: 9, type: 'image', category: 'Bridal', size: 'small', src: galleryClass },
  { id: 10, type: 'image', category: 'Glam', size: 'medium', src: hImg5 },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="gallery-page">
      <section className="page-header">
        <div className="container text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-title"
          >
            Portfolio
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="page-subtitle"
          >
            A collection of our favorite looks and transformations
          </motion.p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container">
          <div className="filter-nav">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div layout className="masonry-grid">
            <AnimatePresence>
              {filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`gallery-item ${item.size}`}
                >
                  <div className="gallery-item-content">
                    <img src={item.src} alt={`${item.category} look`} className="gallery-img-element" />
                    {item.type === 'video' && (
                      <div className="video-icon-overlay">
                        <Play size={40} className="text-white opacity-75" />
                      </div>
                    )}
                  </div>
                  <div className="item-overlay">
                    <span>{item.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
