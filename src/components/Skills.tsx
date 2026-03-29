import React from 'react';
import { Palette, Server, Smartphone, Globe, GitBranch, Terminal, Cloud, Shield, Cpu, Layers } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Palette size={24} />,
      skills: [
        { name: "HTML/CSS", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "React", level: 80 },
        { name: "Tailwind CSS", level: 85 },
        { name: "TypeScript", level: 75 }
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Backend Development", 
      icon: <Server size={24} />,
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 75 },
        { name: "Python", level: 85 },
        { name: "MongoDB", level: 70 },
        { name: "REST APIs", level: 80 }
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Tools & Technologies",
      icon: <Terminal size={24} />,
      skills: [
        { name: "Git", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "Postman", level: 80 },
        { name: "Docker", level: 65 },
        { name: "AWS", level: 60 }
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Core Concepts",
      icon: <Cpu size={24} />,
      skills: [
        { name: "Data Structures", level: 85 },
        { name: "Algorithms", level: 80 },
        { name: "OOP", level: 85 },
        { name: "Database Design", level: 75 },
        { name: "System Design", level: 70 }
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  const additionalSkills = [
    { icon: <Smartphone size={20} />, name: "Responsive Design" },
    { icon: <Globe size={20} />, name: "Web Performance" },
    { icon: <Cloud size={20} />, name: "Cloud Computing" },
    { icon: <Shield size={20} />, name: "Security Best Practices" },
    { icon: <GitBranch size={20} />, name: "Version Control" },
    { icon: <Layers size={20} />, name: "API Development" }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary-800/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Technical Skills</span>
          </h2>
          <p className="text-secondary-300 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and the technologies I work with
          </p>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="glass-morphism p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105 scroll-animate"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white mr-4`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary-100">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="scroll-animate"
                    style={{ animationDelay: `${categoryIndex * 0.1 + skillIndex * 0.05}s` }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-secondary-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-primary-400 text-sm font-medium">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-secondary-700 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out transform origin-left`}
                        style={{
                          transform: `scaleX(${skill.level / 100})`,
                          transitionDelay: `${categoryIndex * 100 + skillIndex * 50}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="scroll-animate">
          <h3 className="text-2xl font-semibold text-secondary-100 mb-8 text-center">
            Additional Expertise
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {additionalSkills.map((skill, index) => (
              <div
                key={index}
                className="glass-morphism p-4 rounded-xl text-center hover:bg-white/10 transition-all duration-300 transform hover:scale-105 scroll-animate"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="text-primary-400 mb-2 flex justify-center">
                  {skill.icon}
                </div>
                <p className="text-secondary-300 text-sm font-medium">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Path */}
        <div className="mt-16 text-center scroll-animate">
          <h3 className="text-2xl font-semibold text-secondary-100 mb-6">
            Currently Learning
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Next.js", "GraphQL", "Kubernetes", 
              "Machine Learning", "Web3", "Rust"
            ].map((tech, index) => (
              <div
                key={index}
                className="px-4 py-2 glass-morphism rounded-full text-sm text-secondary-300 hover:bg-primary-600/20 transition-colors duration-300 scroll-animate"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                🚀 {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
