import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Sprout } from 'lucide-react';
import axios from 'axios';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState([]);

  const defaultProjects = useMemo(() => [
    {
      _id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with secure payments, inventory management, and responsive design. Built with React, Node.js, and MongoDB.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
      category: 'E-Commerce',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
    },
    {
      _id: '2',
      title: 'SaaS Dashboard',
      description: 'Enterprise dashboard with real-time analytics, user management, and customizable widgets. Features a modern UI with dark mode support.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      category: 'MERN',
      technologies: ['React', 'Express', 'MongoDB', 'D3.js'],
      liveUrl: '#',
    },
    {
      _id: '3',
      title: 'Portfolio Website',
      description: 'Minimalist portfolio website with smooth animations and responsive layout. Perfect for creative professionals and agencies.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
      category: 'Website',
      technologies: ['React', 'Framer Motion', 'Tailwind CSS'],
      liveUrl: '#',
    },
    {
      _id: '4',
      title: 'Food Delivery App',
      description: 'Full-stack food delivery application with real-time order tracking, restaurant management, and driver app integration.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
      category: 'MERN',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Socket.io'],
      liveUrl: '#',
    },
    {
      _id: '5',
      title: 'Healthcare Portal',
      description: 'Secure healthcare management system with appointment scheduling, patient records, and telemedicine features.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      category: 'MERN',
      technologies: ['React', 'Express', 'MongoDB', 'HIPAA'],
      liveUrl: '#',
    },
    {
      _id: '6',
      title: 'Learning Management System',
      description: 'Online education platform with course creation, video streaming, progress tracking, and interactive quizzes.',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800',
      category: 'MERN',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
      liveUrl: '#',
    },
  ], []);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/portfolio');
        if (response.data.success && response.data.data.length > 0) {
          setProjects(response.data.data);
        } else {
          setProjects(defaultProjects);
        }
      } catch (error) {
        console.log('Using default projects');
        setProjects(defaultProjects);
      }
    };
    fetchProjects();
  }, [defaultProjects]); // eslint-disable-next-line react-hooks/exhaustive-deps

  const filters = ['All', 'Website', 'MERN', 'E-Commerce'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-50" />
        
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 bg-cactus-green/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glass border border-glass-border text-cactus-green text-sm mb-6">
              <Sprout className="w-4 h-4" />
              Our Portfolio
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Explore our latest work and see how we've helped businesses transform 
              their digital presence with cutting-edge solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {filters.map((f) => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  filter === f
                    ? 'bg-cactus-green text-cactus-dark'
                    : 'bg-glass border border-glass-border text-gray-300 hover:border-cactus-green/50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {f}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="portfolio-item group relative overflow-hidden rounded-2xl cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Image */}
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="portfolio-overlay">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-cactus-green/20 text-cactus-green mb-3">
                        {project.category}
                      </span>
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <p className="text-gray-300 text-sm line-clamp-2 mb-4">
                        {project.description}
                      </p>
                      <motion.button
                        className="inline-flex items-center gap-2 text-cactus-green font-medium"
                        whileHover={{ x: 5 }}
                      >
                        View Details <ExternalLink className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Gradient Border */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-cactus-green/50 transition-colors duration-300" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-glass border border-glass-border hover:border-cactus-green/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              <div className="mb-6 rounded-xl overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Content */}
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-cactus-green/20 text-cactus-green mb-3">
                  {selectedProject.category}
                </span>
                <h2 className="text-3xl font-bold mb-4">{selectedProject.title}</h2>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-300 mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies?.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg text-sm bg-glass border border-glass-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-button flex items-center gap-2"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>Live Demo</span>
                  </a>
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="outline-button flex items-center gap-2"
                    >
                      <Github className="w-5 h-5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-cactus-dark-secondary">
        <div className="absolute inset-0 bg-gradient-to-r from-cactus-green/5 to-transparent" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Have a Project in <span className="gradient-text">Mind?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Let's discuss your ideas and create something extraordinary together.
            </p>
            <a
              href="/contact"
              className="glow-button text-lg px-8 py-4 inline-flex items-center gap-2"
            >
              <span>Start Your Project</span>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
