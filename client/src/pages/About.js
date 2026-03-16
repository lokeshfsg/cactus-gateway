import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award, Calendar, Sprout } from 'lucide-react';

const About = () => {
  const timeline = [
    { year: '2024-11-04', title: 'Incorporation', desc: 'CACTUS GATEWAY SOLUTIONS PRIVATE LIMITED incorporated under CIN U70200AP2024PTC116533 with RoC-Vijayawada.' },
    { year: '2024-11-04', title: 'Directors Appointed', desc: 'GADUDALA BHAVANI (DIN 10826836) and GADUDHULA MANI KANTA SWAMI (DIN 10826837) appointed as directors.' },
    { year: '2024-11', title: 'Operations Begin', desc: 'Started web development services from registered office in Kovvur, Andhra Pradesh.' },
    { year: '2024-12', title: 'First Projects', desc: 'Delivered initial client projects establishing our MERN stack expertise.' },
    { year: '2025', title: 'Growth Phase', desc: 'Expanding team and services as Active company per MCA records.' },
  ];

  const team = [
    {
      name: 'GADUDALA BHAVANI',
      role: 'Director (DIN: 10826836)',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      bio: 'Director since incorporation on 04-11-2024. Leading strategic initiatives.',
    },
    {
      name: 'GADUDHULA MANI KANTA SWAMI',
      role: 'Director (DIN: 10826837)',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Director since incorporation on 04-11-2024. Driving technical excellence.',
    },
  ];

  const values = [
    { icon: Target, title: 'Mission', desc: 'To empower businesses with cutting-edge web solutions that drive growth and innovation.' },
    { icon: Eye, title: 'Vision', desc: 'To be the leading web development agency, known for excellence and innovation.' },
    { icon: Heart, title: 'Values', desc: 'Integrity, creativity, client success, and continuous learning guide everything we do.' },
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
              <Calendar className="w-4 h-4" />
              About CACTUS GATEWAY SOLUTIONS PRIVATE LIMITED
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Building Digital{' '}
              <span className="gradient-text">Excellence</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We're a team of passionate developers, designers, and strategists dedicated to creating 
              exceptional digital experiences that help businesses thrive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-cactus-dark-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-cactus-green/20 rounded-2xl" />
                <div className="relative bg-glass border border-glass-border rounded-2xl p-8">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600"
                    alt="Our Team"
                    className="rounded-xl w-full"
                  />
                  <motion.div
                    className="absolute -bottom-6 -right-6 bg-cactus-dark border border-cactus-green/30 rounded-xl p-6"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <div className="flex items-center gap-3">
                      <Award className="w-8 h-8 text-cactus-green" />
                      <div>
                        <div className="text-2xl font-bold gradient-text">5+</div>
                        <div className="text-sm text-gray-400">Years Experience</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  <strong>CACTUS GATEWAY SOLUTIONS PRIVATE LIMITED</strong> (CIN: <span className="font-mono text-cactus-green">U70200AP2024PTC116533</span>) is a Private Limited Company registered with RoC-Vijayawada (Reg No: 116533) on 04-11-2024. Classified as a non-government company limited by shares, we hold Authorised Capital of ₹10,00,000 and Paid-up Capital of ₹1,00,000.
                </p>
                <p>
                  <strong>Directors:</strong> GADUDALA BHAVANI (DIN: 10826836) and GADUDHULA MANI KANTA SWAMI (DIN: 10826837), appointed on incorporation date. Company Status: <span className="font-bold text-green-400">Active</span>.
                </p>
                <p>
                  <strong>Registered Address:</strong> 15-9-100715FF, WARD NO 11, Sri R R Ramakrishna Nagar, Kovvur, West Godavari, Andhra Pradesh, India 534350. <strong>Email:</strong> globalgateway91@gmail.com.
                </p>
                <p>
                  As a newly incorporated entity, we're focused on delivering exceptional MERN stack web solutions, pushing boundaries with modern technologies to drive client success.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Mission & Vision</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Driving innovation and excellence in everything we do.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card card-lift p-8 text-center group"
              >
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-cactus-green/10 flex items-center justify-center mx-auto mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <value.icon className="w-8 h-8 text-cactus-green" />
                </motion.div>
                <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                <p className="text-gray-400">{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-cactus-dark-secondary">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Key milestones that have shaped our growth.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-transparent via-cactus-green to-transparent" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="glass-card card-lift p-6 inline-block">
                      <div className="text-2xl font-bold gradient-text mb-2">{item.year}</div>
                      <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-cactus-green shadow-lg shadow-cactus-green/50 relative z-10" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The talented people behind our success.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cactus-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-gray-300 text-sm">{member.bio}</p>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-cactus-green">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cactus-green/5 to-transparent" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
<Sprout className="w-16 h-16 text-cactus-green mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">
              Join Our <span className="gradient-text">Success Story</span>
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Let's create something amazing together. Get in touch with us today.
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
}

export default About;

