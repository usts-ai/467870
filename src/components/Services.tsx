import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: "Applications Luxe",
      description: "Expériences premium pour les marques de luxe avec des interfaces sophistiquées et des fonctionnalités exclusives.",
      icon: "💎",
      color: "from-yellow-400 to-orange-500",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop&crop=center"
    },
    {
      title: "Plateformes de Rencontre",
      description: "Applications sociales innovantes avec matching intelligent et expériences utilisateur engageantes.",
      icon: "💕",
      color: "from-pink-400 to-rose-500",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop&crop=center"
    },
    {
      title: "Solutions Digitales",
      description: "Applications métier sur-mesure pour optimiser vos processus et améliorer votre productivité.",
      icon: "⚡",
      color: "from-blue-400 to-cyan-500",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop&crop=center"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99] as any
      }
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-slate-900 to-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nos <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Expertises</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Nous créons des applications exceptionnelles dans trois domaines d'excellence, 
            alliant innovation technologique et design premium.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 shadow-2xl"
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 overflow-hidden">
                <img 
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
              </div>

              <div className="relative z-10 p-8">
                {/* Icon */}
                <motion.div
                  className="text-6xl mb-6 text-center"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {service.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 text-center">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-center leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Button */}
                <motion.button
                  className={`w-full bg-gradient-to-r ${service.color} text-white py-3 rounded-xl font-semibold shadow-lg`}
                  whileHover={{ 
                    boxShadow: "0 10px 25px rgba(0,255,255,0.2)",
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  En savoir plus
                </motion.button>
              </div>

              {/* Animated border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                style={{ padding: '2px' }}>
                <div className="w-full h-full bg-gray-800 rounded-2xl"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-8">Technologies de pointe</h3>
          <div className="flex flex-wrap justify-center items-center gap-6">
            {['React Native', 'React.js', 'Node.js', 'MongoDB', 'Firebase', 'Stripe'].map((tech, index) => (
              <motion.div
                key={tech}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-6 py-3 text-gray-300"
                whileHover={{ 
                  scale: 1.1,
                  backgroundColor: 'rgba(0,255,255,0.1)',
                  borderColor: 'rgba(0,255,255,0.5)'
                }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
