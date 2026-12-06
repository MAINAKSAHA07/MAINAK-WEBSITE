/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Semantic surfaces. `ink` keys kept so older pages (games, blog HTML) inherit the new theme.
        ink: {
          bg: v('bg'),
          deep: v('bg-deep'),
          surface: v('surface'),
          raised: v('raised'),
          text: v('text'),
          secondary: v('text-2'),
          muted: v('muted'),
        },
        // Pastel tints (card / chip backgrounds) and their deeper "ink" for text and icons on them.
        pastel: {
          lavender: v('lavender'),
          mint: v('mint'),
          peach: v('peach'),
          sky: v('sky'),
          butter: v('butter'),
          rose: v('rose'),
        },
        deep: {
          lavender: v('lavender-ink'),
          mint: v('mint-ink'),
          peach: v('peach-ink'),
          sky: v('sky-ink'),
          butter: v('butter-ink'),
          rose: v('rose-ink'),
        },
        accent: {
          DEFAULT: v('lavender-ink'),
          ink: v('bg'),
        },
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        control: '10px',
        card: '18px',
        panel: '28px',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
