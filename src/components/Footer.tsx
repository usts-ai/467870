import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: "Services",
      links: ["Applications Luxe", "Plateformes de Rencontre", "Solutions Digitales", "Consulting"]
    },
    {
      title: "Technologies",
      links: ["React Native", "React.js", "Node.js", "MongoDB", "Firebase"]
    },
    {
      title: "Entreprise",
      links: ["À propos", "Équipe", "Carrières", "Blog", "Actualités"]
    },
    {
      title: "Support",
      links: ["Contact", "Documentation", "FAQ", "Support 24/7"]
    }
  ];

  const socialIcons = [
    { name: "LinkedIn", icon: "💼", color: "from-blue-500 to-blue-600" },
    { name: "Twitter", icon: "🐦", color: "from-cyan-400 to-blue-400" },
    { name: "GitHub", icon: "⚡", color: "from-gray-600 to-gray-700" },
    { name: "Dribbble", icon: "🎨", color: "from-pink-500 to-rose-500" }
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Top Section */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center space-x-3 mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-white font-bold text-2xl">MobileApps Studio</span>
            </motion.div>
            
            <p className="text-gray-400 mb-6 leading-relaxed">
              Nous créons des applications mobiles et web exceptionnelles qui transforment 
              vos idées en succès digital. Innovation, design et performance au service de vos projets.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-full flex items-center justify-center text-white transition-all duration-300`}
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: "0 10px 25px rgba(0,255,255,0.3)",
                    y: -3
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold text-white mb-4 relative">
                {section.title}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-600"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: sectionIndex * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                />
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: sectionIndex * 0.1 + linkIndex * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <motion.a
                      href="#"
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center group"
                      whileHover={{ x: 5 }}
                    >
                      <motion.span
                        className="w-0 h-0.5 bg-cyan-400 mr-2 group-hover:w-4 transition-all duration-300"
                      />
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Section */}
        <motion.div
          className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-gray-700/50"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="md:flex items-center justify-between">
            <div className="md:w-1/2 mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-white mb-2">
                Restez informé de nos dernières innovations
              </h3>
              <p className="text-gray-400">
                Recevez nos actualités, conseils et nouveautés directement dans votre boîte mail.
              </p>
            </div>
            <div className="md:w-1/2 md:pl-8">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 bg-gray-800/50 border border-gray-600 rounded-l-full px-6 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition-colors duration-300"
                />
                <motion.button
                  className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-3 rounded-r-full font-semibold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  S'abonner
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 mb-4 md:mb-0">
            <p className="text-gray-400 text-sm">
              © 2024 MobileApps Studio. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              {['Politique de confidentialité', 'Conditions d\'utilisation', 'Cookies'].map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            className="flex items-center space-x-2 text-gray-400 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            <span>Développé avec</span>
            <motion.span
              className="text-red-500 text-lg"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ❤️
            </motion.span>
            <span>par notre équipe</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating action button */}
      <motion.button
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-full shadow-2xl z-50 flex items-center justify-center"
        whileHover={{ 
          scale: 1.1,
          boxShadow: "0 20px 40px rgba(0,255,255,0.4)"
        }}
        whileTap={{ scale: 0.9 }}
        animate={{ 
          y: [0, -10, 0],
        }}
        transition={{ 
          y: { duration: 2, repeat: Infinity },
          scale: { duration: 0.2 },
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span className="text-2xl">↑</span>
      </motion.button>
    </footer>
  );
};

export default Footer;
