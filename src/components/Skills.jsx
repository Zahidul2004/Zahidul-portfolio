import React from 'react';
import { CodeIcon, CpuIcon, DatabaseIcon, WrenchIcon, BookOpenIcon } from './Icons';

/**
 * Skills Component
 * Categorized technical skills reflecting authentic student progress.
 * Clearly separates known skills from technologies currently being learned.
 * No deceptive percentages or fake skill bars.
 */
export default function Skills() {
  const skillCategories = [
    {
      id: 'programming',
      title: 'Programming Languages',
      icon: <CodeIcon size={20} className="category-icon" />,
      description: 'Foundational languages used for coursework and algorithmic problem solving.',
      skills: [
        { name: 'C++', status: 'Known', note: 'Primary problem-solving language' },
        { name: 'Python', status: 'Learning', note: 'Currently learning basics' }
      ]
    },
    {
      id: 'cs-fundamentals',
      title: 'CS Fundamentals',
      icon: <CpuIcon size={20} className="category-icon" />,
      description: 'Core concepts fundamental to software development and computer science.',
      skills: [
        { name: 'Data Structures', status: 'Known', note: 'Arrays, Linked Lists, Stacks, Queues' },
        { name: 'Algorithms', status: 'Known', note: 'Sorting, Searching, Complexity basics' }
      ]
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      icon: <BookOpenIcon size={20} className="category-icon" />,
      description: 'Modern front-end web technologies for building responsive user interfaces.',
      skills: [
        { name: 'HTML5', status: 'Known', note: 'Semantic page structure' },
        { name: 'CSS3', status: 'Known', note: 'Flexbox, Grid, Responsive layouts' },
        { name: 'JavaScript (ES6+)', status: 'Known', note: 'DOM, functions, modern syntax' },
        { name: 'React.js', status: 'Learning', note: 'Components, state, hooks' }
      ]
    },
    {
      id: 'database',
      title: 'Database Systems',
      icon: <DatabaseIcon size={20} className="category-icon" />,
      description: 'Relational database concepts and structured query language.',
      skills: [
        { name: 'DBMS Concepts', status: 'Academic', note: 'Academic curriculum' },
        { name: 'SQL', status: 'Academic', note: 'Queries, schema design basics' }
      ]
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      icon: <WrenchIcon size={20} className="category-icon" />,
      description: 'Version control systems and developer workflow tools.',
      skills: [
        { name: 'Git', status: 'Learning', note: 'Basic commands and version tracking' },
        { name: 'GitHub', status: 'Learning', note: 'Repository hosting and collaboration' }
      ]
    }
  ];

  // Helper function to render a status badge
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'Known':
        return <span className="status-badge badge-known">Known</span>;
      case 'Learning':
        return <span className="status-badge badge-learning">Currently Learning</span>;
      case 'Academic':
        return <span className="status-badge badge-academic">Academic Study</span>;
      default:
        return null;
    }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header">
          <span className="section-eyebrow">Technical Competencies</span>
          <h2 className="section-title">Skills & Knowledge</h2>
          <p className="section-description">
            An honest overview of my technical abilities and current learning curriculum.
          </p>
        </div>

        {/* Legend */}
        <div className="skills-legend" aria-label="Skill status guide">
          <div className="legend-item">
            <span className="legend-badge badge-known">Known</span>
            <span className="legend-text">Practiced & applied</span>
          </div>
          <div className="legend-item">
            <span className="legend-badge badge-learning">Currently Learning</span>
            <span className="legend-text">In active study</span>
          </div>
          <div className="legend-item">
            <span className="legend-badge badge-academic">Academic Study</span>
            <span className="legend-text">University coursework</span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.id} className="skill-category-card">
              <div className="category-header">
                {category.icon}
                <div>
                  <h3 className="category-title">{category.title}</h3>
                  <p className="category-desc">{category.description}</p>
                </div>
              </div>

              <ul className="skills-list">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    <div className="skill-item-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-note">{skill.note}</span>
                    </div>
                    {renderStatusBadge(skill.status)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
