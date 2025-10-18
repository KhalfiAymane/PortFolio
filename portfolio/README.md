# Portfolio Code

Below is the code for the components, `page.tsx`, and `layout.tsx` from my Next.js portfolio.

## src/app/components/AboutSection.tsx

```tsx
import React, { useState, useEffect } from 'react';
import { Brain, Code, Globe, MapPin, Clock, Heart, Sparkles, BookOpen, Zap, Target, Coffee, Music } from 'lucide-react';

const AboutSection = ({ themeClasses }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [hoveredStat, setHoveredStat] = useState(null);
  const [animatedValues, setAnimatedValues] = useState({
    projects: 0,
    experience: 0,
    technologies: 0,
    satisfaction: 0
  });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Animate statistics on mount
  useEffect(() => {
    const animateStats = () => {
      const duration = 2000;
      const targets = { projects: 4, experience: 2, technologies: 12, satisfaction: 100 };
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        setAnimatedValues({
          projects: Math.floor(targets.projects * progress),
          experience: Math.floor(targets.experience * progress),
          technologies: Math.floor(targets.technologies * progress),
          satisfaction: Math.floor(targets.satisfaction * progress)
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    };

    const timer = setTimeout(animateStats, 500);
    return () => clearTimeout(timer);
  }, []);

  const formatTime = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Casablanca',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date);
  };

  const hobbies = [
    {
      icon: Brain,
      title: "AI Model Development",
      description: "Building and training machine learning models",
      gradient: "from-purple-500 to-pink-500",
      delay: "0ms"
    },
    {
      icon: BookOpen,
      title: "Data Science Learning",
      description: "Exploring advanced analytics and insights",
      gradient: "from-blue-500 to-indigo-500",
      delay: "100ms"
    },
    {
      icon: Globe,
      title: "Language Learning",
      description: "Mastering new programming languages",
      gradient: "from-emerald-500 to-teal-500",
      delay: "200ms"
    }
  ];

  const stats = [
    { 
      key: 'projects',
      number: animatedValues.projects + "+", 
      label: "Projects Completed", 
      color: "from-blue-500 to-indigo-500",
      icon: Code
    },
    { 
      key: 'experience',
      number: animatedValues.experience + "+", 
      label: "Years Experience", 
      color: "from-green-500 to-emerald-500",
      icon: Zap
    },
    { 
      key: 'technologies',
      number: animatedValues.technologies + "+", 
      label: "Technologies", 
      color: "from-purple-500 to-pink-500",
      icon: Target
    },
    { 
      key: 'satisfaction',
      number: animatedValues.satisfaction + "%", 
      label: "Client Satisfaction", 
      color: "from-orange-500 to-red-500",
      icon: Heart
    }
  ];

  return (
    <section id="about" className="py-24 px-6 relative z-10 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient-shift">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Story Card */}
          <div className="lg:col-span-2 space-y-6">
            <div className={`${themeClasses.card} rounded-3xl p-8 shadow-xl border backdrop-blur-sm hover:shadow-2xl transition-all duration-500 group relative overflow-hidden`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/20 to-transparent rounded-full blur-2xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <Sparkles className="w-8 h-8 text-indigo-600 mr-3 animate-pulse" />
                  <h3 className="text-2xl font-bold text-indigo-600">My Journey</h3>
                </div>

                <div className="space-y-6">
                  <p className={`text-lg ${themeClasses.textSecondary} leading-relaxed`}>
                    I'm a passionate full-stack developer with a <strong className="text-indigo-600 font-semibold">Technicien Spécialisé diploma from OFPPT, Morocco</strong>, specialized in creating scalable web applications with React, Laravel, and modern cloud technologies.
                  </p>
                  
                  <p className={`text-lg ${themeClasses.textSecondary} leading-relaxed`}>
                    My internship at <strong className="text-purple-600 font-semibold">La Commune</strong> transformed how I approach problem-solving, where I built a comprehensive mail service system that revolutionized departmental communication workflows.
                  </p>
                  
                  <p className={`text-lg ${themeClasses.textSecondary} leading-relaxed`}>
                    Currently expanding into <strong className="bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent font-semibold">AI and data science at EMSI</strong>, combining my development expertise with machine learning to create intelligent, data-driven applications.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Location & Time Card */}
          <div className="space-y-6">
            <div className={`${themeClasses.card} rounded-3xl p-8 shadow-xl border backdrop-blur-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden group`}>
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <MapPin className="w-6 h-6 text-emerald-600 mr-2" />
                    <h3 className="text-xl font-bold text-emerald-600">Location</h3>
                  </div>
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                </div>

                <div className="text-center mb-6">
                  <div className="text-4xl mb-2">🇲🇦</div>
                  <p className={`text-lg font-semibold ${themeClasses.text}`}>Morocco</p>
                  <p className={`text-sm ${themeClasses.textMuted}`}>Casablanca</p>
                </div>

                <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl p-4 backdrop-blur-sm">
                  <div className="flex items-center justify-center mb-2">
                    <Clock className="w-5 h-5 text-teal-600 mr-2 animate-spin" style={{ animationDuration: '8s' }} />
                    <span className={`text-sm font-medium ${themeClasses.textSecondary}`}>Local Time</span>
                  </div>
                  <div className="text-2xl font-mono font-bold text-center bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                    {formatTime(currentTime)}
                  </div>
                  <div className="text-center text-xs text-teal-600 mt-1">
                    GMT+1 (Africa/Casablanca)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hobbies Section */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-10">
            <Heart className="w-6 h-6 text-pink-500 mr-3 animate-pulse" />
            <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              What I Love Doing
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {hobbies.map((hobby, index) => (
              <div
                key={index}
                className={`${themeClasses.card} rounded-2xl p-6 shadow-lg border backdrop-blur-sm hover:shadow-xl transition-all duration-500 group hover:scale-105 cursor-pointer`}
                style={{ animationDelay: hobby.delay }}
              >
                <div className="text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${hobby.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                    <hobby.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className={`text-xl font-bold mb-3 ${themeClasses.text}`}>{hobby.title}</h4>
                  <p className={`${themeClasses.textSecondary} text-sm leading-relaxed`}>{hobby.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div 
              key={stat.key}
              className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-center text-white shadow-lg transform hover:scale-110 transition-all duration-300 cursor-pointer relative overflow-hidden group`}
              onMouseEnter={() => setHoveredStat(stat.key)}
              onMouseLeave={() => setHoveredStat(null)}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${hoveredStat === stat.key ? 'animate-bounce' : ''}`} />
                <div className="text-3xl font-bold mb-2 font-mono">{stat.number}</div>
                <div className="text-sm opacity-90 font-medium">{stat.label}</div>
              </div>

              {hoveredStat === stat.key && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-pulse"></div>
              )}
            </div>
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full opacity-20 animate-float"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
        
        .group:hover .animate-bounce {
          animation: bounce 1s infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
```

