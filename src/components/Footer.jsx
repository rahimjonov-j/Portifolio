import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer className="glass border-t mt-16" style={{ borderColor: 'var(--border-color)' }}>
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-center gap-6">
   
        <p className="text-sm text-center " style={{ color: 'var(--text-muted)' }}>
          &copy; {currentYear} {t.footer.brand}. {t.footer.rights}
        </p>
  
      </div>
    </footer>
  );
};

export default Footer;
