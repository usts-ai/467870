import React from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <motion.header 
      className="fixed w-full top-0 z-50 bg-gradient-to-r from-blue-900/95 via-purple-700/95 to-cyan-600/95 backdrop-blur-md shadow-2xl"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div 
          className="flex items-center space-x-3"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <span className="text-white font-bold text-xl">MobileApps Studio</span>
        </motion.div>

        <div className="hidden md:flex items-center space-x-8">
          {['Services', 'Projets', 'Technologies', 'Contact'].map((item, index) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-white/90 hover:text-cyan-400 transition-colors duration-300 font-medium"
              whileHover={{ scale: 1.1, y: -2 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        <motion.button 
          className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,255,255,0.3)" }}
          whileTap={{ scale: 0.95 }}
        >
          Démarrer un projet
        </motion.button>

        <div className="md:hidden">
          <motion.button 
            className="text-white p-2"
            whileTap={{ scale: 0.9 }}
          >
            <div className="w-6 h-6 flex flex-col justify-center">
              <span className="block w-full h-0.5 bg-white mb-1"></span>
              <span className="block w-full h-0.5 bg-white mb-1"></span>
              <span className="block w-full h-0.5 bg-white"></span>
            </div>
          </motion.button>
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;
