import React, { useState } from 'react';
import ProjectModal from './ProjectModal';
import { ArrowRightIcon } from './Icons';

/**
 * Projects Component
 * Displays projects with authentic statuses:
 * - "In Progress", "Planned", "Learning"
 * Includes functional "View Details" modal interaction without fake external links.
 */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Web Development', 'Academic Concept', 'Problem Solving'];

  const projectsData = [
    {
      id: 'portfolio-website',
      title: 'Portfolio Website',
      category: 'Web Development',
      status: 'In Progress',
      description: 'A personal portfolio website built with React to present my profile, learning journey, and projects.',
      extendedDetails: 'Designed from the ground up as a university showcase. Focuses on modular React component architecture, responsive layout design, clean CSS styling without heavyweight dependencies, and strict accessibility standards.',
      technologies: ['React', 'JavaScript', 'CSS'],
      highlights: [
        'Single-page application layout with smooth navigation',
        'Fully responsive design spanning mobile to desktop',
        'Accessible modal dialogs and keyboard navigation',
        'Modular, maintainable component hierarchy'
      ],
      repoNote: 'Active development. The repository will be shared on GitHub once current iterations and documentation are completed.'
    },
    {
      id: 'student-management-system',
      title: 'Student Management System',
      category: 'Academic Concept',
      status: 'Planned',
      description: 'An academic project concept for organizing student information and basic records.',
      extendedDetails: 'Planned as a core semester project to apply object-oriented programming principles in C++ combined with foundational database concepts for structured data storage.',
      technologies: ['C++', 'Database Systems'],
      highlights: [
        'Planned CRUD operations (Create, Read, Update, Delete) for student records',
        'Data persistence using file handling or relational SQL database',
        'Menu-driven terminal interface with input validation',
        'Clean separation between data storage and business logic'
      ],
      repoNote: 'Concept and design phase. Code repository will be established when the implementation phase commences.'
    },
    {
      id: 'algorithm-practice',
      title: 'Algorithm Practice',
      category: 'Problem Solving',
      status: 'Learning',
      description: 'A collection of programming exercises focused on algorithms, problem-solving, and data structures.',
      extendedDetails: 'Ongoing hands-on problem solving repository aimed at mastering fundamental algorithms, time complexity analysis, and standard data structures like arrays, stacks, queues, and linked lists in C++.',
      technologies: ['C++', 'Data Structures', 'Algorithms'],
      highlights: [
        'Implementation of fundamental sorting and searching algorithms',
        'Custom implementations of stack, queue, and linked list data structures',
        'Basic Big-O time and space complexity evaluations',
        'Solutions to competitive programming and course assignment problems'
      ],
      repoNote: 'Personal learning archive. Selected clean solutions will be curated and published to GitHub.'
    }
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === selectedCategory);

  // Helper for status badge styling class
  const getStatusClass = (status) => {
    switch (status) {
      case 'In Progress':
        return 'badge-status-in-progress';
      case 'Planned':
        return 'badge-status-planned';
      case 'Learning':
        return 'badge-status-learning';
      default:
        return '';
    }
  };

  return (
    <section id="projects" className="section bg-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-eyebrow">Academic & Personal Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-description">
            Selected projects demonstrating my practical coding exercises and upcoming academic work.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="projects-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat} {cat === 'All' ? `(${projectsData.length})` : ''}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card-header">
                <span className="project-category">{project.category}</span>
                <span className={`status-badge ${getStatusClass(project.status)}`}>
                  {project.status}
                </span>
              </div>

              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>

              <div className="project-card-footer">
                <div className="project-tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn-project-action"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                >
                  <span>View Details</span>
                  <ArrowRightIcon size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </div>
    </section>
  );
}
