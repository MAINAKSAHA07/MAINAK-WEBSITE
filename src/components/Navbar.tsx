import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ThemeToggle from './ui/ThemeToggle';
import { mainResumePdfHref } from '../constants/resumeUrls';

const navLinks = [
  { name: 'Work', id: 'work' },
  { name: 'Experience', id: 'experience' },
  { name: 'About', id: 'about' },
  { name: 'Writing', id: 'writing' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section in view (home page only).
  useEffect(() => {
    if (location.pathname !== '/') {
      setActive(location.pathname.startsWith('/blog') ? 'writing' : location.pathname.startsWith('/work') ? 'work' : '');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => setOpen(false), [location.pathname]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(null, '', `#${id}`);
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? 'border-b hairline bg-ink-bg/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="container flex h-[72px] items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Mainak Saha, home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pastel-butter font-display text-[17px] text-deep-butter transition-transform duration-300 group-hover:rotate-[-8deg]">
            m
          </span>
          <span className="font-display text-[19px] tracking-tight">Mainak Saha</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`/#${l.id}`}
              onClick={go(l.id)}
              className={`rounded-full px-3.5 py-2 text-[14.5px] transition-colors ${
                active === l.id ? 'bg-ink-raised text-ink-text' : 'text-ink-secondary hover:text-ink-text'
              }`}
            >
              {l.name}
            </a>
          ))}
          <span className="mx-2 h-5 w-px bg-ink-text/10" />
          <ThemeToggle />
          <a href={mainResumePdfHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm ml-2">
            Résumé
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-text hover:bg-ink-raised"
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="container pb-6 md:hidden">
          <div className="flex flex-col gap-1 page-enter">
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`/#${l.id}`}
                onClick={go(l.id)}
                className="rounded-2xl px-4 py-3 font-display text-[22px] text-ink-text hover:bg-ink-raised"
              >
                {l.name}
              </a>
            ))}
            <a href={mainResumePdfHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3">
              Download résumé
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
