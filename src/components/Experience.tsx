import React from 'react';
import { GraduationCap } from 'lucide-react';

interface ExperienceProps {
  darkMode: boolean;
}

const Experience: React.FC<ExperienceProps> = ({ darkMode }) => {
  // Removed experiences array since experience section is deleted

  const education = [
    {
      degree: 'Bachelor of Computer Applications',
      institution: 'Jaipur National University',
      duration: '2024 - 2027',
      description: 'Specialized in full stack development',
    },
  ];

  return (
    <section id="experience" className={`py-20 px-4 sm:px-6 lg:px-8 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Education
          </h2>
          <div className="w-20 h-1 bg-white-600 mx-auto"></div>
        </div>

  <div>

          {/* Education Section */}
          <div>
            <div className="flex items-center mb-8">
              <GraduationCap className="text-white-600 mr-3" size={28} />
              <h3 className={`text-2xl font-semibold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Education
              </h3>
            </div>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className={`p-6 rounded-xl ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                } shadow-lg`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className={`text-xl font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {edu.degree}
                      </h4>
                        <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{edu.institution}</p>
                    </div>
                    <div className={`flex items-center text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {edu.duration}
                    </div>
                  </div>
                  <p className={`mb-4 ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {edu.description}
                  </p>
                  <div>
                    <h5 className={`font-medium mb-2 ${
                      darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}>
                      Key Achievements:
                    </h5>
                    <ul className={`list-disc list-inside space-y-1 ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {/* If you want to show achievements, add an 'achievements' array to each education object */}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;