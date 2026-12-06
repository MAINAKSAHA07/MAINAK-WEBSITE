import { useEffect, useState } from 'react';
import Logo from './ui/Logo';

const SEEN_KEY = 'door-opened';
const HOLD_MS = 450; // doors closed, logo visible
const OPEN_MS = 1100; // swing

type Phase = 'closed' | 'opening' | 'done';

const shouldPlay = () => {
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return false;
  }
};

/**
 * Two frosted-glass doors cover the page on the first load of a visit, then swing open.
 * Click or any key opens them at once. Reduced-motion visitors get a short fade instead.
 */
const DoorIntro = () => {
  const [phase, setPhase] = useState<Phase>(() => {
    const play = shouldPlay();
    // Lets the page delay its own entrance until the doors open (see index.css).
    if (play) document.documentElement.dataset.door = 'closed';
    return play ? 'closed' : 'done';
  });

  useEffect(() => {
    if (phase === 'done') return;
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* private mode: plays again next time, harmless */
    }

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';

    const open = () => setPhase((p) => (p === 'closed' ? 'opening' : p));
    const holdTimer = setTimeout(open, HOLD_MS);
    window.addEventListener('keydown', open, { once: true });

    return () => {
      clearTimeout(holdTimer);
      window.removeEventListener('keydown', open);
      html.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== 'opening') return;
    document.documentElement.dataset.door = 'open';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => {
      setPhase('done');
      delete document.documentElement.dataset.door;
      document.documentElement.style.overflow = '';
    }, reduce ? 320 : OPEN_MS + 150);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`door-stage ${phase === 'opening' ? 'is-open' : ''}`}
      onClick={() => setPhase('opening')}
      aria-hidden
    >
      <div className="door door-left">
        <span className="door-handle door-handle-left" />
      </div>
      <div className="door door-right">
        <span className="door-handle door-handle-right" />
      </div>
      <div className="door-mark">
        <Logo className="h-20 w-20 drop-shadow-[0_10px_24px_rgb(42_36_51/0.18)]" />
        <p className="mt-4 font-display text-[24px] tracking-[-0.02em] text-ink-text">Mainak Saha</p>
      </div>
    </div>
  );
};

export default DoorIntro;
