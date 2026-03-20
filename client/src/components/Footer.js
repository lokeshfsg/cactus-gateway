import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, Mail, Phone, MapPin, Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/lokeshfsg', label: 'GitHub' },
    { icon: Twitter, href: 'https://twitter.com/lokeshfsg', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/in/lokeshfsg', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/lokeshfsg', label: 'Instagram' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    'Website Development',
    'MERN Stack Development',
    'MEAN Stack Development',
    'UI/UX Design',
    'E-Commerce Development',
    'Website Optimization',
  ];

  return (
    <footer className="relative bg-cactus-dark-secondary border-t border-glass-border">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Sprout className="w-10 h-10 text-cactus-green" />
              </motion.div>
              <div>
                <span className="text-xl font-bold gradient-text">Cactus Gateway</span>
                <p className="text-[10px] text-gray-400 tracking-widest uppercase">Web Development</p>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              We build powerful websites and web applications using cutting-edge MERN and MEAN stack technologies. Let's grow your digital presence together.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-glass border border-glass-border flex items-center justify-center text-gray-400 hover:text-cactus-green hover:border-cactus-green/50 transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-cactus-green transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cactus-green/50" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cactus-green/50" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-cactus-green flex-shrink-0 mt-0.5" />
                <span>123 Tech Street, Silicon Valley, CA 94025</span>
              </li>
              <li>
                <a href="mailto:hello@cactusgateway.com" className="flex items-center gap-3 text-gray-400 hover:text-cactus-green transition-colors">
                  <Mail className="w-5 h-5 text-cactus-green flex-shrink-0" />
                  hello@cactusgateway.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-400 hover:text-cactus-green transition-colors">
                  <Phone className="w-5 h-5 text-cactus-green flex-shrink-0" />
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-glass-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Cactus Gateway. All rights reserved.
            </p>
  <div className="flex gap-6 text-sm">
              <a href="/privacy" className="text-gray-400 hover:text-cactus-green transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-gray-400 hover:text-cactus-green transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Sprout Decorations */}
      <motion.div
        className="absolute -bottom-20 -left-20 w-40 h-40 opacity-10"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Sprout className="w-full h-full text-cactus-green" />
      </motion.div>
      <motion.div
        className="absolute -top-20 -right-20 w-60 h-60 opacity-10"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <Sprout className="w-full h-full text-cactus-green" />
      </motion.div>
    </footer>
  );
};

export default Footer;

