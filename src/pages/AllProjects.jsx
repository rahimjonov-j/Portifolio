import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const AllProjects = () => {
  const { language } = useLanguage();
  const t = translations[language];
  useEffect(() => window.scrollTo(0, 0), []);
  const getLocalizedValue = (value) => {
    if (value && typeof value === 'object') {
      return value[language] ?? value.uz ?? value.en ?? '';
    }

    return value;
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 pt-32 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link
          to="/"
          className="btn-primary group inline-flex items-center gap-2 mb-8 text-base font-medium"
        >
          <ArrowLeft size={20} className="transition-transform duration-200 group-hover:translate-x-[-2px]" />
          {t.projects.backToHome}
        </Link>

        <h2 className="section-title text-left mt-4">{t.projects.allTitle}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              className="glass-card group flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div
                className="h-48 w-full relative overflow-hidden border-b"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <img
                  src={project.image}
                  alt={getLocalizedValue(project.title)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                  <a href={project.github} className="w-12 h-12 rounded-full flex items-center justify-center bg-white text-black hover:bg-blue-400 hover:text-white transition-all duration-300" aria-label={t.projects.githubAria}>
                    <Github size={20} />
                  </a>
                  <a href={project.demo} className="w-12 h-12 rounded-full flex items-center justify-center bg-white text-black hover:bg-blue-400 hover:text-white transition-all duration-300" aria-label={t.projects.liveDemoAria}>
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{getLocalizedValue(project.title)}</h3>
                <p className="text-sm mb-6 flex-grow leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{getLocalizedValue(project.description)}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag-badge">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AllProjects;
