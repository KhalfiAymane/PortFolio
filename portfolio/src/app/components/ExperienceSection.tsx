import React from 'react';
import { Award, Calendar, Star } from 'lucide-react';

const ExperienceSection = ({ themeClasses, darkMode }) => (
  <section id="experience" className={`py-24 px-6 ${themeClasses.section} relative z-10`}>
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Professional Experience
      </h2>
      <div className="relative max-w-4xl mx-auto">
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
        <div className={`${themeClasses.card} rounded-3xl p-8 shadow-xl border hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ml-16 relative`}>
          <div className="absolute -left-12 top-8 w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
            <Award className="w-4 h-4 text-white" />
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-start lg:items-between mb-6">
            <div>
              <h3 className={`text-3xl font-bold ${themeClasses.text} mb-2`}>Full-Stack Developer Intern</h3>
              <p className="text-indigo-600 font-semibold text-xl mb-2">La Commune</p>
              <div className={`flex items-center ${themeClasses.textMuted} mb-4`}>
                <Calendar className="w-5 h-5 mr-2" />
                <span>2025</span>
              </div>
            </div>
            <div className={`flex items-center space-x-2 bg-gradient-to-r ${darkMode ? 'from-yellow-900/30 to-orange-900/30 border-yellow-700' : 'from-yellow-50 to-orange-50 border-yellow-200'} px-4 py-2 rounded-full border`}>
              <Star className="w-4 h-4 text-yellow-600" />
              <span className="text-yellow-700 font-semibold">Featured Project</span>
            </div>
          </div>
          
          <p className={`${themeClasses.textSecondary} leading-relaxed mb-8 text-lg`}>
            Architected and developed a comprehensive mail service system that revolutionized departmental communication. The system features real-time tracking, automated routing, and advanced analytics, resulting in <strong className="text-indigo-600">40% improvement</strong> in processing efficiency.
          </p>
          
          <div className="flex flex-wrap gap-3">
            {["Laravel", "MySQL", "Docker", "PHP", "JavaScript", "REST APIs", "WebSockets"].map(tech => (
              <span key={tech} className={`px-4 py-2 bg-gradient-to-r ${darkMode ? 'from-gray-700 to-gray-600 border-gray-500' : 'from-indigo-50 to-purple-50 border-indigo-200'} border rounded-full text-sm text-indigo-700 font-medium hover:${darkMode ? 'from-gray-600 to-gray-500' : 'from-indigo-100 to-purple-100'} transition-colors duration-300`}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;