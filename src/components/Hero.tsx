import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import AnimatedText from './AnimatedText';
import ParticleBackground from './ParticleBackground';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface HeroProps {
  darkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.3 });
  
  const roles = [
    'Frontend Developer',
    'Web Developer',
    'UI/UX Designer'
  ];

  return (
    <section ref={ref} className={`relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'
    }`}>
      <ParticleBackground darkMode={darkMode} />
      <div className="max-w-4xl mx-auto text-center">
        <div className={`mb-8 transition-all duration-1000 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 relative z-10 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Hi, I'm <span className="text-blue-600 animate-pulse">Avdhesh Pareek</span>
          </h1>
          <div className={`text-xl sm:text-2xl mb-6 h-16 flex items-center justify-center ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <AnimatedText texts={roles} className="font-semibold" />
          </div>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed relative z-10 ${
            darkMode ? 'text-gray-400' : 'text-gray-700'
          }`}>
            Passionate about creating beautiful, responsive web experiences with modern technologies. 
            I love turning ideas into pixel-perfect, interactive applications.
          </p>
        </div>

  

        <div className={`flex justify-center space-x-6 transition-all duration-1000 delay-500 relative z-10 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <a
            href="https://github.com/avdheshpareek"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full transition-all duration-200 hover:scale-110 shadow-lg hover:shadow-xl ${
              darkMode 
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 shadow-md'
            }`}
          >
            <Github size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/avdhesh-pareek-75b468324/"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full transition-all duration-200 hover:scale-110 shadow-lg hover:shadow-xl ${
              darkMode 
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 shadow-md'
            }`}
          >
            <Linkedin size={24} />
          </a>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500 rounded-full opacity-10 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-indigo-500 rounded-full opacity-10 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-purple-500 rounded-full opacity-10 animate-bounce" style={{ animationDelay: '2s', animationDuration: '5s' }}></div>
      </div>
    </section>
  );
};

export default Hero;