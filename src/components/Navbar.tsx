import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo';

const sectionIds = ['about', 'projects', 'experience', 'leadership', 'blog', 'games', 'contact'];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };
    const observer = new window.IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '0px 0px -60% 0px',
      threshold: 0.2,
    });
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: 'About', path: '/#about', id: 'about' },
    { name: 'Projects', path: '/#projects', id: 'projects' },
    { name: 'Experience', path: '/#experience', id: 'experience' },
    { name: 'Leadership', path: '/#leadership', id: 'leadership' },
    { name: 'Blogs', path: '/blog', id: 'blog' },
    { name: 'Games', path: '/games', id: 'games' },
    { name: 'Contact', path: '/#contact', id: 'contact' },
  ];

  const handleNavClick = (path: string, e: React.MouseEvent) => {
    setIsOpen(false);
    if (path.startsWith('/#')) {
      e.preventDefault();
      const targetId = path.substring(2);
      if (location.pathname === '/') {
        const element = document.getElementById(targetId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/', { replace: true });
        const scrollToTarget = () => {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            return true;
          }
          return false;
        };
        if (!scrollToTarget()) {
          const interval = setInterval(() => {
            if (scrollToTarget()) clearInterval(interval);
          }, 100);
          setTimeout(() => clearInterval(interval), 2000);
        }
      }
    }
  };

  return (
    <nav className="fixed top-0 z-50 h-14 w-full border-b border-[var(--hairline)] bg-ink-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6 md:px-8">
        <Link to="/" className="flex items-center gap-3">
          <Logo />
          <span className="hidden text-[16px] font-medium tracking-tight text-ink-text sm:inline">
            Mainak Saha
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(e) => handleNavClick(link.path, e)}
              className={`rounded-control px-3 py-2 text-[14px] transition-colors duration-150 ease-brand ${
                activeSection === link.id
                  ? 'bg-ink-raised text-ink-text'
                  : 'text-ink-secondary hover:text-ink-text'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button
          className="text-ink-secondary transition-colors hover:text-ink-text md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X className="h-[18px] w-[18px]" strokeWidth={1.5} /> : <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-b border-[var(--hairline)] bg-ink-bg px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={(e) => handleNavClick(link.path, e)}
                className={`rounded-control px-3 py-3 text-[14px] ${
                  activeSection === link.id ? 'bg-ink-raised text-ink-text' : 'text-ink-secondary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
