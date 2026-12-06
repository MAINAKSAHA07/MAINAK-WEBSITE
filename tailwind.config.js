/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          bg: '#0b0d14',
          deep: '#07080d',
          surface: '#11141c',
          raised: '#1a1e28',
          text: '#eef0f5',
          secondary: '#a3a9b8',
          muted: '#7a8296',
        },
        accent: {
          DEFAULT: '#c9853f',
          ink: '#1a1208',
        },
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        control: '8px',
        card: '12px',
        panel: '16px',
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
