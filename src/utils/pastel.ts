import type { Pastel } from '../data/projects';

/** Full class names so Tailwind's scanner keeps them. */
export const tint: Record<Pastel, string> = {
  lavender: 'bg-pastel-lavender',
  mint: 'bg-pastel-mint',
  peach: 'bg-pastel-peach',
  sky: 'bg-pastel-sky',
  butter: 'bg-pastel-butter',
  rose: 'bg-pastel-rose',
};

export const inkText: Record<Pastel, string> = {
  lavender: 'text-deep-lavender',
  mint: 'text-deep-mint',
  peach: 'text-deep-peach',
  sky: 'text-deep-sky',
  butter: 'text-deep-butter',
  rose: 'text-deep-rose',
};

export const inkBg: Record<Pastel, string> = {
  lavender: 'bg-deep-lavender',
  mint: 'bg-deep-mint',
  peach: 'bg-deep-peach',
  sky: 'bg-deep-sky',
  butter: 'bg-deep-butter',
  rose: 'bg-deep-rose',
};

/** CSS custom-property names, for SVG fills. */
export const cssVar = (c: Pastel, ink = false) => `rgb(var(--${c}${ink ? '-ink' : ''}))`;

/** Tinted frosted glass (see .glass-* in index.css). Use with the `glass` class. */
export const glassTint: Record<Pastel, string> = {
  lavender: 'glass-lavender',
  mint: 'glass-mint',
  peach: 'glass-peach',
  sky: 'glass-sky',
  butter: 'glass-butter',
  rose: 'glass-rose',
};
