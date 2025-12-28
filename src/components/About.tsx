import React from 'react';
import { Code, Palette, Zap } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface AboutProps {
  darkMode: boolean;
}

const About: React.FC<AboutProps> = ({ darkMode }) => {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.3 });
  
  const highlights = [
    {
      icon: <Code size={24} />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following best practices.'
    },
    {
      icon: <Palette size={24} />,
      title: 'UI/UX Focus',
      description: 'Creating intuitive user interfaces with attention to design details and user experience.'
    },
    {
      icon: <Zap size={24} />,
      title: 'Performance',
      description: 'Optimizing web applications for speed, accessibility, and cross-browser compatibility.'
    }
  ];

  return (
    <section ref={ref} id="about" className={`py-20 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className={`text-lg leading-relaxed mb-6 transition-all duration-1000 delay-200 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            } ${hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              I'm a passionate frontend developer with a strong foundation in modern web technologies. 
              I enjoy creating responsive, user-friendly applications that provide excellent user experiences 
              across all devices and browsers.
            </p>
            <p className={`text-lg leading-relaxed mb-6 transition-all duration-1000 delay-400 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            } ${hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              My expertise spans HTML5, CSS3, JavaScript ES6+, and React.js, with a keen eye for UI/UX design 
              and web performance optimization. I'm always eager to learn new technologies and implement 
              best practices in my development workflow.
            </p>
            <p className={`text-lg leading-relaxed transition-all duration-1000 delay-600 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            } ${hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              When I'm not coding, you'll find me exploring the latest design trends, contributing to open-source 
              projects, or learning about emerging web technologies.
            </p>
          </div>

          <div className="space-y-6">
            {highlights.map((item, index) => (
              <div 
                key={index} 
                className={`p-6 rounded-xl transition-all duration-500 hover:scale-105 hover:rotate-1 ${
                darkMode 
                  ? 'bg-gray-700 hover:bg-gray-600' 
                  : 'bg-gray-50 hover:bg-gray-100'
              } hover:shadow-xl ${
                hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
                style={{ transitionDelay: `${200 + index * 200}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-blue-600 flex-shrink-0 animate-pulse">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className={`text-xl font-semibold mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {item.title}
                    </h3>
                    <p className={`${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;