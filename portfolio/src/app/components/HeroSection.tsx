import React from 'react';
import { ChevronDown, Zap, MousePointer } from 'lucide-react';
import AnimatedComputer from './AnimatedComputer';

const HeroSection = ({ darkMode, themeClasses, scrollToSection }) => (
  <section className="relative min-h-screen flex items-center justify-center px-6 pt-16 z-10">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      {/* Left Content */}
      <div className="space-y-8">
        <div className="space-y-6">
          <div className={`inline-flex items-center space-x-2 bg-gradient-to-r ${darkMode ? 'from-gray-800 to-gray-700 border-gray-600' : 'from-indigo-50 to-purple-50 border-indigo-100'} px-4 py-2 rounded-full border`}>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className={`text-sm font-medium ${themeClasses.textSecondary}`}>Available for work</span>
          </div>
          
          <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
            <span className={`bg-gradient-to-r ${darkMode ? 'from-white via-gray-200 to-gray-300' : 'from-gray-900 via-indigo-900 to-purple-900'} bg-clip-text text-transparent`}>
              Full-Stack
            </span>
            <br />
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Developer
            </span>
          </h1>
          
          <h2 className="text-2xl lg:text-3xl font-semibold text-indigo-600">
            & Data Science/ML Enthusiast
          </h2>
          
          <p className={`text-xl ${themeClasses.textSecondary} max-w-2xl leading-relaxed`}>
            Crafting intelligent automated solutions and data-driven insights with modern web technologies. 
            Passionate about creating scalable applications that make a real impact.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => scrollToSection('projects')}
            className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span className="flex items-center justify-center">
              <Zap className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              View My Work
            </span>
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className={`px-8 py-4 border-2 border-indigo-600 rounded-2xl text-indigo-600 font-semibold hover:${darkMode ? 'bg-indigo-900/20' : 'bg-indigo-50'} transition-all duration-300 transform hover:scale-105`}
          >
            <span className="flex items-center justify-center">
              <MousePointer className="w-5 h-5 mr-2" />
              Let's Connect
            </span>
          </button>
        </div>
      </div>

      {/* Right Content - Enhanced Computer Animation */}
      <div className="flex justify-center lg:justify-end">
        <AnimatedComputer darkMode={darkMode} />
      </div>
    </div>

    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer">
      <ChevronDown 
        className="w-8 h-8 text-indigo-600 hover:text-purple-600 transition-colors duration-300" 
        onClick={() => scrollToSection('about')}
      />
    </div>
  </section>
);

export default HeroSection;