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