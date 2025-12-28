import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface ProjectsProps {
  darkMode: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });
  
  const projects = [
    {
      title: 'Amazon Dashboard',
      description: 'Manages e-commerce operations with real-time analytics, product tracking, and intuitive controls for Amazon sellers.',
      techStack: ['HTML','CSS'],
      liveDemo: 'project.html',
      sourceCode: 'https://github.com/Avdheshpareek/amazon-dashboard-.git',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      title: 'Outbreak Prediction Dashboard',
      description: 'Visualizes and predicts disease outbreaks using real-time data and analytics for public health decision-making.',
      techStack: ['HTML','CSS','JavaScript'],
      liveDemo: 'report.html',
      sourceCode: 'https://github.com/Avdheshpareek/OUTCOME.git',
      image: 'background.jpg'
    },
    {
      title: 'O|X Game',
      description: 'A classic Tic Tac Toe game built with HTML, CSS, and JavaScript.',
      techStack: ['HTML','CSS','JavaScript'],
      liveDemo: 'ox.html',
      sourceCode: 'https://github.com/Avdheshpareek/O-X-game.git',
      image: 'ox.png'
    },
    {
      title: 'calculator',
      description: 'A simple web-based calculator application built with HTML, CSS, and JavaScript.',
      techStack: ['HTML','CSS','JavaScript'],
      liveDemo: 'calculator.html',
      sourceCode: 'https://github.com/Avdheshpareek/calculator.git',
      image: 'calculator.jpg'
    }
  ];
  return (
    <section ref={ref} id="projects" className={`py-20 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Projects
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`rounded-xl overflow-hidden shadow-lg transition-all duration-500 hover:scale-105 hover:-rotate-1 group ${
              darkMode ? 'bg-gray-700' : 'bg-white'
            } hover:shadow-2xl ${
              hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className={`text-xl font-semibold mb-3 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                <p className={`mb-4 leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-3 py-1 text-sm rounded-full ${
                        darkMode 
                          ? 'bg-gray-600 text-gray-200' 
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.liveDemo}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-all duration-200 font-medium hover:scale-105"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </a>
                  <a
                    href={project.sourceCode}
                    className={`inline-flex items-center transition-all duration-200 font-medium hover:scale-105 ${
                      darkMode 
                        ? 'text-gray-300 hover:text-white' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Github size={16} className="mr-2" />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;