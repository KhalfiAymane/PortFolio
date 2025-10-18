````
import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle, Sparkles, MessageSquare, User, AtSign } from 'lucide-react';

const ContactSection = ({ themeClasses, darkMode, scrollToSection }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [focusedField, setFocusedField] = useState(null);

  // Floating particles animation
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 10
    }));
    setParticles(newParticles);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 relative z-10 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full opacity-30"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-indigo-600 mr-3 animate-pulse" />
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <Sparkles className="w-8 h-8 text-purple-600 ml-3 animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
          <p className={`text-xl ${themeClasses.textSecondary} max-w-3xl mx-auto leading-relaxed`}>
            Have a project in mind? Let's collaborate and create something extraordinary together.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form - Left Side */}
          <div className={`${themeClasses.card} rounded-3xl p-8 md:p-10 shadow-2xl border backdrop-blur-sm relative overflow-hidden group`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${darkMode ? 'from-indigo-900/20 to-purple-900/20' : 'from-indigo-50 to-purple-50'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            
            <div className="relative z-10">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${themeClasses.text}`}>Send Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <div className="relative">
                  <label className={`block text-sm font-semibold ${themeClasses.text} mb-2`}>
                    Your Name
                  </label>
                  <div className="relative">
                    <User className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${focusedField === 'name' ? 'text-indigo-600' : themeClasses.textMuted} transition-colors duration-300`} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full pl-12 pr-4 py-4 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-800'} border-2 rounded-xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all duration-300 outline-none`}
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="relative">
                  <label className={`block text-sm font-semibold ${themeClasses.text} mb-2`}>
                    Email Address
                  </label>
                  <div className="relative">
                    <AtSign className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${focusedField === 'email' ? 'text-indigo-600' : themeClasses.textMuted} transition-colors duration-300`} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full pl-12 pr-4 py-4 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-800'} border-2 rounded-xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all duration-300 outline-none`}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="relative">
                  <label className={`block text-sm font-semibold ${themeClasses.text} mb-2`}>
                    Subject
                  </label>
                  <div className="relative">
                    <Mail className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${focusedField === 'subject' ? 'text-indigo-600' : themeClasses.textMuted} transition-colors duration-300`} />
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full pl-12 pr-4 py-4 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-800'} border-2 rounded-xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all duration-300 outline-none`}
                      placeholder="Project Inquiry"
                    />
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="relative">
                  <label className={`block text-sm font-semibold ${themeClasses.text} mb-2`}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows="5"
                    className={`w-full px-4 py-4 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-800'} border-2 rounded-xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all duration-300 outline-none resize-none`}
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>Message Sent!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <div className="bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm font-medium animate-slide-up">
                    Thank you! I'll get back to you soon.
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Right Side - Contact Info & Animation */}
          <div className="space-y-6">
            {/* Animated Illustration */}
            <div className={`${themeClasses.card} rounded-3xl p-8 shadow-2xl border backdrop-blur-sm relative overflow-hidden group`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${darkMode ? 'from-purple-900/20 to-pink-900/20' : 'from-purple-50 to-pink-50'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    {/* Animated Circles */}
                    <div className="w-64 h-64 relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full opacity-20 animate-ping"></div>
                      <div className="absolute inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-30 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                      <div className="absolute inset-8 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full opacity-40 animate-ping" style={{ animationDelay: '1s' }}></div>
                      
                      {/* Central Icon */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl animate-float">
                          <Mail className="w-16 h-16 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <h3 className={`text-2xl font-bold ${themeClasses.text} mb-3`}>
                    Let's Start a Conversation
                  </h3>
                  <p className={`${themeClasses.textSecondary} leading-relaxed`}>
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href="mailto:aymane.khalfi@gmail.com"
                className={`group ${themeClasses.card} rounded-2xl p-6 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}
              >
                <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-red-900/20 to-pink-900/20' : 'bg-gradient-to-br from-red-50 to-pink-50'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h4 className={`text-sm font-bold ${themeClasses.text} group-hover:text-indigo-600 transition-colors duration-300`}>Email</h4>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/aymane-khalfi"
                className={`group ${themeClasses.card} rounded-2xl p-6 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}
              >
                <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-blue-900/20 to-indigo-900/20' : 'bg-gradient-to-br from-blue-50 to-indigo-50'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <Linkedin className="w-6 h-6 text-white" />
                  </div>
                  <h4 className={`text-sm font-bold ${themeClasses.text} group-hover:text-indigo-600 transition-colors duration-300`}>LinkedIn</h4>
                </div>
              </a>

              <a
                href="https://github.com/aymane-khalfi"
                className={`group ${themeClasses.card} rounded-2xl p-6 shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center relative overflow-hidden`}
              >
                <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-gray-800/20 to-slate-800/20' : 'bg-gradient-to-br from-gray-50 to-slate-50'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-r from-gray-700 to-gray-900 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <Github className="w-6 h-6 text-white" />
                  </div>
                  <h4 className={`text-sm font-bold ${themeClasses.text} group-hover:text-indigo-600 transition-colors duration-300`}>GitHub</h4>
                </div>
              </a>
            </div>

            {/* Call to Action */}
            <div className={`bg-gradient-to-r ${darkMode ? 'from-gray-800 to-gray-700 border-gray-600' : 'from-indigo-50 to-purple-50 border-indigo-100'} rounded-3xl p-8 border shadow-lg`}>
              <h3 className={`text-2xl font-bold ${themeClasses.text} mb-4`}>
                Looking for a Developer?
              </h3>
              <p className={`${themeClasses.textSecondary} mb-6`}>
                I'm currently available for freelance projects and full-time opportunities.
              </p>
              <button
                onClick={() => scrollToSection('projects')}
                className={`w-full px-6 py-3 border-2 border-indigo-600 rounded-xl text-indigo-600 font-bold hover:${darkMode ? 'bg-indigo-900/20' : 'bg-indigo-50'} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
              >
                View My Work
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
````