import React from 'react';
import { ExternalLink, Github, Play, Code } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Hand Cricket Game",
      description: "An interactive hand cricket game built with Python featuring intelligent AI opponent, score tracking, and engaging gameplay mechanics.",
      technologies: ["Python", "Pygame", "AI Logic", "Game Development"],
      features: [
        "Interactive CLI interface",
        "AI-powered opponent",
        "Score tracking system",
        "Innings management"
      ],
      github: "https://github.com/Sanjaygv0410/hand-cricket",
      demo: null,
      type: "game",
      status: "completed"
    },
    {
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website built with HTML, CSS, and JavaScript featuring smooth animations and professional design.",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      features: [
        "Modern UI/UX design",
        "Smooth animations",
        "Mobile responsive",
        "Optimized performance"
      ],
      github: "https://github.com/Sanjaygv0410/portfolio",
      demo: "https://sanjayraam.dev",
      type: "web",
      status: "completed"
    },
    {
      title: "Task Management App",
      description: "A full-stack task management application with user authentication, real-time updates, and collaborative features.",
      technologies: ["React", "Node.js", "MongoDB", "Express.js"],
      features: [
        "User authentication",
        "Real-time collaboration",
        "Task categorization",
        "Progress tracking"
      ],
      github: "https://github.com/Sanjaygv0410/task-manager",
      demo: null,
      type: "web",
      status: "in-progress"
    },
    {
      title: "Weather Dashboard",
      description: "A weather dashboard that provides real-time weather information, forecasts, and interactive weather maps.",
      technologies: ["JavaScript", "API Integration", "Charts.js", "CSS"],
      features: [
        "Real-time weather data",
        "7-day forecast",
        "Interactive maps",
        "Location search"
      ],
      github: "https://github.com/Sanjaygv0410/weather-dashboard",
      demo: "https://weather.sanjayraam.dev",
      type: "web",
      status: "completed"
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'game':
        return <Play size={20} />;
      case 'web':
        return <Code size={20} />;
      default:
        return <Code size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in-progress':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-secondary-300 max-w-2xl mx-auto">
            A showcase of my recent work and personal projects that demonstrate my skills and passion for development
          </p>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-morphism rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:scale-105 hover:shadow-xl scroll-animate"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Header */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-primary-600/20 rounded-lg text-primary-400 mr-3">
                      {getTypeIcon(project.type)}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-secondary-100">
                        {project.title}
                      </h3>
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(project.status)} mt-1`}>
                        {project.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-secondary-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-600/20 text-primary-300 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Features */}
              <div className="p-6 border-b border-white/10">
                <h4 className="text-sm font-semibold text-secondary-100 mb-3">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-secondary-300"
                    >
                      <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project Actions */}
              <div className="p-6">
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 glass-morphism rounded-lg text-primary-400 hover:bg-primary-600/20 transition-colors duration-300"
                  >
                    <Github size={18} className="mr-2" />
                    Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-300"
                    >
                      <ExternalLink size={18} className="mr-2" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 scroll-animate">
          <h3 className="text-2xl font-semibold text-secondary-100 mb-4">
            Want to see more?
          </h3>
          <p className="text-secondary-300 mb-8">
            Check out my GitHub for more projects and contributions
          </p>
          <a
            href="https://github.com/Sanjaygv0410"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            <Github size={20} className="mr-2" />
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
