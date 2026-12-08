import React, { useState, useEffect } from 'react';
import { MenuIcon, CloseIcon, SunIcon, MoonIcon, FileTextIcon } from './Icons';

/**
 * Navbar Component
 * - Displays brand name "Zahidul Islam"
 * - Provides navigation links to all key sections
 * - Theme toggle switch (Dark / Light mode) with persistence
 * - Includes a clean mobile toggle menu with accessibility
 * - Smooth scroll behavior
 */
export default function Navbar({ onOpenResume }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Theme state: defaults to saved preference or system preference
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Navigation items array for clean, maintainable rendering
  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  // Detect scroll position to add header shadow and track active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detector based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
      const scrollPos = window.scrollY + 100;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // Handle smooth scroll navigation
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(targetId);
      setIsMenuOpen(false);
      window.history.pushState(null, '', href);
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo / Name */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="navbar-brand"
          aria-label="Zahidul Islam - Return to top"
        >
          <span className="brand-avatar-badge">ZI</span>
          <span className="brand-name">Zahidul Islam</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={item.label} className="nav-item">
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="navbar-extra-actions">
            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <MoonIcon size={18} /> : <SunIcon size={18} />}
            </button>

            {/* Resume Button */}
            {onOpenResume && (
              <button
                type="button"
                className="btn-nav-resume"
                onClick={onOpenResume}
                aria-label="Open Resume modal"
              >
                <FileTextIcon size={15} />
                <span>CV</span>
              </button>
            )}
          </div>
        </nav>

        {/* Mobile Actions: Theme toggle + Hamburger */}
        <div className="mobile-actions-wrapper">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <MoonIcon size={18} /> : <SunIcon size={18} />}
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div 
        id="mobile-navigation"
        className={`mobile-nav-menu ${isMenuOpen ? 'open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className="mobile-nav-list">
          {navItems.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <li key={item.label} className="mobile-nav-item">
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                  tabIndex={isMenuOpen ? 0 : -1}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
          {onOpenResume && (
            <li className="mobile-nav-item">
              <button
                type="button"
                className="mobile-nav-link mobile-nav-resume"
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenResume();
                }}
              >
                <FileTextIcon size={18} />
                <span>View Full CV / Resume</span>
              </button>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}

