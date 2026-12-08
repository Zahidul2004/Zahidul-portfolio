import React, { useState } from 'react';
import { MailIcon, GithubIcon, LinkedinIcon, ExternalLinkIcon } from './Icons';

/**
 * Contact Component
 * - Displays authentic placeholders for Email, GitHub, and LinkedIn
 * - Explains how to update them in the code
 * - Includes a frontend-only demo contact form with a transparent disclaimer
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  // Personal contact details
  const contactConfig = {
    email: 'zahidul2004isl@gmail.com',
    github: 'https://github.com/Zahidul2004',
    linkedin: 'https://www.linkedin.com/in/zahidul-islam-65a9a1371',
    location: 'Metropolitan University, Sylhet, Bangladesh'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    // Frontend demo only - no fake backend
    setDemoSubmitted(true);
    // Reset after 5 seconds
    setTimeout(() => {
      setDemoSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Contact</h2>
          <p className="section-description">
            Feel free to connect with me for academic discussions, collaborative learning, or feedback.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Methods Column */}
          <div className="contact-info-column">
            <div className="contact-card">
              <h3 className="contact-subtitle">Direct Communication</h3>
              <p className="contact-lead-text">
                You can reach out to me via email or connect with my profiles on GitHub and LinkedIn.
              </p>

              <div className="contact-links-list">
                {/* Email Item */}
                <div className="contact-method-item">
                  <div className="contact-icon-wrapper">
                    <MailIcon size={20} />
                  </div>
                  <div className="contact-method-content">
                    <span className="contact-label">Email Address</span>
                    <a href={`mailto:${contactConfig.email}`} className="contact-value-link">
                      {contactConfig.email}
                    </a>
                  </div>
                </div>

                {/* GitHub Item */}
                <div className="contact-method-item">
                  <div className="contact-icon-wrapper">
                    <GithubIcon size={20} />
                  </div>
                  <div className="contact-method-content">
                    <span className="contact-label">GitHub Profile</span>
                    <a 
                      href={contactConfig.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="contact-value-link"
                    >
                      <span>github.com/Zahidul2004</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  </div>
                </div>

                {/* LinkedIn Item */}
                <div className="contact-method-item">
                  <div className="contact-icon-wrapper">
                    <LinkedinIcon size={20} />
                  </div>
                  <div className="contact-method-content">
                    <span className="contact-label">LinkedIn Profile</span>
                    <a 
                      href={contactConfig.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="contact-value-link"
                    >
                      <span>linkedin.com/in/zahidul-islam-65a9a1371</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Academic Location Note */}
              <div className="academic-location-box">
                <p className="location-heading">Academic Department</p>
                <p className="location-text">
                  Department of Computer Science & Engineering<br />
                  Metropolitan University, Sylhet, Bangladesh
                </p>
              </div>
            </div>
          </div>

          {/* Contact Demo Form Column */}
          <div className="contact-form-column">
            <div className="contact-form-card">
              <div className="form-header-badge">
                <span className="badge-demo">Frontend Demo Only</span>
              </div>
              <h3 className="contact-subtitle">Send a Message</h3>
              <p className="form-disclaimer">
                This form demonstrates client-side form controls and React state management. No backend server is connected.
              </p>

              {demoSubmitted ? (
                <div className="demo-alert-success" role="status">
                  <div className="alert-icon-check">✓</div>
                  <div>
                    <h4 className="alert-title">Demo Form Handled</h4>
                    <p className="alert-desc">
                      Thank you, <strong>{formData.name || 'Visitor'}</strong>! This is a client-side demo. No backend or database is connected, so no real email was dispatched.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} className="contact-form" noValidate={false}>
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. johndoe@example.com"
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Question about CSE studies"
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Write your message here..."
                      required
                      className="form-input form-textarea"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    Send Message (Demo)
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
