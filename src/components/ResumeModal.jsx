import React, { useEffect } from 'react';
import { CloseIcon, GraduationCapIcon, MailIcon, MapPinIcon, GithubIcon, LinkedinIcon, CheckCircleIcon } from './Icons';

/**
 * ResumeModal Component
 * Interactive CV modal displaying Zahidul Islam's academic CV.
 * Offers print/download trigger and clean structured presentation.
 */
export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="modal-backdrop" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div 
        className="modal-content resume-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div>
            <span className="section-eyebrow">Curriculum Vitae</span>
            <h3 id="resume-modal-title" className="modal-title">Zahidul Islam - Profile & Resume</h3>
          </div>
          <button 
            type="button" 
            className="modal-close-btn" 
            onClick={onClose}
            aria-label="Close CV modal"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {/* CV Body */}
        <div className="modal-body resume-body">
          {/* Header Summary */}
          <div className="resume-header-block">
            <h4 className="resume-name">ZAHIDUL ISLAM</h4>
            <p className="resume-tagline">Undergraduate Student &middot; B.Sc. in Computer Science & Engineering</p>
            <div className="resume-contact-row">
              <span><MailIcon size={14} /> zahidul2004isl@gmail.com</span>
              <span><MapPinIcon size={14} /> Sylhet, Bangladesh</span>
              <span><GraduationCapIcon size={14} /> Metropolitan University (60th Batch)</span>
            </div>
            <div className="resume-contact-row" style={{ marginTop: '8px' }}>
              <a href="https://github.com/Zahidul2004" target="_blank" rel="noopener noreferrer" className="contact-value-link" style={{ fontSize: '0.8125rem' }}>
                GitHub: github.com/Zahidul2004
              </a>
              <a href="https://www.linkedin.com/in/zahidul-islam-65a9a1371" target="_blank" rel="noopener noreferrer" className="contact-value-link" style={{ fontSize: '0.8125rem' }}>
                LinkedIn: linkedin.com/in/zahidul-islam-65a9a1371
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="resume-section">
            <h5 className="resume-heading">EDUCATION</h5>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Bachelor of Science in Computer Science & Engineering</strong>
                <span className="resume-date">2024 – Present</span>
              </div>
              <p className="resume-sub">Metropolitan University, Sylhet, Bangladesh &middot; CSE 60th Batch</p>
              <p className="resume-detail">
                Key Coursework: Structured Programming (C++), Object-Oriented Programming, Data Structures & Algorithms, Database Management Systems, Discrete Mathematics.
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="resume-section">
            <h5 className="resume-heading">TECHNICAL SKILLS</h5>
            <div className="resume-skills-grid">
              <div>
                <strong>Programming:</strong> C++, Python (Basic), JavaScript (ES6+)
              </div>
              <div>
                <strong>Web Frontend:</strong> React.js, HTML5, CSS3 (Flexbox/Grid, Responsive Design)
              </div>
              <div>
                <strong>Databases & Concepts:</strong> DBMS, SQL, Data Structures & Algorithms, OOP
              </div>
              <div>
                <strong>Tools & Workflow:</strong> Git, GitHub, Vite, VS Code
              </div>
            </div>
          </div>

          {/* Academic Projects */}
          <div className="resume-section">
            <h5 className="resume-heading">ACADEMIC & PERSONAL PROJECTS</h5>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Personal Portfolio Web App</strong>
                <span className="resume-date">2026</span>
              </div>
              <p className="resume-detail">
                Designed a responsive single-page portfolio using React and modern CSS. Implemented modular components, modal dialogs, accessible navigation, and dark/light mode toggle.
              </p>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Student Management System (Concept & Academic Lab)</strong>
                <span className="resume-date">2025</span>
              </div>
              <p className="resume-detail">
                C++ project utilizing OOP concepts (inheritance, polymorphism, file handling) for student record storage, retrieval, and updates.
              </p>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Data Structures & Algorithm Implementations</strong>
                <span className="resume-date">Ongoing</span>
              </div>
              <p className="resume-detail">
                Implemented linked lists, stacks, queues, and fundamental sorting/searching algorithms in C++ with time and space complexity evaluations.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer resume-footer">
          <button 
            type="button" 
            className="btn btn-primary"
            onClick={handlePrint}
          >
            <span>Print / Save as PDF</span>
          </button>
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
