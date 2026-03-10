import { motion } from 'framer-motion';
import { Mail, Linkedin, Twitter, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const email = 'javohirrahimjonov546@gmail.com';

  const socials = [
    { name: 'Email', icon: <Mail size={24} />, href: `mailto:${email}` },
    { name: 'GitHub', icon: <Github size={24} />, href: 'https://github.com/rahimjonov-j' },
    { name: 'LinkedIn', icon: <Linkedin size={24} />, href: 'https://www.linkedin.com/in/javohir-rahimjonov-b373373b0/' },
    { name: 'Twitter', icon: <Twitter size={24} />, href: 'https://x.com/JavohirR30297' }
  ];

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
      >
        <div className="flex flex-col items-start">
          <h2 className="section-title text-left" style={{ textAlign: 'left', marginBottom: '1rem' }}>
            {t.contact.title}
          </h2>
          <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t.contact.description}
          </p>
          <a href={`mailto:${email}`} className="btn-primary">
            {t.contact.sayHello}
          </a>
        </div>

        <div className="glass-card p-8 text-center">
          <h3 className="text-2xl font-semibold mb-8" style={{ color: 'var(--text-primary)' }}>
            {t.contact.connectTitle}
          </h3>
          <div className="grid grid-cols-2 gap-5">
            {socials.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                className="flex flex-col items-center gap-3 p-5 rounded-xl transition-all duration-300"
                style={{ background: 'var(--glass-bg)' }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.3 }}
                whileHover={{ y: -4 }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className="w-14 h-14 rounded-full glass flex items-center justify-center transition-all duration-300"
                  style={{ color: 'var(--accent-color)' }}
                >
                  {social.icon}
                </div>
                <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {social.name}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
