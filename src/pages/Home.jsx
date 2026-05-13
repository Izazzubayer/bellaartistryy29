import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, Star, ArrowRight } from 'lucide-react';
import './Home.css';

// Import images
import heroBride from '../assets/images/hero-bride.jpg';
import aboutPortrait from '../assets/images/about-portrait.jpg';
import service1 from '../assets/images/29ca8991cfb007e32a1a784e0a5362bc.jpg';
import service2 from '../assets/images/34045442ee743299e767aebbfcc4dfd7.jpg';
import service3 from '../assets/images/431e6afc399f8adabcb8c076d07dbc77.jpg';
import service4 from '../assets/images/570d1bbafa231c61b7de2e999b75b69c.jpg';
import trans1Before from '../assets/images/7dbea1281138b5af04f0cb9d02121c7a.jpg';
import trans1After from '../assets/images/8423a958-3179-46a8-a702-c640c309b2f4.jpg';
import trans2Before from '../assets/images/8468ee396d54130af8ed463a30afc960.jpg';
import trans2After from '../assets/images/984ee9eb13e6a9520e57160cd1f97dae.jpg';
import insta1 from '../assets/images/9ee37e27c7775cf0bcae23510d1d7b4a.jpg';
import insta2 from '../assets/images/a5fba56d242981e23fa6b87b6e97c54f.jpg';
import insta3 from '../assets/images/bd8bfe20eb336f80ad597652d9a20692.jpg';
import insta4 from '../assets/images/be76bda63a85ccdb8e7c00f67036711b.jpg';
import insta5 from '../assets/images/c299302a69d7bba659fb0172fce2e1ad.jpg';
import insta6 from '../assets/images/ccb57718fd4f38f12b2555447b7b6509.jpg';

const Home = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-container">
          <img src={heroBride} alt="Luxury Bridal Beauty" className="hero-img" />
        </div>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hero-title"
          >
            Timeless Bridal Beauty
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="hero-subtitle"
          >
            Modern South Asian Bridal & Luxury Glamour in Surrey, Canada
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <Link to="/booking" className="btn btn-gold hero-btn">
              Book Your Glam Session
            </Link>
          </motion.div>
        </div>
        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="section intro-section">
        <div className="container intro-container">
          <motion.div 
            className="intro-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="section-title">Elevating Your Natural Beauty</h2>
            <p>
              At Bella Artistry, we believe that makeup should enhance your features, not mask them. 
              Specializing in modern South Asian bridal looks and high-end editorial glamour, we 
              create flawless, long-lasting makeup applications tailored to your unique style and vision.
            </p>
            <p>
              With a passion for elegance and an eye for detail, our mission is to make you feel like 
              the most confident, radiant version of yourself on your most important days.
            </p>
            <Link to="/about" className="link-with-arrow">
              Meet the Artist <ArrowRight size={18} />
            </Link>
          </motion.div>
          <motion.div 
            className="intro-image"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src={aboutPortrait} alt="Bella - Lead Artist" className="intro-img-element" />
          </motion.div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section services-section">
        <div className="container">
          <motion.div 
            className="section-header text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">Signature Services</h2>
            <p className="section-subtitle">Tailored artistry for every special occasion</p>
          </motion.div>

          <motion.div 
            className="services-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { title: "Bridal Makeup", desc: "Flawless, long-lasting application for your big day.", img: service1 },
              { title: "Non-Bridal Glam", desc: "High-end editorial and party makeup.", img: service2 },
              { title: "Hair Styling", desc: "Elegant updos, hollywood waves, and modern styles.", img: service3 },
              { title: "1-on-1 Classes", desc: "Learn professional techniques tailored to you.", img: service4 }
            ].map((service, index) => (
              <motion.div key={index} className="service-card" variants={fadeIn}>
                <div className="service-img-wrapper">
                  <img src={service.img} alt={service.title} className="service-img-element" />
                </div>
                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <Link to="/services" className="link-with-arrow text-gold">
                    Discover More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Before & After / Transformations */}
      <section className="section transformations-section">
        <div className="container">
          <motion.div 
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">The Bella Transformation</h2>
            <p className="section-subtitle">Enhancing your natural radiance</p>
          </motion.div>
          
          <div className="transformations-grid">
            {[
              { before: trans1Before, after: trans1After },
              { before: trans2Before, after: trans2After }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                className="transformation-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="before-after-container">
                  <div className="half before">
                    <div className="label">Before</div>
                    <img src={item.before} alt="Before" className="trans-img" />
                  </div>
                  <div className="half after">
                    <div className="label">After</div>
                    <img src={item.after} alt="After" className="trans-img" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <motion.div 
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">Words From Our Brides</h2>
          </motion.div>
          
          <motion.div 
            className="testimonials-carousel"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { name: "Priya S.", text: "Bella Artistry made me feel like an absolute queen on my wedding day. The makeup lasted 14+ hours flawlessly!" },
              { name: "Aman K.", text: "The most luxurious experience. She completely understood my vision for a modern, soft-glam look." },
              { name: "Sarah M.", text: "Not only is she incredibly talented, but her calming presence was exactly what I needed the morning of." }
            ].map((testimonial, i) => (
              <motion.div key={i} className="testimonial-card" variants={fadeIn}>
                <div className="stars">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--gold-primary)" color="var(--gold-primary)" />)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <p className="testimonial-name">- {testimonial.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="container faq-container">
          <motion.div 
            className="faq-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p>Everything you need to know about booking with Bella Artistry.</p>
          </motion.div>
          
          <motion.div 
            className="faq-list"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { q: "How far in advance should I book my bridal makeup?", a: "We recommend booking 9-12 months in advance for peak wedding season (May-September) to ensure availability." },
              { q: "Do you travel for destination weddings?", a: "Yes! Bella Artistry is available for destination weddings worldwide. Please mention your location in the inquiry form." },
              { q: "Do you offer makeup trials?", a: "Absolutely. Bridal trials are highly recommended and are typically held 2-3 months prior to the wedding date at our Surrey studio." },
              { q: "What makeup brands do you use?", a: "We use only premium, high-end, and professional-grade products (Charlotte Tilbury, NARS, MAC, Huda Beauty, etc.) to ensure long-lasting, photo-ready results." }
            ].map((faq, i) => (
              <motion.div key={i} className="faq-item" variants={fadeIn}>
                <h4 className="faq-question">{faq.q}</h4>
                <p className="faq-answer">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="section insta-section">
        <div className="container text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="section-title">Follow The Glam</h2>
            <p className="section-subtitle">@bellaartistrystudio</p>
          </motion.div>
          
          <div className="insta-grid">
            {[insta1, insta2, insta3, insta4, insta5, insta6].map((img, index) => (
              <motion.a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                key={index} 
                className="insta-post"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <img src={img} alt="Instagram Post" className="insta-img-element" />
                <div className="insta-overlay">
                  <span>View on Instagram</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-overlay"></div>
        <div className="container cta-content">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Ready to secure your date?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Currently booking for 2026 and 2027 bridal seasons.
          </motion.p>
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4 }}
          >
            <Link to="/booking" className="btn btn-gold">Inquire Now</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
