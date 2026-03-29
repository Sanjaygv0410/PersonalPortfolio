import React, { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero: React.FC = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = [
    'Full Stack Developer',
    'Computer Science Student',
    'Problem Solver',
    'Tech Enthusiast'
  ];
  
  const currentRole = roles[textIndex];

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentRole.length) {
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % roles.length);
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, currentRole, roles.length]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-secondary-900 to-secondary-900"></div>
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-600/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/20 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-600/10 rounded-full filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="animate-fadeInUp">
          {/* Greeting */}
          <p className="text-primary-400 text-lg font-medium mb-4 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            Hello, I'm
          </p>
          
          {/* Name */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            <span className="gradient-text">Sanjayraam GV</span>
          </h1>
          
          {/* Typing Animation */}
          <div className="h-8 mb-6 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-secondary-300 font-medium">
              {currentRole.substring(0, charIndex)}
              <span className="animate-pulse">|</span>
            </h2>
          </div>
          
          {/* Location */}
          <p className="text-secondary-400 text-lg mb-8 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
            📍 Chennai, India
          </p>
          
          {/* Description */}
          <p className="text-secondary-300 text-lg max-w-2xl mx-auto mb-12 animate-fadeInUp" style={{ animationDelay: '1s' }}>
            Passionate Computer Science student with a love for building innovative web applications. 
            I specialize in creating elegant solutions to complex problems.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeInUp" style={{ animationDelay: '1.2s' }}>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary-600/25"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 glass-morphism text-primary-400 font-medium rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-primary-600/10"
            >
              Get In Touch
            </button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-16 animate-fadeInUp" style={{ animationDelay: '1.4s' }}>
            <a
              href="https://github.com/Sanjaygv0410"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-400 hover:text-primary-400 transition-all duration-300 transform hover:scale-110"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/sanjayraam-g-v-260535312/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-400 hover:text-primary-400 transition-all duration-300 transform hover:scale-110"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:sanjaygv0410@gmail.com"
              className="text-secondary-400 hover:text-primary-400 transition-all duration-300 transform hover:scale-110"
            >
              <Mail size={24} />
            </a>
            <a
              href="#resume"
              className="text-secondary-400 hover:text-primary-400 transition-all duration-300 transform hover:scale-110"
            >
              <Download size={24} />
            </a>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="animate-bounce mt-16">
          <button
            onClick={() => scrollToSection('about')}
            className="text-secondary-400 hover:text-primary-400 transition-colors duration-300"
          >
            <ArrowDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
