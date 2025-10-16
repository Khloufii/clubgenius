import { motion } from 'framer-motion'
import { Brain, Lightbulb, Target, Zap, BookOpen, Trophy } from 'lucide-react'

const Hero = () => {
  const floatingIcons = [
    { Icon: Brain, delay: 0, x: -100, y: -50 },
    { Icon: Lightbulb, delay: 0.2, x: 100, y: -80 },
    { Icon: Target, delay: 0.4, x: -80, y: 50 },
    { Icon: Zap, delay: 0.6, x: 120, y: 60 },
    { Icon: BookOpen, delay: 0.8, x: -120, y: 100 },
    { Icon: Trophy, delay: 1, x: 90, y: -120 }
  ]

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-lavender-50 pt-16">
      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map(({ Icon, delay, x, y }, i) => (
          <motion.div
            key={i}
            className="absolute text-primary opacity-10"
            style={{ left: `${50 + x/10}%`, top: `${50 + y/10}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.2, 1],
              y: [0, -20, 0]
            }}
            transition={{ 
              duration: 4,
              delay,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
          >
            <Icon className="w-16 h-16 md:w-24 md:h-24" />
          </motion.div>
        ))}
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient mb-6">
              GENIUS CLUB
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-4 font-heading">
              Centre Éducatif d'Excellence
            </p>
            <p className="text-lg md:text-xl text-gray-600 mb-12 leading-relaxed">
              Développez votre potentiel avec nos programmes innovants en mathématiques mentales, coaching cognitif et neurolearning
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <a href="#services" className="btn-primary text-lg px-8 py-4">
              Découvrir nos services
            </a>
            <a href="#game" className="btn-secondary text-lg px-8 py-4">
              Essayer le jeu mental
            </a>
          </motion.div>

          <motion.div
            className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { icon: Brain, text: 'Mathématiques Mentales' },
              { icon: Target, text: 'Performance & Concentration' },
              { icon: BookOpen, text: 'Coaching Scolaire' },
              { icon: Zap, text: 'Neurolearning' },
              { icon: Lightbulb, text: 'Cours de Soutien' },
              { icon: Trophy, text: 'Coaching Cognitif' }
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center gap-3 p-4 bg-white rounded-xl shadow-lg card-hover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <item.icon className="w-10 h-10 text-primary" />
                <span className="text-sm md:text-base font-medium text-gray-700 text-center">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 bg-primary rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero