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
