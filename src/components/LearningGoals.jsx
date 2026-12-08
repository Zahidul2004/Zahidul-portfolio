import React from 'react';
import { BookOpenIcon, CheckCircleIcon } from './Icons';

/**
 * LearningGoals Component
 * Highlights current areas of focus and ongoing learning roadmap.
 * Simple, minimalist, and authentic to a growing CSE student.
 */
export default function LearningGoals() {
  const learningItems = [
    {
      title: 'React & Modern Frontend',
      description: 'Building single-page component-driven applications with React hooks, responsive layouts, and clean CSS.'
    },
    {
      title: 'Data Structures & Algorithms',
      description: 'Strengthening problem-solving skills, mastering trees, graphs, dynamic programming, and complexity optimization.'
    },
    {
      title: 'Database Management Systems',
      description: 'Deepening knowledge of relational database schema design, normalization, indexing, and SQL queries.'
    },
    {
      title: 'Software Development Fundamentals',
      description: 'Learning software engineering principles, clean code practices, modular design, and Git version control workflows.'
    }
  ];

  return (
    <section className="section bg-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Academic Roadmap</span>
          <h2 className="section-title">Currently Learning</h2>
          <p className="section-description">
            Key areas and disciplines I am actively pursuing to grow as a software engineer.
          </p>
        </div>

        <div className="learning-grid">
          {learningItems.map((item, index) => (
            <div key={index} className="learning-card">
              <div className="learning-card-header">
                <span className="learning-index">0{index + 1}</span>
                <h3 className="learning-title">{item.title}</h3>
              </div>
              <p className="learning-description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
