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