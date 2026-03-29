import React from 'react';
import { Code, Database, Globe, Zap } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: "Clean Code",
      description: "Writing maintainable and scalable code with best practices"
    },
    {
      icon: <Database size={24} />,
      title: "Problem Solving",
      description: "Analytical approach to solving complex technical challenges"
    },
    {
      icon: <Globe size={24} />,
      title: "Full Stack",
      description: "End-to-end development from frontend to backend"
    },
    {
      icon: <Zap size={24} />,
      title: "Fast Learner",
      description: "Quickly adapting to new technologies and frameworks"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <div className="scroll-animate-left">
            <h3 className="text-2xl font-semibold text-secondary-100 mb-6">
              Computer Science Student & Aspiring Full Stack Developer
            </h3>
            
            <p className="text-secondary-300 mb-6 leading-relaxed">
              I'm a passionate Computer Science student based in Chennai, India, with a strong foundation in 
              programming and a keen interest in building innovative web applications. My journey in tech 
              started with curiosity about how things work on the internet, and has evolved into a deep 
              passion for creating digital solutions that make a difference.
            </p>
            
            <p className="text-secondary-300 mb-6 leading-relaxed">
              I specialize in modern web technologies and enjoy working on projects that challenge me to 
              learn and grow. Whether it's developing a responsive frontend or building a robust backend, 
              I approach every project with enthusiasm and attention to detail.
            </p>
            
            <p className="text-secondary-300 mb-8 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source 
              projects, or working on personal projects that push the boundaries of what I can create.
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">2+</div>
                <div className="text-sm text-secondary-400">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">10+</div>
                <div className="text-sm text-secondary-400">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">5+</div>
                <div className="text-sm text-secondary-400">Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">100%</div>
                <div className="text-sm text-secondary-400">Dedication</div>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 scroll-animate-right">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="glass-morphism p-6 rounded-xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-primary-400 mb-4">
                  {highlight.icon}
                </div>
                <h4 className="text-lg font-semibold text-secondary-100 mb-2">
                  {highlight.title}
                </h4>
                <p className="text-secondary-400 text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies I'm working with */}
        <div className="mt-16 scroll-animate">
          <h3 className="text-2xl font-semibold text-secondary-100 mb-8 text-center">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 
              'HTML/CSS', 'Tailwind CSS', 'Git', 'MongoDB', 'Express.js'
            ].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 glass-morphism rounded-full text-sm text-secondary-300 hover:bg-primary-600/20 transition-colors duration-300"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
