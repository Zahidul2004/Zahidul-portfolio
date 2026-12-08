import React from 'react';
import { GraduationCapIcon, MapPinIcon } from './Icons';

/*
 * Education Component
 * Clear and structured timeline card for Zahidul Islam's academic journey
 * at Metropolitan University, Sylhet.
 */
export default function Education() {
  const educationDetails = {
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'Metropolitan University',
    location: 'Sylhet, Bangladesh',
    batch: 'CSE 60th Batch',
    status: 'Currently Studying',
    coreSubjects: [
      'Structured Programming (C++)',
      'Data Structures & Algorithms',
      'Discrete Mathematics',
      'Database Management Systems',
      'Object Oriented Programming',
      'Software Engineering Fundamentals'
    ]
  };

  return (
    <section id="education" className="section">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-description">
            My formal university education and current undergraduate study.
          </p>
        </div>

        <div className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-description">
            My formal university education and current undergraduate study.
          </p>
        </div>

        {/* Education Timeline / Card */}
        <div className="education-card-wrapper">
          <div className="education-card">
            <div className="education-card-top">
              <div className="education-icon-box">
                <GraduationCapIcon size={28} />
              </div>

              <div className="education-main-info">
                <div className="education-meta-row">
                  <span className="education-batch-badge">Batch: {educationDetails.batch}</span>
                  <span className="status-badge badge-known">{educationDetails.status}</span>
                </div>
                <h3 className="education-degree">{educationDetails.degree}</h3>
                <h4 className="education-institution">{educationDetails.institution}</h4>
                <p className="education-location">
                  <MapPinIcon size={15} />
                  <span>{educationDetails.location}</span>
                </p>
              </div>
            </div>

            <div className="education-divider"></div>

            <div className="education-coursework">
              <h5 className="coursework-title">Relevant Academic Focus Areas</h5>
              <div className="coursework-grid">
                {educationDetails.coreSubjects.map((subject) => (
                  <div key={subject} className="coursework-item">
                    <span className="coursework-dot"></span>
                    <span>{subject}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
