import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, DollarSign, Sparkles } from 'lucide-react';
import './Services.css';

// Import images
import sImg1 from '../assets/images/da317437aa24867801b0f41e64df7315.jpg';
import sImg2 from '../assets/images/daea1d6c297d3b9284a6af53ce850596.jpg';
import sImg3 from '../assets/images/e0493e12eca45ae2c8d9be94116c4d4e.jpg';
import sImg4 from '../assets/images/ee89956fcb31b0d7c9477b59a5fc824a.jpg';
import sImg5 from '../assets/images/682158013_18579276985045294_7695714692858853976_n.jpg';
import sImg6 from '../assets/images/683055187_18579278371045294_4520214325198388335_n-1.jpg';
import sImg7 from '../assets/images/d9bc4b37ee8d92d6bf8625b7238188c8.jpg';
import sImg8 from '../assets/images/d899e9b6135a8994827843e1d2fe8b29.jpg';

const services = [
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    description: 'A flawless, long-lasting, and camera-ready makeup application for your big day. We specialize in modern South Asian bridal looks, blending traditional elegance with contemporary glamour.',
    duration: '2.5 - 3 Hours',
    price: '$XXX',
    category: 'bridal',
    image: sImg1
  },
  {
    id: 'reception-glam',
    title: 'Reception Glam',
    description: 'Elevate your evening look with dramatic eyes, flawless skin, and a striking finish perfect for stage lighting and flash photography.',
    duration: '2 Hours',
    price: '$XXX',
    category: 'bridal',
    image: sImg2
  },
  {
    id: 'engagement-makeup',
    title: 'Engagement Makeup',
    description: 'A soft, romantic, and radiant look designed for your engagement ceremony or photoshoot.',
    duration: '1.5 - 2 Hours',
    price: '$XXX',
    category: 'bridal',
    image: sImg3
  },
  {
    id: 'party-makeup',
    title: 'Non-Bridal / Party Glam',
    description: 'Perfect for bridesmaids, family members, or attending a special event. Includes premium skin prep and custom lash application.',
    duration: '1.5 Hours',
    price: '$XXX',
    category: 'non-bridal',
    image: sImg4
  },
  {
    id: 'hair-styling',
    title: 'Hair Styling',
    description: 'From elegant updos to Hollywood waves, we create stunning hairstyles that perfectly complement your makeup and attire.',
    duration: '1 - 1.5 Hours',
    price: '$XXX',
    category: 'hair',
    image: sImg5
  },
  {
    id: '1-on-1-classes',
    title: '1-on-1 Makeup Classes',
    description: 'Learn my signature techniques. Tailored to your skill level, focusing on product knowledge, skin prep, and achieving a flawless base.',
    duration: '3 Hours',
    price: '$XXX',
    category: 'education',
    image: sImg6
  },
  {
    id: 'group-classes',
    title: 'Group Masterclass',
    description: 'A fun, interactive session for you and your friends to learn everyday glam or specific techniques in a group setting.',
    duration: '4 Hours',
    price: '$XXX',
    category: 'education',
    image: sImg7
  },
  {
    id: 'destination-bridal',
    title: 'Destination Bridal Packages',
    description: 'Take Bella Artistry worldwide. Comprehensive packages including travel, multiple event looks, and touch-up services throughout your events.',
    duration: 'Custom',
    price: 'Custom Quote',
    category: 'bridal',
    image: sImg8
  }
];

const Services = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-title"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="page-subtitle"
          >
            Luxury beauty experiences tailored for your most memorable moments
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="section">
        <div className="container">
          <div className="services-list">
            {services.map((service, index) => (
              <motion.div 
                key={service.id} 
                className="service-detail-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeIn}
              >
                <div className={`service-image ${index % 2 !== 0 ? 'image-right' : ''}`}>
                  <img src={service.image} alt={service.title} className="service-img-element" />
                </div>
                
                <div className="service-info">
                  <div className="category-tag">
                    <Sparkles size={14} /> {service.category.replace('-', ' ')}
                  </div>
                  <h2>{service.title}</h2>
                  <p className="service-desc">{service.description}</p>
                  
                  <div className="service-meta">
                    <div className="meta-item">
                      <Clock size={18} />
                      <span>{service.duration}</span>
                    </div>
                    <div className="meta-item">
                      <DollarSign size={18} />
                      <span>{service.price}</span>
                    </div>
                  </div>
                  
                  <Link to="/booking" className="btn btn-outline">
                    Book This Service
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Booking CTA */}
      <section className="section bg-secondary text-center">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">Not sure what to book?</h2>
            <p className="section-subtitle">Contact us directly to discuss your vision and we'll help create a custom package.</p>
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
