import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6" id="home">
      <div className="text-center z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="block text-xl font-medium mb-4" style={{ color: 'var(--accent-color)' }}>
            {t.hero.greeting}
          </span>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-7xl font-extrabold leading-tight tracking-tighter mb-6"
          style={{ color: 'var(--text-primary)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {t.hero.title}<br />
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(135deg, var(--accent-color), #8b5cf6)' }}
          >
            {t.hero.highlight}
          </span>
        </motion.h1>

        <motion.p
          className="text-xl mb-12 max-w-xl mx-auto"
          style={{ color: 'var(--text-secondary)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a href="#projects" className="btn-primary group">
            {t.hero.viewProjects}
            <ArrowRight className="ml-2 transition-transform duration-200 group-hover:translate-x-1" size={18} />
          </a>
          <a href="#contact" className="btn-secondary">
            {t.hero.contactMe}
          </a>
        </motion.div>
      </div>

      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
    </section>
  );
};

export default Hero;
