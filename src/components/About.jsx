import React from 'react';

/**
 * About Component
 * Presents Zahidul Islam's background, academic status, and core interests
 * in a clean, legible dual-column layout.
 */
export default function About() {
  const quickFacts = [
    { label: 'Degree', value: 'B.Sc. in Computer Science & Engineering' },
    { label: 'University', value: 'Metropolitan University, Sylhet' },
    { label: 'Academic Batch', value: 'CSE 60th Batch' },
    { label: 'Primary Language', value: 'Bangla' },
    { label: 'English Proficiency', value: 'Basic to Intermediate' },
    { label: 'Location', value: 'Sylhet, Bangladesh' },
  ];

  const interestTags = [
    'Programming',
    'Data Structures & Algorithms',
    'Web Development',
    'Database Systems',
    'Software Engineering',
  ];

  return (
    <section id="about" className="section bg-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Background</span>
          <h2 className="section-title">Zahidul Me</h2>
          <p className="section-description">
            A brief introduction to my academic journey and personal growth.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text-column">
            <div className="about-card">
              <h3 className="about-subtitle">My Journey as a CSE Student</h3>
              <p className="about-paragraph">
                I'm Zahidul Islam, a Computer Science and Engineering student (60th Batch) at Metropolitan University,
                Sylhet. I am developing my knowledge of programming, data structures, algorithms, and database
                systems. I enjoy learning new technologies, solving problems, and improving my technical
                skills through practical projects. My goal is to become a skilled software professional
                through consistent learning and hands-on experience.
              </p>

              <div className="about-interests-box">
                <h4 className="interests-title">Core Areas of Interest</h4>
                <div className="tag-cloud">
                  {interestTags.map((interest) => (
                    <span key={interest} className="tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="about-facts-column">
            <div className="facts-card">
              <h3 className="facts-title">Quick Information</h3>
              <dl className="facts-list">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="fact-item">
                    <dt className="fact-label">{fact.label}</dt>
                    <dd className="fact-value">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
