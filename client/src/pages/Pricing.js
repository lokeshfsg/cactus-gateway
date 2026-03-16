import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, X, Sprout, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Startup',
      price: '$499',
      description: 'Perfect for small businesses and startups looking to establish their online presence.',
      features: [
        { name: '5 Pages Website', included: true },
        { name: 'Responsive Design', included: true },
        { name: 'Contact Form', included: true },
        { name: 'Basic SEO', included: true },
        { name: 'Social Media Integration', included: true },
        { name: '1 Month Support', included: true },
        { name: 'Custom Design', included: false },
        { name: 'E-Commerce Functionality', included: false },
        { name: 'CMS Integration', included: false },
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Business',
      price: '$999',
      description: 'Ideal for growing businesses that need advanced features and more pages.',
      features: [
        { name: '10 Pages Website', included: true },
        { name: 'Responsive Design', included: true },
        { name: 'Contact Form', included: true },
        { name: 'Advanced SEO', included: true },
        { name: 'Social Media Integration', included: true },
        { name: '3 Months Support', included: true },
        { name: 'Custom Design', included: true },
        { name: 'E-Commerce Functionality', included: false },
        { name: 'CMS Integration', included: true },
      ],
      cta: 'Get Started',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$2,499',
      description: 'Comprehensive solution for large businesses with complex requirements.',
      features: [
        { name: 'Unlimited Pages', included: true },
        { name: 'Responsive Design', included: true },
        { name: 'Contact Form', included: true },
        { name: 'Advanced SEO', included: true },
        { name: 'Social Media Integration', included: true },
        { name: '6 Months Support', included: true },
        { name: 'Custom Design', included: true },
        { name: 'E-Commerce Functionality', included: true },
        { name: 'CMS Integration', included: true },
      ],
      cta: 'Contact Us',
      popular: false,
    },
  ];

  const faqs = [
    {
      question: 'How long does it take to build a website?',
      answer: 'The timeline depends on the complexity of the project. A basic website typically takes 2-3 weeks, while more complex projects can take 4-8 weeks.',
    },
    {
      question: 'Do you offer ongoing maintenance?',
      answer: 'Yes, we offer monthly maintenance packages that include updates, security patches, and technical support.',
    },
    {
      question: 'What technologies do you use?',
      answer: 'We specialize in MERN and MEAN stack development, using React, Node.js, Express, MongoDB, and Angular for building modern web applications.',
    },
    {
      question: 'Do you provide hosting and domain registration?',
      answer: 'Yes, we can help you with domain registration and set up reliable hosting for your website.',
    },
    {
      question: 'Can you work with existing websites?',
      answer: 'Absolutely! We can redesign, rebuild, or enhance existing websites to improve performance and user experience.',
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
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-50" />
        
        <motion.div
          className="absolute top-1/4 -right-32 w-96 h-96 bg-cactus-green/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, -50, 0],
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
              Pricing Plans
            </span> REPLACE
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Simple, <span className="gradient-text">Transparent</span> Pricing
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Choose the perfect plan for your business. All plans include a dedicated project manager 
              and regular progress updates.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-cactus-dark-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`glass-card card-lift p-8 relative ${
                  plan.popular ? 'pricing-highlight' : ''
                }`}
              >
                {/* Plan Name */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                    {plan.price !== 'Custom' && <span className="text-gray-400">/project</span>}
                  </div>
                  <p className="text-gray-400 mt-4 text-sm">{plan.description}</p>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        feature.included 
                          ? 'bg-cactus-green/20 text-cactus-green' 
                          : 'bg-gray-800 text-gray-500'
                      }`}>
                        {feature.included ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <X className="w-3 h-3" />
                        )}
                      </div>
                      <span className={feature.included ? 'text-white' : 'text-gray-500'}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link to="/contact">
                  <motion.button
                    className={`w-full py-4 rounded-xl font-semibold transition-all ${
                      plan.popular
                        ? 'glow-button'
                        : 'outline-button'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {plan.cta}
                    <ArrowRight className="inline-block ml-2 w-5 h-5" />
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What's <span className="gradient-text">Included</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Every project comes with these essential features at no extra cost.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Responsive Design', desc: 'Looks great on all devices' },
              { title: 'SEO Optimization', desc: 'Rank higher in search results' },
              { title: 'Fast Loading', desc: 'Optimized for speed' },
              { title: 'SSL Certificate', desc: 'Secure your website' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-cactus-green/10 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6 text-cactus-green" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-cactus-dark-secondary">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Have questions? We've got answers.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6"
              >
                <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
                <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cactus-green/10 via-cactus-dark to-cactus-dark-secondary" />
        
        <motion.div
          className="absolute top-0 left-1/4 w-64 h-64 bg-cactus-green/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Still Have <span className="gradient-text">Questions?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Contact us for a free consultation and we'll help you find the perfect solution.
            </p>
            <Link to="/contact">
              <motion.button
                className="glow-button text-xl px-10 py-5"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get in Touch</span>
                <ArrowRight className="inline-block ml-2 w-6 h-6" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;

