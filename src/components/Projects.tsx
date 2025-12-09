import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Mental Health Care App',
      description: 'Developed a mobile application using Flutter and Firebase to track user\'s mental health, including mood, sleep, and activity levels',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Flutter', 'Firebase'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      title: 'IMDB CLONE ',
      description: 'Built a responsive movie browsing web app using React.js and TMDb API to fetch trending, popular, and top-rated movies in real time.',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'Rest API', 'Tailwind CSS'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      title: 'Index of economic Analysis Dashboard',
      description: '•	Created interactive dashboards to evaluate the relationship between economic freedom indicators (like government integrity, investment freedom) and national prosperity metrics.',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Tableau'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with React and TypeScript. Features smooth animations and optimized performance.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900"></div>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_24%,rgba(75,85,99,0.3)_25%,rgba(75,85,99,0.3)_26%,transparent_27%,transparent_74%,rgba(75,85,99,0.3)_75%,rgba(75,85,99,0.3)_76%,transparent_77%)] bg-[length:20px_20px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
             Projects
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-up">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 bg-gray-800/50 backdrop-blur-sm border border-gray-600/30 ${
                project.featured ? 'lg:col-span-2 xl:col-span-1' : ''
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <a
                        href={project.liveUrl}
                        className="bg-gray-800/90 text-gray-200 p-3 rounded-lg hover:bg-gray-700 hover:scale-110 transition-all duration-300 backdrop-blur-sm border border-gray-600/50"
                      >
                        <ExternalLink size={20} />
                      </a>
                      <a
                        href={project.githubUrl}
                        className="bg-gray-800/90 text-gray-200 p-3 rounded-lg hover:bg-gray-700 hover:scale-110 transition-all duration-300 backdrop-blur-sm border border-gray-600/50"
                      >
                        <Github size={20} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-sm bg-gradient-to-r from-indigo-900/50 to-purple-900/50 text-indigo-300 rounded-full hover:scale-105 transition-transform duration-200 cursor-pointer border border-indigo-700/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in animation-delay-1000">
          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 hover:scale-105 hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
            <span className="relative z-10">View All Projects</span>
            <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;