import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface ContactProps {
  darkMode: boolean;
}

const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.2 });





  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'avdheshpareek1@gmail.com',
      link: 'mailto:avdheshpareek1@gmail.com'
    },
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      value: '+91 7878930866',
      link: 'tel:+917878930866'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Location',
      value: 'India',
      link: null
    }
  ];

  return (
    <section ref={ref} id="contact" className={`py-20 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className={`text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            I'm always open to discussing new opportunities, interesting projects, or just having a chat about web development.
          </p>
        </div>

  
          {/* Contact Information */}
          <div className={`transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <h3 className={`text-2xl font-semibold mb-8 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Let's Connect
            </h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div 
                  key={index} 
                  className={`flex items-center space-x-4 transition-all duration-500 hover:scale-105 ${
                    hasIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="text-blue-600 flex-shrink-0 animate-pulse">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className={`font-medium ${
                      darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}>
                      {info.title}
                    </h4>
                    {info.link ? (
                      <a
                        href={info.link}
                        className={`text-lg transition-all duration-200 hover:scale-105 ${
                          darkMode 
                            ? 'text-gray-300 hover:text-white' 
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className={`text-lg ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {info.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className={`${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Available for freelance projects and full-time opportunities. 
                Let's build something amazing together!
              </p>
            </div>
          </div>
      </div>
    </section>
  );
};

export default Contact;