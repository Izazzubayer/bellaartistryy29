import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { InstagramIcon as Instagram } from './InstagramIcon';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>Bella Artistry</h2>
            <p className="footer-tagline">Modern Luxury Bridal & Glam Makeup</p>
            <div className="social-links">
              <a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram /></a>
              <a href="mailto:bellaartistrystudio@gmail.com"><Mail /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <ul>
              <li>
                <Mail size={16} />
                <a href="mailto:bellaartistrystudio@gmail.com">bellaartistrystudio@gmail.com</a>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:+16047609197">604-760-9197</a>
              </li>
              <li>
                <MapPin size={16} />
                <span>Surrey, BC, Canada</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Bella Artistry Studio. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
