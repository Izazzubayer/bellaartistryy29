import React from 'react';
import { motion } from 'framer-motion';
import { Award, Heart, Sparkles } from 'lucide-react';
import aboutPortrait from '../assets/images/about-portrait.jpg';
import './About.css';

const About = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container about-hero-container">
          <motion.div 
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img src={aboutPortrait} alt="Bella - Lead Artist" className="portrait-img-element" />
            <div className="accent-box"></div>
          </motion.div>
          
          <motion.div 
            className="about-hero-text"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="section-title">Meet The Artist</h1>
            <h3 className="artist-name text-gold">Bella</h3>
            <p className="lead-text">
              Lead Makeup Artist & Founder of Bella Artistry Studio, based in Surrey, BC.
            </p>
            <p>
              My journey in makeup artistry began with a simple fascination: the transformative power of a little lipstick and mascara. Over the years, that fascination blossomed into a deep passion for helping women feel like the most confident, radiant versions of themselves.
            </p>
            <p>
              With over 8 years of experience in the luxury bridal and editorial space, I've had the honor of being a part of hundreds of weddings. I specialize in modern South Asian bridal looks—blending traditional elegance with contemporary, flawless glamour.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section bg-secondary">
        <div className="container">
          <motion.div 
            className="philosophy-content text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Heart size={40} className="text-gold mx-auto mb-4" />
            <h2 className="section-title">My Philosophy</h2>
            <p className="philosophy-text">
              "Makeup shouldn't feel like a mask. It should feel like an extension of who you are. My goal is to enhance your natural features, highlight your unique beauty, and give you the confidence to truly shine on your special day."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience & Certifications */}
      <section className="section">
        <div className="container">
          <div className="creds-grid">
            <motion.div 
              className="cred-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <Award size={32} className="text-gold mb-3" />
              <h3>Certifications & Training</h3>
              <ul>
                <li>Advanced Bridal Artistry - Dress Your Face Academy</li>
                <li>Masterclass Certification - Mario Dedivanovic</li>
                <li>Airbrush Makeup Certified - TEMPTU</li>
                <li>Pro Hairstyling Course - Vancouver Hair Academy</li>
              </ul>
            </motion.div>
            
            <motion.div 
              className="cred-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
            >
              <Sparkles size={32} className="text-gold mb-3" />
              <h3>Experience</h3>
              <ul>
                <li>8+ Years in Luxury Bridal Makeup</li>
                <li>Featured in WedLuxe & South Asian Bride Magazine</li>
                <li>Lead MUA for Vancouver Fashion Week (2022)</li>
                <li>Over 300+ Happy Brides styled</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
