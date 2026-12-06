import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** New page → top of page; `/#section` → scroll to that section once it has rendered. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let tries = 0;
      const attempt = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else if (tries++ < 20) requestAnimationFrame(attempt);
      };
      attempt();
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
