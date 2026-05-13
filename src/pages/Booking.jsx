import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, User, ChevronRight, CheckCircle2 } from 'lucide-react';
import './Booking.css';

const Booking = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    eventType: '',
    service: '',
    addons: [],
    date: '',
    time: '',
    travelRequired: false,
    location: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    details: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddonChange = (addon) => {
    setFormData(prev => ({
      ...prev,
      addons: prev.addons.includes(addon)
        ? prev.addons.filter(a => a !== addon)
        : [...prev.addons, addon]
    }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for actual submission
    setIsSubmitted(true);
  };

  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.4 } }
  };

  if (isSubmitted) {
    return (
      <div className="booking-page success-state">
        <div className="container text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="success-content"
          >
            <CheckCircle2 size={80} className="success-icon text-gold" />
            <h1 className="section-title">Inquiry Received</h1>
            <p className="section-subtitle">Thank you for choosing Bella Artistry.</p>
            <p className="success-text">
              We have received your booking request for {formData.date}. 
              Please allow 48-72 hours for us to review your inquiry and get back to you with a formal quote and deposit instructions.
            </p>
            <button onClick={() => window.location.href='/'} className="btn btn-primary mt-4">
              Return Home
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-header text-center">
        <div className="container">
          <h1 className="section-title">Request a Booking</h1>
          <p className="page-subtitle">Fill out the form below to begin your luxury glam experience.</p>
          
          <div className="progress-bar">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Service</div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Date & Time</div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Details</div>
            <div className={`step ${step >= 4 ? 'active' : ''}`}>4. Review</div>
          </div>
        </div>
      </div>

      <div className="container booking-container">
        <div className="booking-form-wrapper glass">
          <AnimatePresence mode="wait">
            {/* STEP 1: Service Selection */}
            {step === 1 && (
              <motion.div 
                key="step1"
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="form-step"
              >
                <h3 className="step-title">What are you booking for?</h3>
                
                <div className="radio-group">
                  <label className={`radio-card ${formData.eventType === 'bridal' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="eventType" 
                      value="bridal" 
                      checked={formData.eventType === 'bridal'}
                      onChange={handleInputChange}
                    />
                    <span className="radio-label">Bridal / Wedding</span>
                  </label>
                  <label className={`radio-card ${formData.eventType === 'non-bridal' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="eventType" 
                      value="non-bridal" 
                      checked={formData.eventType === 'non-bridal'}
                      onChange={handleInputChange}
                    />
                    <span className="radio-label">Non-Bridal / Party</span>
                  </label>
                  <label className={`radio-card ${formData.eventType === 'class' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="eventType" 
                      value="class" 
                      checked={formData.eventType === 'class'}
                      onChange={handleInputChange}
                    />
                    <span className="radio-label">Makeup Class</span>
                  </label>
                </div>

                {formData.eventType && (
                  <div className="service-selection mt-4">
                    <label className="form-label">Select Primary Service</label>
                    <select 
                      name="service" 
                      value={formData.service} 
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">Choose a service...</option>
                      {formData.eventType === 'bridal' && (
                        <>
                          <option value="bridal-makeup">Bridal Makeup</option>
                          <option value="reception-glam">Reception Glam</option>
                          <option value="engagement-makeup">Engagement Makeup</option>
                        </>
                      )}
                      {formData.eventType === 'non-bridal' && (
                        <>
                          <option value="party-makeup">Party/Event Makeup</option>
                          <option value="photoshoot-glam">Photoshoot Glam</option>
                        </>
                      )}
                      {formData.eventType === 'class' && (
                        <>
                          <option value="1-on-1-class">1-on-1 Class</option>
                          <option value="group-class">Group Masterclass</option>
                        </>
                      )}
                    </select>
                  </div>
                )}

                {formData.service && (
                  <div className="addons-selection mt-4">
                    <label className="form-label">Add-ons (Optional)</label>
                    <div className="checkbox-group">
                      {['Hair Styling', 'Early Morning Start (Before 6AM)', 'Stay for Touch-ups'].map((addon) => (
                        <label key={addon} className="checkbox-label">
                          <input 
                            type="checkbox" 
                            checked={formData.addons.includes(addon)}
                            onChange={() => handleAddonChange(addon)}
                          />
                          <span className="checkmark"></span>
                          {addon}
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div className="form-actions mt-4 text-right">
                  <button 
                    className="btn btn-primary" 
                    onClick={nextStep}
                    disabled={!formData.service}
                  >
                    Next Step <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Date & Time */}
            {step === 2 && (
              <motion.div 
                key="step2"
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="form-step"
              >
                <h3 className="step-title">When & Where?</h3>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label"><Calendar size={16}/> Date</label>
                    <input 
                      type="date" 
                      name="date" 
                      value={formData.date} 
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label"><Clock size={16}/> Ready By Time</label>
                    <input 
                      type="time" 
                      name="time" 
                      value={formData.time} 
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="travel-section mt-4">
                  <label className="checkbox-label mb-2">
                    <input 
                      type="checkbox" 
                      name="travelRequired" 
                      checked={formData.travelRequired}
                      onChange={handleInputChange}
                    />
                    <span className="checkmark"></span>
                    I need the artist to travel to me
                  </label>
                  
                  {formData.travelRequired && (
                    <div className="form-group mt-2">
                      <label className="form-label"><MapPin size={16}/> Getting Ready Location</label>
                      <input 
                        type="text" 
                        name="location" 
                        placeholder="City or Hotel Name"
                        value={formData.location} 
                        onChange={handleInputChange}
                        className="form-input"
                      />
                    </div>
                  )}
                  {!formData.travelRequired && (
                    <p className="text-muted small mt-2">
                      * You will be coming to the Bella Artistry studio in Surrey, BC.
                    </p>
                  )}
                </div>

                <div className="form-actions mt-4">
                  <button className="btn btn-outline" onClick={prevStep}>Back</button>
                  <button 
                    className="btn btn-primary" 
                    onClick={nextStep}
                    disabled={!formData.date || !formData.time || (formData.travelRequired && !formData.location)}
                  >
                    Next Step <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Details */}
            {step === 3 && (
              <motion.div 
                key="step3"
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="form-step"
              >
                <h3 className="step-title">Your Details</h3>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input 
                      type="text" 
                      name="firstName" 
                      value={formData.firstName} 
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input 
                      type="text" 
                      name="lastName" 
                      value={formData.lastName} 
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group mt-3">
                  <label className="form-label">Additional Details or Questions</label>
                  <textarea 
                    name="details" 
                    rows="4" 
                    value={formData.details} 
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Tell us about your event, your desired look, or any allergies we should know about."
                  ></textarea>
                </div>

                <div className="form-actions mt-4">
                  <button className="btn btn-outline" onClick={prevStep}>Back</button>
                  <button 
                    className="btn btn-primary" 
                    onClick={nextStep}
                    disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                  >
                    Review Request <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Review */}
            {step === 4 && (
              <motion.div 
                key="step4"
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="form-step"
              >
                <h3 className="step-title">Review & Submit</h3>
                
                <div className="review-box">
                  <div className="review-section">
                    <h4>Service</h4>
                    <p><strong>Type:</strong> {formData.eventType.toUpperCase()}</p>
                    <p><strong>Service:</strong> {formData.service.replace('-', ' ')}</p>
                    {formData.addons.length > 0 && (
                      <p><strong>Add-ons:</strong> {formData.addons.join(', ')}</p>
                    )}
                  </div>
                  
                  <div className="review-section">
                    <h4>Logistics</h4>
                    <p><strong>Date:</strong> {formData.date}</p>
                    <p><strong>Ready By:</strong> {formData.time}</p>
                    <p><strong>Location:</strong> {formData.travelRequired ? formData.location : 'Studio in Surrey, BC'}</p>
                  </div>
                  
                  <div className="review-section">
                    <h4>Contact</h4>
                    <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Phone:</strong> {formData.phone}</p>
                  </div>
                </div>

                <div className="deposit-info">
                  <p><strong>Deposit Required:</strong> A non-refundable 50% deposit will be required to secure your date once we confirm availability.</p>
                </div>

                <div className="form-actions mt-4">
                  <button className="btn btn-outline" onClick={prevStep}>Edit Details</button>
                  <button className="btn btn-gold" onClick={handleSubmit}>
                    Submit Inquiry
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Booking;