## src/app/components/AnimatedComputer.tsx

```tsx
"use client";
import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';

interface AnimatedComputerProps {
  darkMode: boolean;
}

const AnimatedComputer: React.FC<AnimatedComputerProps> = ({ darkMode }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      console.log('AnimatedComputer: Initializing Lottie animation');
      const animation = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: '/Programming Computer.json',
      });

      animation.addEventListener('DOMLoaded', () => {
        console.log('AnimatedComputer: Lottie animation loaded successfully');
      });

      animation.addEventListener('error', (error) => {
        console.error('AnimatedComputer: Lottie animation error:', error);
      });

      return () => {
        console.log('AnimatedComputer: Cleaning up Lottie animation');
        animation.destroy();
      };
    }
  }, []);

  return (
    <div className="relative w-full max-w-md h-96 mx-auto">
      {/* Lottie Animation Container */}
      <div
        ref={containerRef}
        className="w-full h-full transform hover:scale-105 transition-transform duration-700"
      >
        {/* Fallback Image */}
        <img
          src="https://placehold.co/300x200?text=Fallback+Laptop"
          alt="Fallback Laptop"
          className="w-full h-full object-contain absolute top-0 left-0"
          style={{ display: containerRef.current?.childElementCount ? 'none' : 'block' }}
        />
      </div>
      {/* Optional Overlay for Dark Mode */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          darkMode ? 'bg-black/10' : 'bg-white/10'
        } rounded-3xl`}
      />
    </div>
  );
};

export default AnimatedComputer;

