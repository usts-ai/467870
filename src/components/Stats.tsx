import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Stats: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    {
      number: 50,
      suffix: '+',
      label: 'Applications Développées',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      number: 98,
      suffix: '%',
      label: 'Taux de Satisfaction Client',
      color: 'from-green-400 to-emerald-500'
    },
    {
      number: 15,
      suffix: 'M+',
      label: 'Utilisateurs Actifs',
      color: 'from-purple-400 to-pink-500'
    },
    {
      number: 24,
      suffix: '/7',
      label: 'Support Client',
      color: 'from-orange-400 to-red-500'
    }
  ];

  const AnimatedNumber: React.FC<{ number: number; suffix: string; duration: number }> = ({ number, suffix, duration }) => {
    const [current, setCurrent] = React.useState(0);

    React.useEffect(() => {
      if (isInView) {
        const increment = number / (duration * 60);
        let currentNumber = 0;
        const timer = setInterval(() => {
          currentNumber += increment;
          if (currentNumber >= number) {
            setCurrent(number);
            clearInterval(timer);
          } else {
            setCurrent(Math.floor(currentNumber));
          }
        }, 1000 / 60);

        return () => clearInterval(timer);
      }
    }, [number, duration]);

    return <span>{current}{suffix}</span>;
  };

  return (
    <section className="py-20 bg-gradient-to-r from-slate-800 via-gray-900 to-slate-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nos <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Résultats</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Des chiffres qui parlent de notre expertise et de notre engagement envers l'excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center group"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="relative mb-6">
                {/* Animated circle background */}
                <motion.div
                  className={`w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full bg-gradient-to-br ${stat.color} p-1`}
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center">
                    <motion.div
                      className={`text-2xl md:text-3xl font-bold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                    >
                      <AnimatedNumber number={stat.number} suffix={stat.suffix} duration={2} />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Glow effect */}
                <motion.div
                  className={`absolute inset-0 w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`}
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </div>

              <motion.h3
                className="text-lg md:text-xl font-semibold text-white mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                viewport={{ once: true }}
              >
                {stat.label}
              </motion.h3>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-300 mb-8">
            Rejoignez nos clients satisfaits et donnez vie à votre projet d'application mobile
          </p>
          <motion.button
            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-2xl"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(0,255,255,0.3)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Commencer maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
