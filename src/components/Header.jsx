import { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Главная' },
    { id: 'about', label: 'Обо мне' },
    { id: 'skills', label: 'Навыки' },
    { id: 'projects', label: 'Проекты' },
    { id: 'contact', label: 'Контакты' },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileOpen(false);
    }
  };

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`} id="header">
      <div className="header__container container">
        <a href="#home" className="header__logo" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>
          <span className="header__logo-bracket">&lt;</span>
          <span className="header__logo-text">Dev</span>
          <span className="header__logo-bracket">/&gt;</span>
        </a>

        <nav className={`header__nav ${isMobileOpen ? 'header__nav--open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`header__link ${activeSection === link.id ? 'header__link--active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollTo(link.id); }}
            >
              {link.label}
              {activeSection === link.id && <span className="header__link-indicator" />}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="header__cta btn btn-primary"
          onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
        >
          Связаться
        </a>

        <button
          className={`header__burger ${isMobileOpen ? 'header__burger--open' : ''}`}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Меню"
          id="mobile-menu-toggle"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {isMobileOpen && <div className="header__overlay" onClick={() => setIsMobileOpen(false)} />}
    </header>
  );
};

export default Header;