```

## src/app/components/AppLayout.tsx

```tsx
"use client";
import React from 'react';
import { Sun, Moon, Mail, Github, Linkedin } from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
  darkMode: boolean;
  toggleDarkMode: () => void;
  themeClasses: {
    background: string;
    nav: string;
    card: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    section: string;
  };
  scrollToSection: (sectionId: string) => void;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children, darkMode, toggleDarkMode, themeClasses, scrollToSection }) => {
  return (
    <div className={`${themeClasses.background} relative overflow-x-hidden transition-all duration-500`}>
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div
          className={`absolute inset-0 ${
            darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-slate-50 via-white to-gray-50'
          }`}
        ></div>
        <div
          className={`absolute inset-0 ${
            darkMode
              ? "bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23%236366f1%22%20fill-opacity=%220.05%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"
              : "bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23%236366f1%22%20fill-opacity=%220.02%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"
          } opacity-50`}
        ></div>
      </div>

      {/* Navigation */}
      <nav className={themeClasses.nav}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div
              className={`text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 cursor-pointer`}
            >
              AymaneKhalfi
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Experience', 'Projects', 'Technologies', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`relative ${themeClasses.textSecondary} hover:text-indigo-600 transition-colors duration-300 group font-medium`}
                >
                  {item}
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300"></div>
                </button>
              ))}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-xl ${themeClasses.card} border shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110`}
              >
                {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer
        className={`py-12 px-6 border-t ${
          darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'
        } relative z-10`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                AymaneKhalfi
              </div>
              <p className={themeClasses.textSecondary}>Full-Stack Developer & Data Science Enthusiast</p>
            </div>

            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex space-x-6">
                <a
                  href="mailto:aymane.khalfi@gmail.com"
                  className={`${themeClasses.textMuted} hover:text-indigo-600 transition-colors duration-300 hover:scale-110 transform`}
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/in/aymane-khalfi"
                  className={`${themeClasses.textMuted} hover:text-indigo-600 transition-colors duration-300 hover:scale-110 transform`}
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/aymane-khalfi"
                  className={`${themeClasses.textMuted} hover:text-indigo-600 transition-colors duration-300 hover:scale-110 transform`}
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>

              <div className="text-center md:text-right">
                <p className={`${themeClasses.textMuted} text-sm`}>© 2025 Aymane Khalfi. All rights reserved.</p>
                <p className={`${themeClasses.textMuted} text-xs mt-1 opacity-75`}>
                  Built with React, Tailwind CSS & ❤️
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Styles */}
      <style jsx>{`
        .typewriter {
          overflow: hidden;
          border-right: 0.15em solid;
          white-space: nowrap;
          animation: typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite;
        }

        @keyframes typing {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        @keyframes blink-caret {
          from,
          to {
            border-color: transparent;
          }
          50% {
            border-color: currentColor;
          }
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }

        @keyframes glow {
          0%,
          100% {
            box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(99, 102, 241, 0.6), 0 0 40px rgba(147, 51, 234, 0.4);
          }
        }

        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 4s ease infinite;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }

        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .hover-lift:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .glass-effect {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .tech-icon {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .tech-icon:hover {
          transform: translateY(-5px) rotateY(10deg) scale(1.1);
        }

        .shimmer {
          position: relative;
          overflow: hidden;
        }

        .shimmer::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          transition: left 0.5s ease-in-out;
        }

        .shimmer:hover::before {
          left: 100%;
        }

        @media (max-width: 768px) {
          .typewriter {
            font-size: 0.9rem;
            animation: typing 2s steps(30, end), blink-caret 0.75s step-end infinite;
          }

          .tech-icon {
            transform: scale(0.9);
          }

          .hover-lift:hover {
            transform: translateY(-4px) scale(1.01);
          }
        }

        .scroll-indicator {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(to right, #6366f1, #8b5cf6, #ec4899);
          transform-origin: left;
          z-index: 100;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: radial-gradient(circle, #6366f1 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          opacity: 0.6;
        }

        @keyframes particle-float {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(-100px, -100px) rotate(360deg);
            opacity: 0;
          }
        }

        .particle-animate {
          animation: particle-float 4s linear infinite;
        }

        .code-block {
          font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
          background: linear-gradient(145deg, #1e1e1e, #2d2d2d);
          border: 1px solid #404040;
          border-radius: 12px;
          padding: 20px;
          position: relative;
          overflow: hidden;
        }

        .code-block::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 30px;
          background: linear-gradient(90deg, #ff5f57, #ffbd2e, #28ca42);
          border-radius: 12px 12px 0 0;
        }

        .status-indicator {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .status-online {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          background: #ffffff;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.7;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default AppLayout;

```

## src/app/components/AvailabilitySection.tsx

```tsx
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

```

## src/app/components/ContactSection.tsx

```tsx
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
```

## src/app/components/EducationSection.tsx

```tsx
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
```

## src/app/components/ExperienceSection.tsx

```tsx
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
```

## src/app/components/HeroSection.tsx

```tsx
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
```

## src/app/components/ProjectsSection.tsx

```tsx
import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const ProjectsSection = ({ themeClasses, activeFilter, setActiveFilter, filteredProjects, filterCategories }) => (
  <section id="projects" className="py-24 px-6 relative z-10">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Featured Projects
      </h2>
      
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filter Sidebar */}
        <div className="lg:col-span-1">
          <div className={`${themeClasses.card} rounded-2xl p-6 shadow-lg border sticky top-24`}>
            <h3 className={`text-xl font-bold ${themeClasses.text} mb-6`}>Filter Projects</h3>
            <div className="space-y-3">
              {filterCategories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                    activeFilter === category 
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg' 
                      : `${themeClasses.textSecondary} hover:${themeClasses.darkMode ? 'bg-gray-700' : 'bg-gray-50'} hover:text-indigo-600`
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="lg:col-span-3">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className={`group ${themeClasses.card} rounded-2xl overflow-hidden shadow-lg border hover:shadow-2xl transition-all duration-500 hover:transform hover:scale-105`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-40 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      project.status === 'Production' 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : project.status === 'Development'
                        ? 'bg-blue-100 text-blue-700 border border-blue-200'
                        : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className={`text-lg font-bold ${themeClasses.text} mb-1 group-hover:text-indigo-600 transition-colors duration-300`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm ${themeClasses.textMuted} mb-3`}>{project.subtitle}</p>
                  
                  <p className={`${themeClasses.textSecondary} text-sm leading-relaxed mb-4 line-clamp-3`}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tags.slice(0, 3).map(tag => (
                      <span key={tag} className={`px-2 py-1 ${themeClasses.darkMode ? 'bg-gray-700 border-gray-600 text-gray-300' : 'bg-gray-50 border-gray-200 text-gray-600'} border rounded-full text-xs font-medium`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    {project.github && (
                      <a 
                        href={project.github} 
                        className={`flex items-center space-x-1 ${themeClasses.textMuted} hover:text-indigo-600 transition-colors duration-300 text-sm`}
                      >
                        <Github className="w-4 h-4" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a 
                        href={project.demo} 
                        className={`flex items-center space-x-1 ${themeClasses.textMuted} hover:text-indigo-600 transition-colors duration-300 text-sm`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
```

## src/app/components/TechnologiesSection.tsx

```tsx
import React, { useState, useEffect } from 'react';
import { Star, TrendingUp, Sparkles, Code, Database, Palette, Globe, Brain, Layers } from 'lucide-react';

const TechnologiesSection = ({ themeClasses, technologies }) => {
  const [hoveredTech, setHoveredTech] = useState(null);
  const [visibleItems, setVisibleItems] = useState([]);
  
  // Animation intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleItems(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.3 }
    );

    const techCards = document.querySelectorAll('.tech-card');
    techCards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  // Categorize technologies
  const categories = {
    'Frontend': { icon: <Palette className="w-5 h-5" />, color: 'from-pink-500 to-rose-500' },
    'Backend': { icon: <Database className="w-5 h-5" />, color: 'from-blue-500 to-cyan-500' },
    'Mobile': { icon: <Globe className="w-5 h-5" />, color: 'from-green-500 to-emerald-500' },
    'AI/ML': { icon: <Brain className="w-5 h-5" />, color: 'from-purple-500 to-violet-500' },
    'DevOps': { icon: <Layers className="w-5 h-5" />, color: 'from-orange-500 to-red-500' },
    'Tools': { icon: <Code className="w-5 h-5" />, color: 'from-indigo-500 to-blue-500' }
  };

  const groupedTechnologies = technologies.reduce((acc, tech) => {
    const category = tech.category || 'Tools';
    if (!acc[category]) acc[category] = [];
    acc[category].push(tech);
    return acc;
  }, {});

  return (
    <section id="technologies" className={`py-32 px-6 ${themeClasses.section} relative z-10 overflow-hidden`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-indigo-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 backdrop-blur-sm border border-indigo-200/20 px-6 py-3 rounded-full mb-8">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <span className={`text-sm font-semibold ${themeClasses.textSecondary}`}>Tech Stack & Expertise</span>
          </div>
          
          <h2 className="text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Technologies
            </span>
            <br />
            <span className={`${themeClasses.text} opacity-90`}>& Tools</span>
          </h2>
          
          <p className={`text-xl ${themeClasses.textSecondary} max-w-3xl mx-auto leading-relaxed`}>
            Mastering cutting-edge technologies to build exceptional digital experiences. 
            From modern frameworks to AI-powered solutions.
          </p>
        </div>

        {/* Technologies Grid by Category */}
        <div className="space-y-16">
          {Object.entries(groupedTechnologies).map(([categoryName, techs], categoryIndex) => (
            <div key={categoryName} className="relative">
              {/* Category Header */}
              <div className="flex items-center justify-center mb-12">
                <div className={`glass-effect border border-white/10 rounded-2xl px-8 py-4 flex items-center space-x-3 ${themeClasses.card} shadow-xl`}>
                  <div className={`p-2 rounded-xl bg-gradient-to-r ${categories[categoryName]?.color || 'from-gray-500 to-gray-600'} text-white shadow-lg`}>
                    {categories[categoryName]?.icon || <Code className="w-5 h-5" />}
                  </div>
                  <h3 className={`text-2xl font-bold ${themeClasses.text}`}>{categoryName}</h3>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${themeClasses.darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                    {techs.length}
                  </div>
                </div>
              </div>

              {/* Technology Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {techs.map((tech, techIndex) => {
                  const globalIndex = categoryIndex * 20 + techIndex;
                  const isVisible = visibleItems.includes(globalIndex);
                  
                  return (
                    <div
                      key={tech.name}
                      data-index={globalIndex}
                      className={`tech-card group relative ${themeClasses.card} rounded-3xl p-6 shadow-lg border border-white/5 hover:shadow-2xl transition-all duration-700 cursor-pointer overflow-hidden ${
                        isVisible ? 'animate-slide-up opacity-100' : 'opacity-0'
                      }`}
                      style={{ 
                        animationDelay: `${techIndex * 100}ms`,
                        transform: hoveredTech === tech.name ? 'translateY(-12px) scale(1.05)' : ''
                      }}
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                    >
                      {/* Animated background gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                      
                      {/* Shimmer effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      </div>

                      {/* Floating orbs */}
                      <div className="absolute top-2 right-2 w-2 h-2 bg-indigo-400/40 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-500"></div>
                      <div className="absolute bottom-2 left-2 w-1 h-1 bg-purple-400/40 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-500" style={{ animationDelay: '0.5s' }}></div>

                      <div className="relative z-10 text-center">
                        {/* Icon Container */}
                        <div className="relative mb-4">
                          <div className={`w-16 h-16 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                            <span className="text-2xl filter drop-shadow-sm">{tech.icon}</span>
                          </div>
                          
                          {/* Skill level indicator */}
                          {tech.level && (
                            <div className="absolute -top-1 -right-1">
                              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-bold ${
                                tech.level === 'Expert' ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' :
                                tech.level === 'Advanced' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' :
                                'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                              } shadow-lg`}>
                                <Star className="w-3 h-3" />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Technology Name */}
                        <h3 className={`text-lg font-bold ${themeClasses.text} mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300`}>
                          {tech.name}
                        </h3>

                        {/* Description */}
                        <p className={`text-sm ${themeClasses.textMuted} group-hover:text-indigo-500/80 transition-colors duration-300 leading-relaxed`}>
                          {tech.description}
                        </p>

                        {/* Hover Stats */}
                        <div className="mt-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                          <div className={`flex items-center justify-center space-x-2 text-xs ${themeClasses.textMuted}`}>
                            <TrendingUp className="w-3 h-3 text-green-500" />
                            <span>Proficient</span>
                          </div>
                        </div>
                      </div>

                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${tech.color} opacity-20 blur-xl`}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats Section */}
        <div className="mt-24 text-center">
          <div className="inline-flex items-center justify-center space-x-8 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 backdrop-blur-sm border border-indigo-200/20 rounded-3xl px-8 py-6">
            <div className="text-center">
              <div className={`text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent`}>
                {technologies.length}+
              </div>
              <div className={`text-sm ${themeClasses.textMuted}`}>Technologies</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-indigo-200/50 to-purple-200/50"></div>
            <div className="text-center">
              <div className={`text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent`}>
                {Object.keys(groupedTechnologies).length}
              </div>
              <div className={`text-sm ${themeClasses.textMuted}`}>Categories</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-indigo-200/50 to-purple-200/50"></div>
            <div className="text-center">
              <div className={`text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent`}>
                3+
              </div>
              <div className={`text-sm ${themeClasses.textMuted}`}>Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .glass-effect {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .animate-slide-up {
          animation: slideUpFade 0.8s ease-out forwards;
        }

        @keyframes slideUpFade {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-10px) rotate(5deg); }
          50% { transform: translateY(-5px) rotate(10deg); }
          75% { transform: translateY(-15px) rotate(5deg); }
        }

        .tech-card {
          position: relative;
          transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .tech-card:hover {
          transform: translateY(-12px) scale(1.05);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
        }

        .tech-card::before {
          content: '';
          position: absolute;
          inset: 0;
          padding: 1px;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(168, 85, 247, 0.3), rgba(236, 72, 153, 0.3));
          border-radius: 24px;
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .tech-card:hover::before {
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default TechnologiesSection;
```

## src/app/layout.tsx

```tsx
import './globals.css';

export const metadata = {
  title: 'Aymane Khalfi Portfolio',
  description: 'Portfolio of Aymane Khalfi, Full-Stack Developer & Data Analyst',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

## src/app/page.tsx

```tsx
"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Code, Database, Server, Brain, GraduationCap, MapPin, Calendar, Link, Terminal, Zap, Award, Star, MousePointer, Monitor, Palette, Globe, Cpu, Sun, Moon, Clock, Users, Briefcase, Heart } from 'lucide-react';
import AppLayout from './components/AppLayout';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import TechnologiesSection from './components/TechnologiesSection';
import EducationSection from './components/EducationSection';
import AvailabilitySection from './components/AvailabilitySection';
import ContactSection from './components/ContactSection';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const [currentTime, setCurrentTime] = useState<Date | null>(null); // Initialize as null
  const [darkMode, setDarkMode] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Mouse tracking for interactive elements
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Real-time clock (client-side only)
  useEffect(() => {
    setCurrentTime(new Date()); // Set initial time client-side
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[id]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: "Mail Service System",
      subtitle: "La Commune",
      category: "React & Laravel",
      description: "Comprehensive mail management system with real-time tracking and automated workflows.",
      image: "https://placehold.co/300x200?text=Mail+Service",
      github: "https://github.com/aymane-khalfi",
      demo: null,
      tags: ["Laravel", "MySQL", "Docker", "WebSockets"],
      status: "Production",
      color: "from-blue-500 to-indigo-600",
    },
    {
      id: 2,
      title: "School Attendance System",
      subtitle: "Educational Platform",
      category: "React & Laravel",
      description: "Advanced attendance tracking with analytics and parent portals.",
      image: "https://placehold.co/300x200?text=School+Attendance",
      github: "https://github.com/aymane-khalfi",
      demo: null,
      tags: ["React", "Laravel", "Analytics"],
      status: "Production",
      color: "from-green-500 to-emerald-600",
    },
    {
      id: 3,
      title: "Animal Shelter Platform",
      subtitle: "Adoption Center",
      category: "React & Laravel",
      description: "Modern platform with adoption matching and donation processing.",
      image: "https://placehold.co/300x200?text=Animal+Shelter",
      github: "https://github.com/aymane-khalfi",
      demo: null,
      tags: ["React", "Laravel", "Payment API"],
      status: "Production",
      color: "from-purple-500 to-pink-600",
    },
    {
      id: 4,
      title: "AI E-commerce Platform",
      subtitle: "Next-Gen Shopping",
      category: "AI & Data",
      description: "AI-powered recommendation engine with predictive analytics.",
      image: "https://placehold.co/300x200?text=AI+E-commerce",
      github: null,
      demo: null,
      tags: ["Python", "TensorFlow", "Next.js"],
      status: "Coming Soon",
      color: "from-orange-500 to-red-600",
    },
    {
      id: 5,
      title: "Smart Dashboard",
      subtitle: "Analytics Platform",
      category: "React & Laravel",
      description: "Real-time analytics dashboard with interactive visualizations.",
      image: "https://placehold.co/300x200?text=Smart+Dashboard",
      github: "https://github.com/aymane-khalfi",
      demo: null,
      tags: ["React", "Chart.js", "Laravel"],
      status: "Production",
      color: "from-teal-500 to-cyan-600",
    },
    {
      id: 6,
      title: "ML Data Pipeline",
      subtitle: "Data Processing",
      category: "AI & Data",
      description: "Automated data processing pipeline with machine learning models.",
      image: "https://placehold.co/300x200?text=ML+Data+Pipeline",
      github: null,
      demo: null,
      tags: ["Python", "Pandas", "Docker"],
      status: "Development",
      color: "from-violet-500 to-purple-600",
    },
  ];

  const technologies = [
    {
      name: "React",
      icon: "⚛️",
      color: "from-blue-400 to-cyan-500",
      description: "Frontend Framework",
    },
    {
      name: "Laravel",
      icon: "🚀",
      color: "from-red-500 to-orange-500",
      description: "PHP Framework",
    },
    {
      name: "Python",
      icon: "🐍",
      color: "from-yellow-400 to-green-500",
      description: "Programming Language",
    },
    {
      name: "JavaScript",
      icon: "⚡",
      color: "from-yellow-300 to-yellow-500",
      description: "Programming Language",
    },
    {
      name: "MySQL",
      icon: "🗄️",
      color: "from-blue-600 to-blue-700",
      description: "Database",
    },
    {
      name: "Docker",
      icon: "🐳",
      color: "from-blue-500 to-indigo-600",
      description: "Containerization",
    },
    {
      name: "Node.js",
      icon: "🟢",
      color: "from-green-500 to-green-600",
      description: "Runtime Environment",
    },
    {
      name: "TensorFlow",
      icon: "🧠",
      color: "from-orange-400 to-red-500",
      description: "Machine Learning",
    },
    {
      name: "Git",
      icon: "📱",
      color: "from-gray-600 to-gray-700",
      description: "Version Control",
    },
    {
      name: "PHP",
      icon: "🔧",
      color: "from-purple-500 to-indigo-600",
      description: "Backend Language",
    },
    {
      name: "MongoDB",
      icon: "🍃",
      color: "from-green-400 to-green-600",
      description: "NoSQL Database",
    },
    {
      name: "Tailwind",
      icon: "🎨",
      color: "from-teal-400 to-blue-500",
      description: "CSS Framework",
    },
  ];

  const filterCategories = ["All Projects", "React & Laravel", "AI & Data"];

  const filteredProjects =
    activeFilter === "All Projects" ? projects : projects.filter((project) => project.category === activeFilter);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const themeClasses = darkMode
    ? {
        background: 'min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white',
        nav: 'fixed top-0 w-full bg-gray-900/80 backdrop-blur-xl border-b border-gray-700 z-50 shadow-sm',
        card: 'bg-gray-800 border-gray-700',
        text: 'text-white',
        textSecondary: 'text-gray-300',
        textMuted: 'text-gray-400',
        section: 'bg-gradient-to-r from-gray-800 to-gray-900',
      }
    : {
        background: 'min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 text-gray-800',
        nav: 'fixed top-0 w-full bg-white/80 backdrop-blur-xl border-b border-gray-200 z-50 shadow-sm',
        card: 'bg-white border-gray-100',
        text: 'text-gray-800',
        textSecondary: 'text-gray-600',
        textMuted: 'text-gray-500',
        section: 'bg-gradient-to-r from-gray-50 to-indigo-50',
      };

  return (
    <AppLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode} themeClasses={themeClasses} scrollToSection={scrollToSection}>
      <HeroSection darkMode={darkMode} themeClasses={themeClasses} scrollToSection={scrollToSection} />
      <AboutSection themeClasses={themeClasses} />
      <ExperienceSection themeClasses={themeClasses} darkMode={darkMode} />
      <ProjectsSection
        themeClasses={themeClasses}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        filteredProjects={filteredProjects}
        filterCategories={filterCategories}
      />
      <TechnologiesSection themeClasses={themeClasses} technologies={technologies} />
      <EducationSection themeClasses={themeClasses} darkMode={darkMode} />
      <AvailabilitySection
        themeClasses={themeClasses}
        currentTime={currentTime}
        scrollToSection={scrollToSection}
        darkMode={darkMode}
      />
      <ContactSection themeClasses={themeClasses} darkMode={darkMode} scrollToSection={scrollToSection} />
    </AppLayout>
  );
};

export default Portfolio;

```

