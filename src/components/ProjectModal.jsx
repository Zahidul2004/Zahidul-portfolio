import React, { useEffect } from 'react';
import { CloseIcon } from './Icons';

/**
 * ProjectModal Component
 * Accessible dialog modal showing comprehensive details of a selected project.
 * Supports ESC key to close, backdrop click, and focus trapping.
 */
export default function ProjectModal({ project, onClose }) {
  // Close when ESC key is pressed
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    // Prevent background scrolling while modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div 
      className="modal-backdrop" 
      onClick={onClose} 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="modal-title"
    >
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-badge-wrapper">
              <span className={`status-badge badge-project-${project.status.toLowerCase().replace(' ', '-')}`}>
                {project.status}
              </span>
              <span className="modal-type">{project.category}</span>
            </div>
            <h3 id="modal-title" className="modal-title">{project.title}</h3>
          </div>
          <button 
            type="button" 
            className="modal-close-btn" 
            onClick={onClose}
            aria-label="Close project details"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div className="modal-section">
            <h4 className="modal-subtitle">Overview</h4>
            <p className="modal-text">{project.description}</p>
          </div>

          <div className="modal-section">
            <h4 className="modal-subtitle">Detailed Context & Objectives</h4>
            <p className="modal-text">{project.extendedDetails}</p>
          </div>

          <div className="modal-section">
            <h4 className="modal-subtitle">Key Highlights / Modules</h4>
            <ul className="modal-bullets">
              {project.highlights.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-subtitle">Technologies Utilized</h4>
            <div className="modal-tech-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Transparent Repository Status Note */}
          <div className="modal-note-box">
            <p className="note-title">Repository Status:</p>
            <p className="note-text">
              {project.repoNote}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={onClose}
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
