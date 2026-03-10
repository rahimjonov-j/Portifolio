import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.about, href: '/#about', isLink: false },
    { name: t.nav.projects, href: '/projects', isLink: true },
    { name: t.nav.contact, href: '/#contact', isLink: false }
  ];

  const linkStyle = { color: 'var(--text-secondary)' };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 py-5 transition-all duration-300 ${isScrolled ? 'glass' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold tracking-tight" style={{ color: 'var(--accent-color)' }}>
      RJ
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.isLink ? (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium relative group transition-colors duration-300"
                style={linkStyle}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: 'var(--accent-color)' }} />
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium relative group transition-colors duration-300"
                style={linkStyle}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: 'var(--accent-color)' }} />
              </a>
            )
          )}
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={t.nav.languageSelector}
            className="rounded-md px-2 py-1 text-sm border transition-colors duration-300 focus:outline-none"
            style={{
              background: 'var(--glass-bg)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)'
            }}
          >
            <option value="uz">UZB</option>
            <option value="en">ENG</option>
          </select>
          <ThemeToggle />
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ color: 'var(--text-primary)' }}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden flex flex-col px-6 pb-4 border-t"
          style={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--border-color)' }}
        >
          {navLinks.map((link) =>
            link.isLink ? (
              <Link
                key={link.href}
                to={link.href}
                className="py-4 text-base font-medium border-b"
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="py-4 text-base font-medium border-b"
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            )
          )}
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={t.nav.languageSelector}
            className="mt-4 rounded-md px-3 py-2  text-sm border focus:outline-none"
            style={{
              background: 'var(--glass-bg)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)'
            }}
          >
            <option value="uz"  className='text-gray-950 bg-white dark:text-gray-100 dark:bg-gray-950'>UZB</option>
            <option value="en" className='text-gray-950 bg-white dark:text-gray-100 dark:bg-gray-950'>ENG</option>
          </select>
          <div className="pt-4"><ThemeToggle /></div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
