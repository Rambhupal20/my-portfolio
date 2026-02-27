import React from 'react';
import './Contact.css';
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPhoneAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2 className="contact-heading">Get In Touch</h2>
        
        <div className="contact-wrapper">
          {/* Left Side: Contact Info */}
          <div className="contact-info">
            <h3>Let's Collaborate</h3>
            <p>I am currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
            
            <div className="info-items">
              {/* Email with mailto: link */}
              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <a href="mailto:rambhupalreddyp102@gmail.com" className="contact-link">
                  rambhupalreddyp102@gmail.com
                </a>
              </div>
              
              {/* Phone with tel: link */}
              <div className="info-item">
                <FaPhoneAlt className="info-icon" />
                <a href="tel:+917780626401" className="contact-link " >
                  +91 7780626401 
                </a>
              </div>

              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <span>Anantapur, India</span>
              </div>
            </div>

            <div className="social-links">
              <a href="https://github.com/Rambhupal20" target="_blank" rel="noreferrer"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/putluru-reddy/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;