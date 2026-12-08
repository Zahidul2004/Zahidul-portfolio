import React from 'react';
import { ArrowRightIcon, MailIcon, MapPinIcon, GraduationCapIcon, FileTextIcon } from './Icons';

/**
 * Hero Component
 * - Small label: "CSE STUDENT · BATCH 59"
 * - Main heading: "Hi, I'm Zahidul Islam."
 * - Supporting text: Computer Science & Engineering student at Metropolitan University
 * - Actionable buttons: "Explore My Work", "Contact Me", & "View Resume"
 * - Clean initial-based avatar ("ZI")
 */
export default function Hero({ onOpenResume }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          {/* Batch badge */}
          <div className="hero-badge">
            <span className="badge-dot" aria-hidden="true"></span>
            <span>CSE STUDENT &middot; 60TH BATCH</span>
          </div>

          {/* Main Heading */}
          <h1 className="hero-title">
            Hi, I'm <span className="text-accent">Zahidul Islam</span>.
          </h1>

          {/* Supporting text */}
          <p className="hero-subtitle">
            I'm a Computer Science and Engineering student (60th Batch) at Metropolitan University, 
            interested in programming, problem-solving, and building useful digital experiences.
          </p>

          {/* Quick info metadata pills */}
          <div className="hero-meta">
            <span className="meta-pill">
              <GraduationCapIcon size={16} /> Metropolitan University, Sylhet
            </span>
            <span className="meta-pill">
              <MapPinIcon size={16} /> Bangladesh
            </span>
          </div>

          {/* Action buttons */}
          <div className="hero-actions">
            <button 
              type="button"
              onClick={() => scrollToSection('projects')}
              className="btn btn-primary"
            >
              <span>Explore My Work</span>
              <ArrowRightIcon size={16} />
            </button>
            <button 
              type="button"
              onClick={() => scrollToSection('contact')}
              className="btn btn-secondary"
            >
              <MailIcon size={16} />
              <span>Contact Me</span>
            </button>
            <button 
              type="button"
              onClick={onOpenResume}
              className="btn btn-resume"
              aria-label="View Zahidul's Resume"
            >
              <FileTextIcon size={16} />
              <span>View Resume</span>
            </button>
          </div>
        </div>

        {/* Profile Avatar Graphic with Real Photo */}
        <div className="hero-avatar-wrapper" aria-label="Profile Avatar">
          <div className="hero-avatar-card">
            <div className="avatar-image-frame">
              <img 
                src="/zahidul.png" 
                alt="Zahidul Islam  - CSE Student" 
                className="avatar-photo"
                loading="eager"
              />
            </div>
            <div className="avatar-details">
              <p className="avatar-name">Zahidul Islam</p>
              <p className="avatar-role">B.Sc. in CSE Student &middot; 60th Batch</p>
              <span className="avatar-status">
                <span className="status-indicator"></span> Actively Learning &amp; Building
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
