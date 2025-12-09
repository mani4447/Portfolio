import React from 'react';
import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Download, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const roles = [
    'Full-Stack Developer',
    'UI/UX Designer',
    'React Specialist',
    'Frontend Engineer',
    'Web Developer',
    'Software Engineer'
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [roles.length]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 animate-gradient bg-300% animate-pulse">
                  Pavan !
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-300 font-light animate-fade-in animation-delay-300 h-8 flex items-center">
                <span 
                  className={`transition-all duration-500 ${
                    isAnimating 
                      ? 'opacity-0 transform translate-y-4' 
                      : 'opacity-100 transform translate-y-0'
                  }`}
                >
                  {roles[currentRoleIndex]}
                </span>
              </p>
            </div>

            <p className="text-lg text-gray-400 leading-relaxed animate-fade-in animation-delay-500">
              I create beautiful, functional, and user-friendly digital experiences. 
              With expertise in modern web technologies, I bring ideas to life through 
              clean code and thoughtful design.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-700">
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center gap-2 group">
                <Download size={20} />
                Download CV
                <div className="absolute inset-0 bg-white/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg font-medium hover:bg-indigo-600 hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
                View Projects
                <div className="absolute inset-0 bg-indigo-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 -z-10"></div>
              </button>
            </div>

            <div className="flex gap-6 animate-fade-in animation-delay-1000">
              {[
                { icon: Github, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Mail, href: '#' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="p-3 bg-white/10 backdrop-blur-sm rounded-full shadow-md hover:shadow-xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 text-gray-300 hover:text-indigo-400 group border border-white/20"
                >
                  <social.icon size={24} className="group-hover:rotate-12 transition-transform duration-300" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative animate-float">
            <div className="w-80 h-80 mx-auto bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 rounded-full shadow-2xl relative overflow-hidden animate-gradient bg-300%">
              <div className="absolute inset-4 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                <div className="w-60 h-60 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center text-6xl text-gray-600 hover:scale-105 transition-transform duration-300">
                  👨‍💻
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full opacity-70 animate-pulse-slow"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full opacity-50 animate-bounce-slow"></div>
            <div className="absolute top-1/2 -left-8 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-60 animate-blob"></div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={scrollToAbout}>
          <ChevronDown size={32} className="text-gray-500 hover:text-indigo-400 transition-colors duration-300" />
        </div>
      </div>
    </section>
  );
};

export default Hero;