import { useState, useEffect } from 'react';
import { Code } from 'lucide-react';

const Header = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'features', 'how-it-works', 'demo'];
      const scrollPosition = window.scrollY + 80;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo flex items-center gap-2">
          <Code size={24} className="text-accent" />
          <span className="logo-text">Refaktr.ai</span>
        </div>
        <div className="flex items-center gap-6">
          <nav className="nav-links">
            <a href='#hero' className={activeSection === 'hero' ? 'active' : ''}>Home</a>
            <a href="#features" className={activeSection === 'features' ? 'active' : ''}>Features</a>
            <a href="#how-it-works" className={activeSection === 'how-it-works' ? 'active' : ''}>How It Works</a>
            <a href="#demo" className={activeSection === 'demo' ? 'active' : ''}>Demo</a>
          </nav>
          <button className="btn btn-primary" style={{ borderRadius: '20px', padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Join Waitlist</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
