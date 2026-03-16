import React, { useState, useEffect } from 'react';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full bg-dark-primary/95 backdrop-blur-md z-50 py-4 border-b border-white/10 transition-all duration-300 ${scrolled ? 'shadow-lg' : ''}`}>
      <div className="container flex justify-between items-center">
        <h2 className="text-accent-blue text-2xl font-bold">MSA</h2>
        <div className="hidden md:flex gap-8">
          <a href="#home" className="text-white hover:text-accent-blue transition-colors duration-300 font-medium">Home</a>
          <a href="#about" className="text-white hover:text-accent-blue transition-colors duration-300 font-medium">About</a>
          <a href="#education" className="text-white hover:text-accent-blue transition-colors duration-300 font-medium">Education</a>
          <a href="#skills" className="text-white hover:text-accent-blue transition-colors duration-300 font-medium">Skills</a>
          <a href="#experience" className="text-white hover:text-accent-blue transition-colors duration-300 font-medium">Experience</a>
          <a href="#projects" className="text-white hover:text-accent-blue transition-colors duration-300 font-medium">Projects</a>
          <a href="#achievements" className="text-white hover:text-accent-blue transition-colors duration-300 font-medium">Achievements</a>
          <a href="#contact" className="text-white hover:text-accent-blue transition-colors duration-300 font-medium">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
