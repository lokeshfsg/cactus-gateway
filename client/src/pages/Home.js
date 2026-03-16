import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ParticleHero from '../components/ParticleHero';
import { 
  ArrowRight, 
  Rocket, 
  Headphones, 
  Code, 
  Palette,
  ShoppingCart,
  Search,
  Sprout,
  Star,
  ChevronDown
} from 'lucide-react';

const Home = () => {
  const features = [
    { icon: Palette, title: 'Modern Design', desc: 'Cutting-edge UI/UX that captures attention' },
    { icon: Rocket, title: 'Fast Performance', desc: 'Lightning-fast loading times for better UX' },
    { icon: Search, title: 'SEO Optimized', desc: 'Rank higher and attract more visitors' },
    { icon: Headphones, title: '24/7 Support', desc: 'Round-the-clock assistance for your needs' },
  ];

  const services = [
    { icon: Code, title: 'Website Development', desc: 'Custom websites tailored to your brand' },
    { icon: Sprout, title: 'MERN Stack', desc: 'Full-stack solutions with MongoDB, Express, React, Node' },
    { icon: ShoppingCart, title: 'E-Commerce', desc: 'Online stores that drive conversions' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      text: 'Cactus Gateway transformed our online presence. Their MERN stack expertise delivered a fast, scalable solution that exceeded our expectations.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Founder, DigitalHub',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      text: 'The team\'s attention to detail and creative approach made our project a huge success. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Emily Davis',
      role: 'Marketing Director, BrandCo',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      text: 'Professional, responsive, and talented. They delivered our e-commerce platform on time and with exceptional quality.',
      rating: 5,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <ParticleHero />
        {/* Animated Background */}
        <div className="absolute inset-0 bg-grid-pattern" />
        
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 bg-cactus-green/20 rounded-full blur-3xl"
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cactus-green/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glass border border-glass-border text-cactus-green text-sm">
              <span className="w-2 h-2 rounded-full bg-cactus-green animate-pulse" />
              Premium Web Development Agency
            </span>
          </motion.div>

          <motion.div className="typewriter-text overflow-hidden whitespace-nowrap border-r-2 border-cactus-green pr-2 mb-6">
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight inline-block"
              initial={{ opacity: 0, y: 30, width: 0 }}
              animate={{ opacity: 1, y: 0, width: '100%' }}
              transition={{ duration: 1.5, delay: 0.5 }}
            >
              We Build Powerful Websites & Web Apps
            </motion.h1>
          </motion.div>

          <motion.p
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Transform your digital presence with cutting-edge MERN & MEAN stack solutions. 
            We craft exceptional web experiences that drive growth.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/contact">
              <motion.button
                className="glow-button magnetic text-lg px-8 py-4 tilt-card"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Start Your Project</span>
                <ArrowRight className="inline-block ml-2 w-5 h-5" />
              </motion.button>
            </Link>
            <Link to="/portfolio">
              <motion.button
                className="outline-button magnetic text-lg px-8 py-4 tilt-card"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>View Our Work</span>
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="gradient-text">Cactus Gateway</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We combine technical excellence with creative innovation to deliver outstanding digital solutions.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card card-lift p-8 group"
              >
                <motion.div
                  className="w-14 h-14 rounded-2xl bg-cactus-green/10 flex items-center justify-center mb-6 group-hover:bg-cactus-green/20 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <feature.icon className="w-7 h-7 text-cactus-green" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-cactus-dark-secondary relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our <span className="gradient-text">Services</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-xl">
                Comprehensive web development solutions tailored to your business needs.
              </p>
            </div>
            <Link to="/services">
              <motion.button
                className="outline-button flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
              >
                View All Services
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card card-lift p-8 group cursor-pointer"
              >
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cactus-green/20 to-cactus-green-dark/10 flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <service.icon className="w-8 h-8 text-cactus-green" />
                </motion.div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.desc}</p>
                <motion.div
                  className="flex items-center gap-2 text-cactus-green font-medium"
                  whileHover={{ x: 5 }}
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cactus-green/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { number: '150+', label: 'Projects Completed' },
              { number: '50+', label: 'Happy Clients' },
              { number: '5+', label: 'Years Experience' },
              { number: '24/7', label: 'Support Available' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <motion.div 
                  className="text-5xl md:text-6xl font-bold gradient-text mb-2 bounce-glow"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-cactus-dark-secondary relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="gradient-text">Clients Say</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Don't just take our word for it - hear from our satisfied clients.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card card-lift p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-cactus-green/30"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cactus-green/10 via-cactus-dark to-cactus-dark-secondary" />
        
        {/* Animated Shapes */}
        <motion.div
          className="absolute top-0 left-1/4 w-64 h-64 bg-cactus-green/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-64 h-64 bg-cactus-green-dark/20 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to Transform Your{' '}
              <span className="gradient-text">Digital Presence?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Let's discuss your project and create something amazing together. 
              Our team is ready to bring your vision to life.
            </p>
            <Link to="/contact">
              <motion.button
                className="glow-button text-xl px-10 py-5"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get Started Today</span>
                <ArrowRight className="inline-block ml-2 w-6 h-6" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

