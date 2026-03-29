import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const Education: React.FC = () => {
  const education = [
    {
      degree: "Bachelor of Computer Science",
      institution: "University Name",
      location: "Chennai, India",
      period: "2021 - 2025 (Expected)",
      status: "ongoing",
      achievements: [
        "GPA: 8.5/10",
        "Dean's List Recipient",
        "Active member of Coding Club",
        "Participated in Hackathons"
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Web Development",
        "Machine Learning",
        "Software Engineering"
      ]
    }
  ];

  const certifications = [
    {
      name: "Full Stack Web Development",
      issuer: "Coursera",
      date: "2023",
      credential: "Verified Certificate"
    },
    {
      name: "Python Programming",
      issuer: "edX",
      date: "2022",
      credential: "Verified Certificate"
    },
    {
      name: "React Development",
      issuer: "Udemy",
      date: "2023",
      credential: "Certificate of Completion"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'completed':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary-800/50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Education & Certifications</span>
          </h2>
          <p className="text-secondary-300 max-w-2xl mx-auto">
            My academic background and professional certifications that shape my technical expertise
          </p>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Education */}
          <div className="lg:col-span-2">
            <div className="glass-morphism rounded-2xl p-8 scroll-animate-left">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className="p-3 bg-primary-600/20 rounded-lg text-primary-400 mr-4">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-secondary-100">
                      {education[0].degree}
                    </h3>
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full border mt-2 ${getStatusColor(education[0].status)}`}>
                      Currently Pursuing
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-sm font-semibold text-secondary-400 mb-2">
                    Institution
                  </h4>
                  <p className="text-secondary-200 font-medium">
                    {education[0].institution}
                  </p>
                  <p className="text-secondary-400 text-sm">
                    📍 {education[0].location}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-secondary-400 mb-2">
                    Duration
                  </h4>
                  <div className="flex items-center text-secondary-200">
                    <Calendar size={16} className="mr-2" />
                    {education[0].period}
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-secondary-400 mb-3 flex items-center">
                  <Award size={16} className="mr-2" />
                  Achievements
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {education[0].achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="flex items-center text-sm text-secondary-300"
                    >
                      <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-3"></div>
                      {achievement}
                    </div>
                  ))}
                </div>
              </div>

              {/* Relevant Coursework */}
              <div>
                <h4 className="text-sm font-semibold text-secondary-400 mb-3 flex items-center">
                  <BookOpen size={16} className="mr-2" />
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {education[0].coursework.map((course, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-secondary-700/50 text-secondary-300 text-xs font-medium rounded-full"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-1">
            <div className="glass-morphism rounded-2xl p-6 scroll-animate-right">
              <h3 className="text-lg font-semibold text-secondary-100 mb-6 flex items-center">
                <Award size={20} className="mr-2 text-primary-400" />
                Certifications
              </h3>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="p-4 bg-secondary-700/30 rounded-lg hover:bg-secondary-700/50 transition-colors duration-300"
                  >
                    <h4 className="text-sm font-semibold text-secondary-100 mb-1">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-primary-400 mb-2">
                      {cert.issuer}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-secondary-400">
                        {cert.date}
                      </span>
                      <span className="text-xs text-secondary-500">
                        {cert.credential}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Learning Stats */}
              <div className="mt-6 p-4 bg-primary-600/10 rounded-lg border border-primary-500/20">
                <h4 className="text-sm font-semibold text-primary-400 mb-3">
                  Continuous Learning
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-secondary-300">Courses Completed</span>
                    <span className="text-xs font-semibold text-primary-400">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-secondary-300">Learning Hours</span>
                    <span className="text-xs font-semibold text-primary-400">500+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-secondary-300">Skills Acquired</span>
                    <span className="text-xs font-semibold text-primary-400">20+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Development Timeline */}
        <div className="mt-16 scroll-animate">
          <h3 className="text-2xl font-semibold text-secondary-100 mb-8 text-center">
            Learning Journey
          </h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary-600/30"></div>
            
            <div className="space-y-8">
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="glass-morphism p-4 rounded-lg inline-block">
                    <h4 className="font-semibold text-secondary-100">Started Programming</h4>
                    <p className="text-sm text-secondary-400">Python & C basics</p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-secondary-900"></div>
                <div className="flex-1 pl-8">
                  <span className="text-sm text-secondary-400">2021</span>
                </div>
              </div>

              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <span className="text-sm text-secondary-400">2022</span>
                </div>
                <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-secondary-900"></div>
                <div className="flex-1 pl-8">
                  <div className="glass-morphism p-4 rounded-lg inline-block">
                    <h4 className="font-semibold text-secondary-100">Web Development</h4>
                    <p className="text-sm text-secondary-400">HTML, CSS, JavaScript</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="glass-morphism p-4 rounded-lg inline-block">
                    <h4 className="font-semibold text-secondary-100">Full Stack Journey</h4>
                    <p className="text-sm text-secondary-400">React, Node.js, Databases</p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-secondary-900"></div>
                <div className="flex-1 pl-8">
                  <span className="text-sm text-secondary-400">2023</span>
                </div>
              </div>

              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <span className="text-sm text-secondary-400">Present</span>
                </div>
                <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-secondary-900 animate-pulse"></div>
                <div className="flex-1 pl-8">
                  <div className="glass-morphism p-4 rounded-lg inline-block">
                    <h4 className="font-semibold text-secondary-100">Advanced Technologies</h4>
                    <p className="text-sm text-secondary-400">Cloud, DevOps, AI/ML</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
