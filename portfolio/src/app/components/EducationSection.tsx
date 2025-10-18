import React from 'react';
import { GraduationCap, Brain, Server, Calendar } from 'lucide-react';

const EducationSection = ({ themeClasses, darkMode }) => (
  <section id="education" className="py-24 px-6 relative z-10">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Education & Certifications
      </h2>
      
      <div className="relative max-w-4xl mx-auto">
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-full"></div>
        
        <div className="space-y-12">
          <div className={`${themeClasses.card} rounded-3xl p-8 shadow-xl border hover:shadow-2xl transition-all duration-500 ml-16 relative`}>
            <div className="absolute -left-12 top-8 w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <h3 className={`text-2xl font-bold ${themeClasses.text} mb-2`}>Technicien Spécialisé in Full-Stack Development</h3>
            <p className="text-indigo-600 font-semibold text-lg mb-2">OFPPT, Morocco</p>
            <p className={`${themeClasses.textMuted} mb-6 flex items-center`}>
              <Calendar className="w-4 h-4 mr-2" />
              2024
            </p>
            <p className={`${themeClasses.textSecondary} leading-relaxed mb-6`}>
              Comprehensive program covering modern web development, including React, Laravel, database design, and industry best practices. Graduated with distinction and hands-on experience in real-world projects.
            </p>
            <div className="flex flex-wrap gap-3">
              {["React", "Laravel", "PHP", "MySQL", "JavaScript", "CSS3", "HTML5"].map(tech => (
                <span key={tech} className={`px-3 py-2 ${darkMode ? 'bg-blue-900/30 border-blue-700 text-blue-300' : 'bg-blue-50 border-blue-200 text-blue-700'} border rounded-full text-xs font-medium`}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className={`${themeClasses.card} rounded-3xl p-8 shadow-xl border hover:shadow-2xl transition-all duration-500 ml-16 relative`}>
            <div className="absolute -left-12 top-8 w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <h3 className={`text-2xl font-bold ${themeClasses.text} mb-2`}>Data Science & Machine Learning Program</h3>
            <p className="text-cyan-600 font-semibold text-lg mb-2">EMSI</p>
            <div className={`flex items-center ${themeClasses.textMuted} mb-6`}>
              <Calendar className="w-4 h-4 mr-2" />
              2025 - Current
              <span className="ml-4 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs border border-green-200">
                In Progress
              </span>
            </div>
            <p className={`${themeClasses.textSecondary} leading-relaxed mb-6`}>
              Advanced training in data science, machine learning, and AI technologies. Learning Python, TensorFlow, statistical modeling, and data visualization to create intelligent applications.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Python", "TensorFlow", "Data Analysis", "Machine Learning", "Statistics", "Pandas", "NumPy"].map(tech => (
                <span key={tech} className={`px-3 py-2 ${darkMode ? 'bg-cyan-900/30 border-cyan-700 text-cyan-300' : 'bg-cyan-50 border-cyan-200 text-cyan-700'} border rounded-full text-xs font-medium`}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className={`${themeClasses.card} rounded-3xl p-8 shadow-xl border hover:shadow-2xl transition-all duration-500 ml-16 relative`}>
            <div className="absolute -left-12 top-8 w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
              <Server className="w-4 h-4 text-white" />
            </div>
            <h3 className={`text-2xl font-bold ${themeClasses.text} mb-2`}>Cisco Networking Certifications</h3>
            <p className="text-orange-600 font-semibold text-lg mb-2">Cisco</p>
            <div className={`flex items-center ${themeClasses.textMuted} mb-6`}>
              <Calendar className="w-4 h-4 mr-2" />
              Expected 2025
              <span className="ml-4 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs border border-orange-200">
                Upcoming
              </span>
            </div>
            <p className={`${themeClasses.textSecondary} leading-relaxed mb-6`}>
              Pursuing industry-recognized Cisco certifications in networking and cybersecurity to complement development skills with infrastructure and security knowledge.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Networking", "Cybersecurity", "Network Infrastructure", "Security Protocols"].map(tech => (
                <span key={tech} className={`px-3 py-2 ${darkMode ? 'bg-orange-900/30 border-orange-700 text-orange-300' : 'bg-orange-50 border-orange-200 text-orange-700'} border rounded-full text-xs font-medium`}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default EducationSection;