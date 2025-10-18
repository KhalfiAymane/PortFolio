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
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 }); // this is the initial mouse cordinates
  const [isVisible, setIsVisible] = useState({});
  const [currentTime, setCurrentTime] = useState<Date | null>(null); // Initialize the currenttime as null and it change when use effect start
  const [darkMode, setDarkMode] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null); //this variable hold intersectionobserver which observe the chaange between the target element(id of the element) and it is used for animations to make them visible,we used useRef so that the page doesnt re-render whenever we scroll down to a specific animation and this useref also is initialized as null 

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
