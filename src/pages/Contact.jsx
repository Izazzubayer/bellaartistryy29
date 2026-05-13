import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Globe, Send, CheckCircle2 } from 'lucide-react';
import { InstagramIcon as Instagram } from '../components/InstagramIcon';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Submit logic here
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="contact-page">
      <section className="page-header text-center">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-title"
          >
            Get In Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="page-subtitle"
          >
            We'd love to hear from you. For bookings, please use our booking form.
          </motion.p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container contact-container">
          
          <motion.div 
            className="contact-info"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <div className="info-card">
              <h3>Contact Information</h3>
              <ul className="info-list">
                <li>
                  <Mail className="text-gold" />
                  <div>
                    <strong>Email</strong>
                    <p><a href="mailto:bellaartistrystudio@gmail.com">bellaartistrystudio@gmail.com</a></p>
                  </div>
                </li>
                <li>
                  <Phone className="text-gold" />
                  <div>
                    <strong>Phone / WhatsApp</strong>
                    <p><a href="tel:+16047609197">604-760-9197</a></p>
                  </div>
                </li>
                <li>
                  <MapPin className="text-gold" />
                  <div>
                    <strong>Studio Location</strong>
                    <p>Surrey, BC, Canada<br/><span className="text-muted small">By appointment only</span></p>
                  </div>
                </li>
                <li>
                  <Instagram className="text-gold" />
                  <div>
                    <strong>Instagram</strong>
                    <p><a href="https://instagram.com" target="_blank" rel="noreferrer">@bellaartistrystudio</a></p>
                  </div>
                </li>
              </ul>

              <div className="travel-info mt-4">
                <Globe className="text-gold mb-2" size={24} />
                <h4>Destination & Travel</h4>
                <p className="text-muted text-sm">
                  Available for worldwide travel. Please include your destination details in your inquiry for a custom quote including travel and accommodation.
                </p>
              </div>

              <div className="contact-actions mt-4">
                <a href="https://wa.me/16047609197" target="_blank" rel="noreferrer" className="btn btn-outline whatsapp-btn">
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-wrapper"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
          >
            {isSubmitted ? (
               <div className="success-message text-center p-5">
                 <CheckCircle2 size={60} className="text-gold mx-auto mb-3" />
                 <h3>Message Sent!</h3>
                 <p className="text-muted">Thank you for reaching out. We will get back to you within 24-48 hours.</p>
                 <button onClick={() => setIsSubmitted(false)} className="btn btn-outline mt-4">Send Another Message</button>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form glass">
                <h3>Send a Message</h3>
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required 
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    required 
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input 
                    type="text" 
                    name="subject" 
                    value={formData.subject} 
                    onChange={handleChange} 
                    required 
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea 
                    name="message" 
                    rows="5" 
                    value={formData.message} 
                    onChange={handleChange} 
                    required 
                    className="form-input"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100 mt-2">
                  Send Message <Send size={16} className="ml-2" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
