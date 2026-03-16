import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Palette, 
  ShoppingCart, 
  Zap, 
  Database, 
  Sprout,
  Server,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Website Development',
    description: 'Custom websites built from scratch with modern technologies, clean code, and optimal performance.',
    features: [
      'Custom Design & Development',
      'Responsive Layouts',
      'SEO Optimized',
      'Fast Loading Speed',
    ],
  },
  {
    icon: Sprout,
    title: 'MERN Stack Development',
    description: 'Full-stack web applications using MongoDB, Express, React, and Node.js for scalable solutions.',
    features: [
      'RESTful API Development',
      'React Frontend',
      'Node.js Backend',
      'MongoDB Database',
    ],
  },
  {
    icon: Database,
    title: 'MEAN Stack Development',
    description: 'Enterprise applications with MongoDB, Express, Angular, and Node.js for robust architecture.',
    features: [
      'Angular Frontend',
      'TypeScript Support',
      'Scalable Architecture',
      'Real-time Features',
    ],
  },
  
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive user interfaces that provide exceptional user experiences.',
    features: [
      'Wireframing & Prototyping',
      'User Research',
      'Visual Design',
      'Interactive Animations',
    ],
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Development',
    description: 'Feature-rich online stores with secure payments and inventory management.',
    features: [
      'Shopping Cart Integration',
      'Payment Gateway',
      'Admin Dashboard',
      'Inventory Management',
    ],
  },
  {
    icon: Zap,
    title: 'Website Optimization',
    description: 'Performance optimization to ensure your website loads fast and ranks well.',
    features: [
      'Speed Optimization',
      'SEO Audit & Fixes',
      'Core Web Vitals',
      'Mobile Optimization',
    ],
  },
  {
    icon: Server,
    title: '.NET Development',
    description: 'Enterprise-grade applications using Microsoft .NET technologies like ASP.NET Core, C#, and SQL Server for secure and scalable solutions.',
    features: [
      'ASP.NET Core Backend',
      'C# Programming',
      'RESTful API Development',
      'Secure & Scalable Architecture',
    ],
  },
];

const Services = () => {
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
              Our Services
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Premium <span className="gradient-text">Web Development</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We deliver cutting-edge web solutions using the latest technologies. 
              From concept to deployment, we bring your digital vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="service-card glass-card card-lift p-8 group"
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-cactus-green/10 flex items-center justify-center mb-6 group-hover:bg-cactus-green/20 transition-colors">
                  <service.icon className="w-8 h-8 text-cactus-green" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-cactus-green flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a href="/contact" className="inline-flex items-center gap-2 text-cactus-green font-medium group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-cactus-dark-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-gray-400 text-lg">
              A streamlined approach to deliver exceptional results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'We learn about your business, goals, and requirements.' },
              { step: '02', title: 'Design', desc: 'Creating wireframes and visual designs that match your brand.' },
              { step: '03', title: 'Development', desc: 'Building your website with clean, scalable code.' },
              { step: '04', title: 'Launch', desc: 'Testing, optimization, and deploying your site live.' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-bold gradient-text mb-4 opacity-30">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Tech Stack</span>
            </h2>
            <p className="text-gray-400 text-lg">
              We use industry-leading technologies to build modern web applications.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {['React', 'Node.js', 'Express', 'MongoDB', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-6 py-3 rounded-xl bg-glass border border-glass-border text-gray-300 hover:border-cactus-green/50 hover:text-cactus-green transition-colors"
              >
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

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
              Ready to <span className="gradient-text">Start?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Let's discuss your project and create something amazing together.
            </p>
            <a
              href="/contact"
              className="glow-button text-lg px-8 py-4 inline-flex items-center gap-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
