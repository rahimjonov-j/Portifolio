import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const About = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const skills = [
    'React', 'Vite', 'JavaScript (ES7+)', 'TypeScript',
    'HTML5', 'CSS3', 'Tailwind', 'Framer Motion',
    'UI/UX Design'
  ];

  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">{t.about.title}</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
          {/* Bio Card */}
          <div className="glass-card p-10 flex flex-col gap-6 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {/* Profile Image - start aligned */}
            <div className="flex justify-start">
              <div
                className="w-36 h-36 rounded-full overflow-hidden flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-105 shrink-0"
                style={{ border: '2px solid var(--accent-color)', background: 'var(--glass-bg)' }}
              >
                <img src="/profile.png" alt={t.about.profileAlt} className="w-full h-full object-cover" />
              </div>
            </div>
            <p>
              {t.about.bioPrefix}
              <span className="text-blue-600 font-sans font-semibold">{t.about.name}</span>
              {t.about.bioMiddle}
              <span className="text-blue-600 font-sans font-semibold">{t.about.role}</span>
              {t.about.bioSuffix}
            </p>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>{t.about.skillsTitle}</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  className="tag-badge cursor-default"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  whileHover={{ y: -3 }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
