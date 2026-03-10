import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const Projects = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const displayProjects = projectsData.slice(0, 4);
  const getLocalizedValue = (value) => {
    if (value && typeof value === 'object') {
      return value[language] ?? value.uz ?? value.en ?? '';
    }

    return value;
  };

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">{t.projects.sectionTitle}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-8">
          {displayProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="glass-card group flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Image with link overlay */}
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
                  <a href={project.github} target='blank' className="w-12 h-12 rounded-full flex items-center justify-center bg-white text-black hover:bg-blue-400 hover:text-white transition-all duration-300" aria-label={t.projects.githubAria}>
                    <Github size={20} />
                  </a>
                  <a href={project.demo} target='blank' className="w-12 h-12 rounded-full flex items-center justify-center bg-white text-black hover:bg-blue-400 hover:text-white transition-all duration-300" aria-label={t.projects.liveDemoAria}>
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Content */}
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

        <div className="flex justify-center mt-4">
          <Link to="/projects" className="btn-secondary inline-flex items-center gap-2">
            {t.projects.viewAll} <ArrowRight size={18} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
