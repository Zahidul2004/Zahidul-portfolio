import React from 'react';
import { ArrowUpIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons';

/**
 * Footer Component
 * - Displays copyright notice & CSE 60th Batch
 * - Direct links to GitHub, LinkedIn, and Email
 * - Functional "Back to Top" button
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-left">
          <p className="footer-copy">
            &copy; 2026 Zahidul Islam. Built with React.
          </p>
          <p className="footer-subtext">
            B.Sc. in Computer Science & Engineering (60th Batch) &middot; Metropolitan University, Sylhet
          </p>
          <div className="footer-social-links" style={{ display: 'flex', gap: '14px', marginTop: '10px' }}>
            <a 
              href="https://github.com/Zahidul2004" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-value-link"
              title="GitHub Profile"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem' }}
            >
              <GithubIcon size={16} /> GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/zahidul-islam-65a9a1371" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-value-link"
              title="LinkedIn Profile"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem' }}
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a 
              href="mailto:zahidul2004isl@gmail.com" 
              className="contact-value-link"
              title="Send Email"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem' }}
            >
              <MailIcon size={16} /> Email
            </a>
          </div>
        </div>

        <div className="footer-right">
          <button
            type="button"
            onClick={scrollToTop}
            className="back-to-top-btn"
            aria-label="Scroll back to top of the page"
          >
            <span>Back to Top</span>
            <ArrowUpIcon size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
