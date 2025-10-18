import React from 'react';
import { Mail, Linkedin, Github, ExternalLink } from 'lucide-react';

const ContactSection = ({ themeClasses, darkMode, scrollToSection }) => (
  <section id="contact" className="py-24 px-6 relative z-10">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Let's Build Something Amazing
        </h2>
        <p className={`text-xl ${themeClasses.textSecondary} max-w-3xl mx-auto leading-relaxed`}>
          Ready to bring your next project to life? I'm always excited to collaborate on innovative solutions that make a difference. Let's connect and turn your ideas into reality.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <a 
          href="mailto:aymane.khalfi@gmail.com"
          className={`group ${themeClasses.card} rounded-3xl p-8 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}
        >
          <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-red-900/20 to-pink-900/20' : 'bg-gradient-to-br from-red-50 to-pink-50'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className={`text-xl font-bold ${themeClasses.text} mb-4 group-hover:text-indigo-600 transition-colors duration-300`}>Email</h3>
            <p className={`${themeClasses.textSecondary} group-hover:${themeClasses.text} transition-colors duration-300 font-medium`}>
              aymane.khalfi@gmail.com
            </p>
            <div className="mt-4 flex items-center justify-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-medium mr-2">Send Message</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </a>

        <a 
          href="https://linkedin.com/in/aymane-khalfi"
          className={`group ${themeClasses.card} rounded-3xl p-8 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}
        >
          <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-blue-900/20 to-indigo-900/20' : 'bg-gradient-to-br from-blue-50 to-indigo-50'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Linkedin className="w-8 h-8 text-white" />
            </div>
            <h3 className={`text-xl font-bold ${themeClasses.text} mb-4 group-hover:text-indigo-600 transition-colors duration-300`}>LinkedIn</h3>
            <p className={`${themeClasses.textSecondary} group-hover:${themeClasses.text} transition-colors duration-300 font-medium`}>
              Professional Network
            </p>
            <div className="mt-4 flex items-center justify-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-medium mr-2">Connect</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </a>

        <a 
          href="https://github.com/aymane-khalfi"
          className={`group ${themeClasses.card} rounded-3xl p-8 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}
        >
          <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-gray-800/20 to-slate-800/20' : 'bg-gradient-to-br from-gray-50 to-slate-50'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Github className="w-8 h-8 text-white" />
            </div>
            <h3 className={`text-xl font-bold ${themeClasses.text} mb-4 group-hover:text-indigo-600 transition-colors duration-300`}>GitHub</h3>
            <p className={`${themeClasses.textSecondary} group-hover:${themeClasses.text} transition-colors duration-300 font-medium`}>
              Code Repository
            </p>
            <div className="mt-4 flex items-center justify-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-sm font-medium mr-2">View Code</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </a>
      </div>

      <div className="text-center">
        <div className={`bg-gradient-to-r ${darkMode ? 'from-gray-800 to-gray-700 border-gray-600' : 'from-indigo-50 to-purple-50 border-indigo-100'} rounded-3xl p-12 border shadow-lg`}>
          <h3 className={`text-3xl font-bold ${themeClasses.text} mb-6`}>
            Ready to Start Your Project?
          </h3>
          <p className={`text-xl ${themeClasses.textSecondary} mb-8 max-w-2xl mx-auto`}>
            Whether you need a full-stack web application, data analysis solutions, or AI integration, I'm here to help bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:aymane.khalfi@gmail.com?subject=Project%20Collaboration"
              className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl text-white font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center"
            >
              <Mail className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
              Start a Project
            </a>
            <button
              onClick={() => scrollToSection('projects')}
              className={`px-8 py-4 border-2 border-indigo-600 rounded-2xl text-indigo-600 font-bold hover:${darkMode ? 'bg-indigo-900/20' : 'bg-indigo-50'} hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center`}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              View Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;