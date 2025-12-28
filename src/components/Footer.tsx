import React from 'react';
import { Heart, Github } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  return (
    <footer className={`py-12 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-900 border-gray-800' : 'bg-gray-50 border-gray-200'
    } border-t`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className={`flex items-center ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Made with <Heart size={16} className="text-white-500 mx-1" /> by Avdhesh Pareek
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a
              href="https://github.com/avdheshpareek"
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors duration-200 ${
                darkMode 
                  ? 'text-gray-400 hover:text-white' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Github size={20} />
            </a>
          </div>
        </div>
        
        
      </div>
    </footer>
  );
};

export default Footer;