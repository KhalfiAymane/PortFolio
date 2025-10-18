"use client";
import React from 'react';
import { Globe, Clock, Users, Heart } from 'lucide-react';

interface AvailabilitySectionProps {
  themeClasses: {
    section: string;
    card: string;
    text: string;
    textSecondary: string;
    textMuted: string;
  };
  currentTime: Date | null;
  scrollToSection: (sectionId: string) => void;
  darkMode: boolean;
}

const AvailabilitySection: React.FC<AvailabilitySectionProps> = ({ themeClasses, currentTime, scrollToSection, darkMode }) => (
  <section className={`py-24 px-6 ${themeClasses.section} relative z-10`}>
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Always Available to Help
      </h2>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className={`group ${themeClasses.card} rounded-3xl p-8 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h3 className={`text-xl font-bold ${themeClasses.text} mb-4 group-hover:text-green-600 transition-colors duration-300`}>
              Global Availability
            </h3>
            <p className={`${themeClasses.textSecondary} leading-relaxed`}>
              Working across timezones to deliver projects on time. Available for international collaborations and remote work.
            </p>
          </div>
        </div>

        <div className={`group ${themeClasses.card} rounded-3xl p-8 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className={`text-xl font-bold ${themeClasses.text} mb-4 group-hover:text-blue-600 transition-colors duration-300`}>
              Current Time
            </h3>
            <div className="text-2xl font-mono font-bold text-indigo-600 mb-2">
              {currentTime ? (
                currentTime.toLocaleTimeString('en-US', {
                  hour12: false,
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })
              ) : (
                'Loading time...'
              )}
            </div>
            <p className={`text-sm ${themeClasses.textMuted}`}>
              Morocco (GMT+1)
            </p>
          </div>
        </div>

        <div className={`group ${themeClasses.card} rounded-3xl p-8 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className={`text-xl font-bold ${themeClasses.text} mb-4 group-hover:text-purple-600 transition-colors duration-300`}>
              Collaborative Spirit
            </h3>
            <p className={`${themeClasses.textSecondary} leading-relaxed`}>
              Love working with diverse teams and contributing to open source projects. Always ready for the next challenge.
            </p>
          </div>
        </div>
      </div>
      
      <div className={`mt-16 ${themeClasses.card} rounded-3xl p-12 shadow-xl border text-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-center mb-6">
            <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse mr-3"></div>
            <span className={`text-lg font-semibold ${themeClasses.text}`}>Currently Available for New Projects</span>
          </div>
          <p className={`text-xl ${themeClasses.textSecondary} max-w-2xl mx-auto leading-relaxed`}>
            Ready to bring your ideas to life? Let's discuss your project requirements and create something amazing together.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span className="flex items-center justify-center">
                <Heart className="w-5 h-5 mr-2" />
                Let's Work Together
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AvailabilitySection;
