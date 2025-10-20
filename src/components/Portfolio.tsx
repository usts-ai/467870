import React from 'react';
import { motion } from 'framer-motion';

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: "LuxuryConnect",
      category: "Application Luxe",
      description: "Plateforme exclusive pour les amateurs de produits de luxe avec authentification premium.",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=400&fit=crop&crop=center",
      color: "from-yellow-400 to-orange-500",
      features: ["Authentification biométrique", "Marketplace exclusive", "Conciergerie 24/7"]
    },
    {
      title: "HeartMatch",
      category: "Rencontres",
      description: "Application de rencontres avec matching basé sur l'IA et géolocalisation avancée.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop&crop=center",
      color: "from-pink-400 to-rose-500",
      features: ["Matching IA", "Chat vidéo", "Événements locaux"]
    },
    {
      title: "BusinessFlow",
      category: "Solution B2B",
      description: "Suite complète de gestion d'entreprise avec analytics avancés et automatisation.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center",
      color: "from-blue-400 to-cyan-500",
      features: ["Dashboard temps réel", "Automatisation", "API complète"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99] as any
      }
    }
  };

  return (
    <section id="projets" className="py-20 bg-gradient-to-b from-gray-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-full blur-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nos <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Réalisations</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez quelques-unes de nos applications les plus innovantes, 
            chacune conçue pour révolutionner son secteur.
          </p>
        </motion.div>

        <motion.div
          className="space-y-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
            >
              {/* Project Image */}
              <motion.div
                className="lg:w-1/2 relative group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                  
                  {/* Overlay with play button */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <div className="w-0 h-0 border-l-8 border-l-gray-800 border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
                    </div>
                  </motion.div>
                </div>

                {/* Floating phone mockup */}
                <motion.div
                  className="absolute -bottom-6 -right-6 w-24 h-48 bg-gray-800 rounded-2xl border-2 border-gray-600 shadow-2xl overflow-hidden"
                  animate={{
                    y: [0, -10, 0],
                    rotateY: [0, 5, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                  }}
                >
                  <div className={`h-8 bg-gradient-to-r ${project.color}`}></div>
                  <div className="p-2 space-y-1">
                    <div className="w-full h-1 bg-gray-600 rounded"></div>
                    <div className="w-3/4 h-1 bg-gray-600 rounded"></div>
                    <div className="w-1/2 h-1 bg-gray-600 rounded"></div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Project Content */}
              <div className="lg:w-1/2 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${project.color} text-white mb-4`}>
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </motion.div>

                {/* Features */}
                <motion.div
                  className="space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  {project.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      className="flex items-center text-gray-300"
                      whileHover={{ x: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color} mr-3`}></div>
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <motion.button
                    className={`bg-gradient-to-r ${project.color} text-white px-8 py-4 rounded-full font-semibold shadow-lg`}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 15px 30px rgba(0,0,0,0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Voir le projet
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Prêt à créer votre prochaine application ?
          </h3>
          <p className="text-gray-300 mb-8">
            Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé.
          </p>
          <motion.button
            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-2xl"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(0,255,255,0.3)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Démarrer un projet
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
