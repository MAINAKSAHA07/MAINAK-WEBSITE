import { Link } from 'react-router-dom';
import { Gamepad2 } from 'lucide-react';
import { links } from '../data/profile';
import { mainResumePdfHref } from '../constants/resumeUrls';

const Footer = () => (
  <footer className="border-t hairline">
    <div className="container flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="font-display text-[26px] tracking-[-0.02em]">Mainak Saha</p>
        <p className="mt-1 text-[15px] text-ink-secondary">Backend &amp; applied-AI engineer.</p>
      </div>

      <nav className="flex flex-wrap gap-x-6 gap-y-3 text-[14.5px]" aria-label="Footer">
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="link-quiet">GitHub</a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="link-quiet">LinkedIn</a>
        <a href={`mailto:${links.email}`} className="link-quiet">Email</a>
        <a href={mainResumePdfHref} target="_blank" rel="noopener noreferrer" className="link-quiet">Résumé</a>
        <Link to="/blog" className="link-quiet">Writing</Link>
        <Link to="/games" className="link-quiet inline-flex items-center gap-1.5">
          <Gamepad2 className="h-4 w-4" strokeWidth={1.75} />
          Playground
        </Link>
      </nav>
    </div>
    <div className="container pb-10">
      <p className="font-mono text-[12px] text-ink-muted">© {new Date().getFullYear()} Mainak Malay Saha</p>
    </div>
  </footer>
);

export default Footer;
