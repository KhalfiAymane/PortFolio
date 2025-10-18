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